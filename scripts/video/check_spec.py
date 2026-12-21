# -*- coding: utf-8 -*-
"""Check a spec's text before you render or mux anything.

    python3 scripts/video/check_spec.py video/specs/mit-6100l/lecture-08.json
    python3 scripts/video/check_spec.py video/specs/**/*.json --heads

Runs the same rules the build's render gate runs, so a defect is caught on the
spec instead of on a rendered card that then has to be thrown away:

  text    an Arabic letter glued to a Latin token, a backtick in an item, box
          drawing in a code card, two Latin phrases that would swap, a number
          range, a digit pair separated by punctuation, a '?' in a bilingual head.
          Costs nothing: no browser, no ffmpeg.
  links   a closing card that points at a page the site does not build. Read
          from src/lib/generated/manifest.json, so it needs a full clone; a spec
          checked against a bare pipeline clone skips it.
  heads   a running head that wraps to a second line. On by default: wrapping
          depends on the fonts and the width, so only a render can answer it.
          It costs one Chrome run per spec, run in parallel, and --no-heads
          skips it. A machine with no Chrome exits 2 rather than reporting a
          clean run it never made.

Exit status is 1 when anything is wrong, so a worker can gate on it.
"""

from __future__ import annotations

import argparse
import concurrent.futures
import glob
import hashlib
import json
import os
import subprocess
import re
import sys
import tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import pagemap   # noqa: E402  (after the path insert: this file is imported as
                 # scripts.video.check_spec by check_spec_against_film, where the
                 # script's own directory is not on sys.path yet)
import bidi_baseline  # noqa: E402
import qc        # noqa: E402
import scenes    # noqa: E402  (the renderer's own template list, read not copied)
import render    # noqa: E402
import theme     # noqa: E402


MANIFEST = os.path.join("src", "lib", "generated", "manifest.json")
SECTIONS = os.path.join("src", "lib", "generated", "sections")
COVERAGE_FLOOR = os.path.join("video", "closing-coverage.json")
LICENCES = os.path.join("video", "licences.tsv")
NUMBERING = os.path.join("video", "chapter-numbering.tsv")
PAGE_URL = re.compile(r"^/book/([^/]+)/([^/]+)/([^/]+)/$")
VIDEO_MAP = os.path.join("src", "lib", "video-map.json")
DURATION_BASELINE = os.path.join("video", "duration-coverage-baseline.json")
HEAD_CLAIM_BASELINE = os.path.join("video", "head-claim-baseline.tsv")
# Worst first: a film with findings in more than one class is counted once, in its
# highest class, so the four counts never sum past the row count.
HEAD_CLAIM_CLASSES = ("chapter-contradicted", "lecture-contradicted",
                      "chapter-uncorroborated", "lecture-uncorroborated")
SPEC_ROOT = os.path.join("video", "specs")
_PAGE_MD = re.compile(r"^content(?:-src)?/([^/]+)/([^/]+)--([^/]+)\.md$")
_PAGE_FLAT = re.compile(r"^content(?:-src)?/([^/]+)/([^/]+)\.md$")


def check_templates(spec):
    """Every scene's template must be one the renderer knows.

    Read from scenes.TEMPLATES rather than from a list kept here: a hand-kept copy
    of the renderer's list is the same fault one level up, and it drifts the first
    time a template is added or renamed. On 20 Dec six scenes across five new
    kinney specs carried template "code" - the code card is the section template
    with a code field - and every other check passed them, including this one
    before it existed. The build was what refused them, after the clips had been
    voiced and the cards rendered, which is the most expensive place to find it.
    """
    known = set(scenes.TEMPLATES)
    out = []
    for scene in spec.get("scenes", []):
        if scene.get("html"):
            continue
        name = scene.get("template", "section")
        if name not in known:
            out.append("%s: template %r is not one the renderer knows (%s). A code card "
                       "is the section template with a code field."
                       % (scene.get("id", "?"), name, ", ".join(sorted(known))))
    return out


def _row_for_page(page):
    """The video-map row the spec's own page carries, or None.

    The rule lives in pagemap.py so that the queue and this gate cannot disagree
    about which page a spec belongs to; that disagreement is what made five
    published films look unpublished on 17 December.
    """
    return pagemap.row_for_page(page, globals().get("_VIDEO_ROWS") or {})


def _clock_seconds(text):
    try:
        total = 0.0
        for part in str(text).split(":"):
            total = total * 60 + float(part)
        return total
    except (TypeError, ValueError):
        return None


def duration_baseline_status(missing, path=None):
    """Allow the measured backlog, refuse growth, and surface improvements."""
    with open(path or DURATION_BASELINE, encoding="utf-8") as fh:
        baseline = json.load(fh)
    cap = baseline["specs_without_durations"]
    total = baseline["specs_at_measurement"]
    if type(cap) is not int or type(total) is not int or not 0 <= cap <= total:
        raise ValueError("invalid baseline counts")
    stamp = baseline["measured_at"]
    if not isinstance(stamp, str) or not re.fullmatch(r"[0-9]{4}-[0-9]{2}-[0-9]{2}", stamp):
        raise ValueError("invalid measurement date")
    record = f"baseline {cap} of {total}, measured {stamp}"
    if missing > cap:
        return False, f"duration coverage regressed by {missing - cap} spec(s) ({record})"
    if missing < cap:
        return True, f"duration coverage improved by {cap - missing} spec(s) ({record}); consider lowering the baseline"
    return True, f"duration coverage did not regress ({record})"


def duration_lead(spec):
    """A lead when a spec's declared durations do not describe its own file.

    Each scene's duration is the measured length of that scene's audio, so the
    sum belongs inside the file's length, less the mux's gaps between scenes.
    Most of the tree predates that reading: its durations are estimates, which
    changes no frame a reader sees and only means a rebuild from the spec would
    produce a different clip from the one that shipped. It is a debt against
    future rebuilds, not a defect on the site, so it prints as a lead and the
    count can only come down as books are rebuilt.

    Tolerance is a quarter second per scene with a one-second floor: the gaps
    grow with scene count, and a strict second would refuse good builds.
    """
    scenes = spec.get("scenes") or []
    total = sum((s.get("duration") or 0) for s in scenes)
    if not total:
        return None
    row = _row_for_page((spec.get("provenance") or {}).get("page"))
    if not row:
        return None
    have = _clock_seconds(row.get("duration"))
    if have is None:
        return None
    tolerance = max(1.0, 0.25 * len(scenes))
    gap = total - have
    if abs(gap) <= tolerance:
        return None
    return ("the declared durations sum to %.2f s and the row's file runs %.2f s "
            "(gap %+.2f s, tolerance %.2f s over %d scenes)"
            % (total, have, gap, tolerance, len(scenes)))
PART_URL = re.compile(r"^/book/([^/]+)/([^/]+)/$")
BOOK_URL = re.compile(r"^/book/([^/]+)/$")


def load_sections(root="."):
    """The (book, chapter, slug) triples the site builds, or None without a manifest.

    Read from the generated manifest rather than derived from the content tree,
    because the manifest is what the site's own links and the video map are keyed
    by. None means "cannot check here", not "nothing to check".
    """
    try:
        manifest = json.load(open(os.path.join(root, MANIFEST), encoding="utf-8"))
    except (OSError, ValueError):
        return None
    pages = {(s.get("book"), s.get("chapter"), s.get("slug"))
             for s in manifest.get("sections") or []}
    books = {b.get("id") for b in manifest.get("books") or []}
    return pages, books


class PageTitles(dict):
    """A page's own title string, read from its generated section file on demand.

    The section file's title is the page's h1, and it carries the chapter number
    the page prints. The manifest's chapter titles come from the course's
    structure file, which holds short forms, so the two are never interchangeable
    and a check that reads the manifest is checking something else.
    """

    def __init__(self, root="."):
        super().__init__()
        self.root = root
        self.absent = set()

    def get(self, key, default=None):
        if key in self:
            return self[key]
        if not key or key in self.absent:
            return default
        book, chapter, slug = key
        path = os.path.join(self.root, SECTIONS, "%s__%s--%s.json" % (book, chapter, slug))
        try:
            data = json.load(open(path, encoding="utf-8"))
        except (OSError, ValueError):
            self.absent.add(key)
            return default
        title = data.get("title") or ""
        self[key] = title
        return title


class PageLabels(PageTitles):
    """The video label a page's clip prints, from src/lib/video-map.json, on demand.

    A closing card names the page it hands forward to in that page's own words, and
    the words a page prints are its video's label: the byline's reference is the
    label, not the page's h1. A page with no video has no label, and get() falls
    back to the caller's default.
    """

    def __init__(self, root="."):
        super().__init__(root)
        self.labels = None

    def get(self, key, default=None):
        if self.labels is None:
            try:
                with open(os.path.join(self.root, "src/lib/video-map.json"), encoding="utf-8") as fh:
                    rows = json.load(fh).get("videos") or {}
            except (OSError, ValueError):
                rows = {}
            self.labels = {}
            for url, row in rows.items():
                parts = [p for p in str(url).split("/") if p]
                if len(parts) == 4 and parts[0] == "book" and row.get("label"):
                    self.labels[(parts[1], parts[2], parts[3])] = row["label"]
        return self.labels.get(key) or default


class PageTitleArabic(dict):
    """The destination page title's Arabic half, for the byline check.

    The byline carries the destination chapter's NAME after its middle dot; the
    ordinal in front of that dot is gate_closing_chapter's business, and the English
    half is not the byline's business at all. Comparing the whole title made a card
    that spells the number out ("الفصل التاسع والأربعون") fail against a page that
    prints it in digits, which is a numeral form and not a naming defect.
    """

    def __init__(self, headings):
        super().__init__()
        self.headings = headings

    def get(self, key, default=None):
        heading = self.headings.get(key)
        if not heading:
            return default
        _latin, arabic = qc.split_page_title(heading)
        return arabic or heading


class BylineTargets(dict):
    """What a closing byline must name: the destination's video label, then its title.

    The card points at a video, and the label under that video is what the reader
    sees printed on the page they land on, so the label is the authority. The page's
    own title is the fallback for a destination that carries no label at all.
    backend-first-principles' benefits page settled it: its title is ما الذي تكسبه
    من تعلّم الخلفية من المبادئ الأولى and its label is ما تكسبه من المبادئ الأولى,
    and the cards built to the label are right.
    """

    def __init__(self, headings, labels):
        super().__init__()
        self.headings, self.labels = headings, labels

    def get(self, key, default=None):
        if key in self:
            return self[key]
        if not key:
            return default
        label = self.labels.get(key)
        if label:
            self[key] = label
            return label
        name = self.headings.get(key)
        self[key] = name
        return name if name is not None else default


class ClosingReferences(dict):
    """The name a closing card must use for a page: its video label when it has one,
    and the page's own title when it does not."""

    def __init__(self, headings, labels):
        super().__init__()
        self.headings, self.labels = headings, labels

    def get(self, key, default=None):
        heading = self.headings.get(key)
        label = self.labels.get(key)
        if not label:
            return heading if heading is not None else default
        if not heading:
            return label
        latin, _ = qc.split_page_title(heading)
        if not latin or latin == heading:
            return label
        return "%s (%s)" % (latin, label)


_STRUCTURES = {}


def _structure(book):
    """content/<book>-structure.json, cached. {} when the book has no contents file."""
    if book not in _STRUCTURES:
        try:
            with open(os.path.join("content", "%s-structure.json" % book), encoding="utf-8") as fh:
                _STRUCTURES[book] = json.load(fh)
        except (OSError, ValueError):
            _STRUCTURES[book] = {}
    return _STRUCTURES[book]


def _own_page_from_provenance(spec):
    """The film's own page as (book, chapter, slug), read from provenance.page.

    The spec's file name is not always a chapter key - a section spec called
    secintro-intro.json resolves to nothing - so the provenance is the resolver and
    the file name is the fallback.
    """
    prov = (spec.get("provenance") or {}).get("page") or ""
    m = re.match(r"^content(?:-src)?/([^/]+)/(.+)\.md$", prov)
    if not m:
        return None
    parts = m.group(2).split("--")
    return (m.group(1), parts[0], parts[1] if len(parts) > 1 else "index")


def _served_version(book, page):
    """The version the site serves for this page, or "" when nothing is served."""
    row = (globals().get("_VIDEO_ROWS") or {}).get("/book/%s/%s/" % (book, page.replace("--", "/")))
    src = (row or {}).get("src") or ""
    if not src:
        return ""
    m = re.search(r"-v(\d+)\.mp4$", src)
    return m.group(1) if m else "1"


def load_head_claim_baseline(path=HEAD_CLAIM_BASELINE):
    """Rows of films whose head prints a number their own page does not, and the count.

    Keyed by (book, page, film), never by a number: the row says this film printed
    this claim on the day the gate landed, and it carries the version of the film
    that was served then. A film rebuilt since then and still failing is a void row,
    not a covered one - a row excuses the film as it shipped, not the page forever.
    """
    rows, bad, declared = {}, [], {}
    try:
        with open(path, encoding="utf-8") as f:
            text = f.read().split("\n")
    except OSError:
        return rows, declared, bad
    for n, line in enumerate(text, 1):
        if not line.strip():
            continue
        if line.lstrip().startswith("#"):
            m = re.match(r"#\s*count-([a-z-]+):\s*(\d+)", line)
            if m:
                declared[m.group(1)] = int(m.group(2))
            continue
        cols = [c.strip() for c in line.split("\t")]
        if cols[0] == "book":
            continue
        if len(cols) < 6:
            bad.append("%s:%d: a row needs book, page, film, version, kind and head" % (path, n))
            continue
        book, page, film, version, kind, head = cols[:6]
        if kind not in HEAD_CLAIM_CLASSES:
            bad.append("%s:%d: %s carries class %r, which is not one of %s"
                       % (path, n, film, kind, ", ".join(HEAD_CLAIM_CLASSES)))
            continue
        if not book or not page or not film:
            bad.append("%s:%d: %s has no book, page or film" % (path, n, film or page or book))
            continue
        rows[(book, page, film)] = {"version": version, "head": head, "kind": kind}
    return rows, declared, bad


def head_claim_status(claims, judged, unjudged, path=HEAD_CLAIM_BASELINE):
    """(problems, message) for the head-claim gate: live, void, stale and unjudged.

    A claim that is not in the baseline fails. A claim whose film has been rebuilt
    since the row was written fails: the row excuses the film as it shipped, not the
    page forever. A row whose film no longer claims anything is stale and comes out
    in the same commit that fixes it. Unjudged films are printed with their count,
    because zero films compared is not zero films wrong.
    """
    rows, declared, bad = load_head_claim_baseline(path)
    problems = list(bad)
    seen = set()
    live_by = {c: 0 for c in HEAD_CLAIM_CLASSES}
    void_by = {c: 0 for c in HEAD_CLAIM_CLASSES}
    for book, page, film, notes, kind in claims:
        key = (book, page, film)
        seen.add(key)
        current = _served_version(book, page)
        if key not in rows:
            live_by[kind] += 1
            problems.append("%s %s: %s" % (book, film, notes[0]))
            continue
        if (rows[key]["version"] or "") != (current or ""):
            void_by[kind] += 1
            problems.append("%s %s: the head still prints a number its page does not, and the film "
                            "has been rebuilt since its baseline row (v%s recorded, v%s served): a row "
                            "excuses the film as it shipped, so this one is fixed or it fails"
                            % (book, film, rows[key]["version"] or "0", current or "unserved"))
    # Staleness is judged only for the pages this run actually looked at: a worker
    # handed one spec must not be told that the other 1,062 rows are stale, and a
    # row for a page nobody judged this run is not evidence of anything.
    judged_pages = set(judged)
    stale = [k for k in rows if (k[0], k[1]) in judged_pages and k not in seen]
    stale_by = {c: [k for k in stale if rows[k]["kind"] == c] for c in HEAD_CLAIM_CLASSES}
    for key in stale:
        problems.append("%s %s: no longer prints a number its page does not, but it is still in %s; "
                        "remove the row in the same commit that fixed it" % (key[0], key[2], path))
    lines = []
    for kind in HEAD_CLAIM_CLASSES:
        held = [k for k in rows if rows[k]["kind"] == kind]
        want = declared.get(kind) if isinstance(declared, dict) else None
        if want is not None and len(held) > want:
            problems.append("%s records %d %s row(s) but holds %d: a baseline may only shrink"
                            % (path, want, kind, len(held)))
        if want is None:
            direction = "no count recorded"
        elif len(held) == want:
            direction = "unchanged"
        elif len(held) < want:
            direction = "shrank by %d" % (want - len(held))
        else:
            direction = "GREW by %d" % (len(held) - want)
        lines.append("%d %s row(s) (%s), %d live, %d void, %d stale"
                     % (len(held), kind, direction, live_by[kind], void_by[kind], len(stale_by[kind])))
    message = ("head-claim: " + "; ".join(lines)
               + "; %d film(s) unjudged" % len(unjudged))
    for film, why in unjudged:
        message += "\n  unjudged: %s (%s)" % (film, why)
    return problems, message


def _own_page_key(path, spec, structure):
    """The page the clip itself sits on: (book, chapter, slug), or None.

    The spec's file name carries it: <chapter>--<slug>.json for a section video and
    <chapter>.json for a chapter index. A name whose first token is not a chapter key
    resolves to None, and the head comparison is skipped rather than guessed at.
    """
    name = os.path.basename(path)[:-5]
    parts = name.split("--")
    chapter = parts[0]
    slug = parts[1] if len(parts) > 1 else "index"
    keys = [c.get("key") for c in (structure or {}).get("chapters") or []]
    if chapter not in keys:
        return None
    return (spec.get("book"), chapter, slug)


_BOOK_NUMBERS = {}
_NUMBERED_HEADING = None


def _numbered_heading_count(book):
    """How many numbered headings the book's own text carries."""
    global _NUMBERED_HEADING
    if _NUMBERED_HEADING is None:
        import re as _re
        _NUMBERED_HEADING = _re.compile(r"^#+\s*(?:Chapter\s+)?\d+(?:\.\d+)*\.?\s+\S", _re.MULTILINE)
    hits = 0
    for path in glob.glob(os.path.join("content", book, "*.md")):
        try:
            with open(path, encoding="utf-8", errors="replace") as fh:
                hits += len(_NUMBERED_HEADING.findall(fh.read()))
        except OSError:
            continue
        if hits >= 3:
            return hits
    return hits


_REVIEWED_LABELS = None


def reviewed_labels():
    """(page, label) pairs a human has read and kept.

    A label that names its page in shorter words, or translates its keyword, is a
    label doing its job. Each entry records the label as it was reviewed, so a label
    that later changes to name a different page falls out of the list and is reported
    again as a problem.
    """
    global _REVIEWED_LABELS
    if _REVIEWED_LABELS is None:
        _REVIEWED_LABELS = set()
        path = os.path.join("video", "label-drift-reviewed.tsv")
        try:
            with open(path, encoding="utf-8") as fh:
                for line in fh:
                    if not line.strip() or line.startswith("#"):
                        continue
                    parts = line.rstrip("\n").split("\t")
                    if len(parts) >= 2:
                        _REVIEWED_LABELS.add((parts[0], parts[1]))
        except OSError:
            pass
    return _REVIEWED_LABELS


_REVIEWED_TITLES = None


def _byline_of(spec):
    """The closing scene's byline in a parsed spec, or None."""
    for scene in (spec.get("scenes") or []):
        if scene.get("template") == "closing":
            return scene.get("byline")
    return None


def closing_byline(spec_path):
    """The closing scene's byline in a spec file on disk, or None."""
    try:
        with open(spec_path, encoding="utf-8") as f:
            return _byline_of(json.load(f))
    except (OSError, ValueError):
        return None


BYLINE_BASELINE = os.path.join("video", "byline-baseline.tsv")


def load_byline_baseline(path=None):
    """The byline findings recorded as known, and the rows that cannot be read.

    main's ruling of 15 Dec, kept and moved off the diff: a byline finding is fatal
    for the work in front of you and a report for the rest of the tree, because the
    standing population is not something a push should pay for. The diff decided that
    until 19 Dec, and it decided it wrong: on a shallow checkout there is no base, so
    `git diff` fails, and a gate that reads that failure as "nothing changed" reports
    a clean tree it never looked at. A recorded baseline asks the same question with
    no git in it - every spec is judged on every run, a finding listed here is printed
    and allowed, and a finding that is not listed fails the run. The list is the
    backlog and it shrinks with the fix, in the same commit.

    A missing baseline is not an empty one: with no file every finding is new, which
    is a red chain rather than a green one, and the reason is printed.

    Returns ((spec, finding) -> line number, [rows that cannot be read]).
    """
    rows, bad = {}, []
    target = path or BYLINE_BASELINE
    try:
        with open(target, encoding="utf-8") as fh:
            for number, line in enumerate(fh, 1):
                line = line.rstrip("\n")
                if not line.strip() or line.startswith("#"):
                    continue
                parts = line.split("\t")
                if len(parts) < 2 or not parts[0].strip() or not parts[1].strip():
                    bad.append(f"{target}:{number}: a row is spec<TAB>finding; this one has "
                               f"{len(parts)} field(s)")
                    continue
                rows[(parts[0].strip(), parts[1].strip())] = number
    except OSError as err:
        bad.append(f"{target}: cannot be read ({err.strerror or err}), so every byline "
                   f"finding on this run is new and fatal - write one with "
                   f"--write-byline-baseline")
    return rows, bad


def byline_verdict(findings, spec_path, baseline):
    """(known, new) for one spec's findings: listed is allowed, unlisted is fatal.

    The decision used to be `is this spec in the branch's diff`. This one asks the
    question the ruling actually meant: is this finding part of the backlog we have
    already counted, or is it new? It cannot go blind, because it reads a file in the
    tree rather than a git range a shallow checkout may not have.
    """
    known, new = [], []
    for finding in findings:
        if (spec_path, finding.strip()) in baseline:
            known.append(finding)
        else:
            new.append(finding)
    return known, new


def stale_baseline_rows(baseline, judged_paths, seen):
    """Baseline rows whose finding is gone, among the specs this run judged.

    Scoped to judged specs on purpose: a worker checking one spec must not be told
    the other 1,351 rows are stale.
    """
    return [key for key in sorted(baseline)
            if key[0] in judged_paths and key not in seen]


def repo_root():
    try:
        return subprocess.run(["git", "rev-parse", "--show-toplevel"],
                              capture_output=True, text=True, check=True).stdout.strip()
    except (OSError, subprocess.CalledProcessError):
        return os.getcwd()


def repo_path(path):
    """A path as git names it, resolved against the repository root, not the CWD.

    Both sides of the comparison go through this. Resolving against the CWD would
    match when the script runs from the repo root and silently stop matching when it
    runs from anywhere else, which is the failure mode that looks like a green gate.
    """
    try:
        top = subprocess.run(["git", "rev-parse", "--show-toplevel"],
                             capture_output=True, text=True, check=True).stdout.strip()
    except (OSError, subprocess.CalledProcessError):
        top = os.getcwd()
    return os.path.relpath(os.path.abspath(path), top).replace(os.sep, "/")


def reviewed_closing_titles():
    """(spec stem, scene id) pairs a human has read and kept.

    gate_closing_title is a failure on purpose: a closing card whose title names
    something its destination does not could be a card pointing at the wrong page,
    and that is the defect it exists to catch. Some cards are legitimate all the
    same, and each one is recorded here with the reason it was read and kept, so
    the gate keeps failing for the next card and this list stays short.

    A record names the scene, not the spec alone, so a card that later changes its
    title falls out of the list and is reported again.
    """
    global _REVIEWED_TITLES
    if _REVIEWED_TITLES is None:
        _REVIEWED_TITLES = {}
        path = os.path.join("video", "closing-title-reviewed.tsv")
        try:
            with open(path, encoding="utf-8") as fh:
                for line in fh:
                    if not line.strip() or line.startswith("#"):
                        continue
                    parts = line.rstrip("\n").split("\t")
                    if len(parts) >= 2:
                        _REVIEWED_TITLES[(parts[0].strip(), parts[1].strip())] = (
                            parts[2].strip() if len(parts) > 2 else "")
        except OSError:
            pass
    return _REVIEWED_TITLES


def _book_prints_numbers(book, titles, numbering=None):
    """Does the book number its chapters itself?

    Three sources, in order: the per-book table's confirmed state, the book's own nav
    (mkdocs.yml), the numbers its page titles carry, and finally the numbered headings in
    the book's own text. The table wins where a builder has confirmed it, because a book
    can number itself in a place none of the other three can see.
    """
    if book in _BOOK_NUMBERS:
        return _BOOK_NUMBERS[book]
    state = ((numbering or {}).get(book) or "").strip().lower()
    if state in ("numbered", "partly-numbered"):
        answer = True
    elif state == "not-numbered":
        answer = False
    else:
        answer = bool(qc.book_nav_numbers(book))
        sections = "src/lib/generated/sections"
        if not answer and os.path.isdir(sections):
            prefix = book + "__"
            for name in os.listdir(sections):
                if not name.startswith(prefix):
                    continue
                chapter, _, rest = name[len(prefix):].partition("--")
                slug = rest[:-5] if rest.endswith(".json") else rest
                title = titles.get((book, chapter, slug))
                if title and qc._title_number(title) is not None:
                    answer = True
                    break
        if not answer:
            answer = _numbered_heading_count(book) >= 3
    _BOOK_NUMBERS[book] = answer
    return answer


def _load_numbering(path):
    """book_slug -> state, from the per-book table. Comment lines are not rows."""
    import csv as _csv
    out = {}
    try:
        with open(path, encoding="utf-8") as fh:
            rows = [line for line in fh if not line.startswith("#")]
    except OSError:
        return out
    for row in _csv.DictReader(rows, delimiter="\t"):
        book = (row.get("book_slug") or "").strip()
        if book:
            out[book] = (row.get("state") or "").strip()
    return out


def _coverage_floor(root="."):
    """The last full run's (cards checked, specs checked), or (None, None).

    The spec count is kept beside the card count so a run over a handful of
    specs, which a worker makes all day, is not held to the whole book's floor.
    """
    try:
        data = json.load(open(os.path.join(root, COVERAGE_FLOOR), encoding="utf-8"))
    except (OSError, ValueError):
        return None, None
    checked, specs = data.get("checked"), data.get("specs")
    if isinstance(checked, int) and isinstance(specs, int):
        return checked, specs
    return None, None


def _suggest(url, pages):
    """The path the writer probably meant, when a page differs by one segment."""
    part = PART_URL.match(url)
    if not part:
        return ""
    book, second = part.groups()
    for candidate in ((book, second, second), (book, second, "index"),
                      (book, "index", second)):
        if candidate in pages:
            return f"; did you mean /book/{candidate[0]}/{candidate[1]}/{candidate[2]}/?"
    page = PAGE_URL.match(url)
    if page:
        book, chapter, slug = page.groups()
        for candidate in ((book, chapter, "index"), (book, "index", slug)):
            if candidate in pages:
                return f"; did you mean /book/{candidate[0]}/{candidate[1]}/{candidate[2]}/?"
    return ""


def check_links(spec, index):
    """Every card url must name a page the site actually builds.

    A closing card's url is written by hand or assembled from the manifest's
    chapter and slug. A repeated segment is not itself a fault: sql-mystery's only
    chapter is named index, so /book/sql-mystery/index/index/ is that book's real
    URL, it returns 200 live, and /book/sql-mystery/index/ is the 404. main, 14 Dec:
    a destination is wrong when it does not resolve, not when it looks odd. So the
    question asked here is the build's own page set, and nothing else in the
    pipeline looks at a url: without this check the card renders, the gates pass,
    and the video ships with a dead link at the end.

    Off-site links are left alone: they belong to someone else's server.
    """
    if index is None:
        return []
    pages, books = index
    problems = []
    for scene in spec.get("scenes") or []:
        raw = (scene.get("url") or "").strip()
        if not raw or not raw.startswith("/"):
            continue
        url = raw if raw.endswith("/") else raw + "/"
        sid = scene.get("id", "?")
        page = PAGE_URL.match(url)
        if page and tuple(page.groups()) in pages:
            continue
        book_only = BOOK_URL.match(url)
        if book_only and book_only.group(1) in books:
            continue
        hint = _suggest(url, pages)
        if book_only:
            problems.append(f"{sid}: url {raw!r} names no book in the manifest")
        elif page or PART_URL.match(url):
            problems.append(
                f"{sid}: url {raw!r} names no page in the manifest{hint}")
        else:
            problems.append(
                f"{sid}: url {raw!r} is neither /book/<book>/ nor "
                f"/book/<book>/<chapter>/<slug>/{hint}")
    return problems


def check_scene_ids(spec):
    """A scene id is a file name, because narrate.py writes <id>.wav.

    A spec whose id carries a slash cannot be voiced: narrate.py makes the clip at
    <id>.wav and the directory does not exist, so the run stops with a missing directory
    rather than a bad id. Nothing else noticed - the spec is valid JSON, the schema is
    satisfied, every gate passes, and the film simply never gets built. Fifteen specs
    carried one, all of them closing cards named "<book>/<page>-closing", and they were
    found when an author tried to voice one. main, 20 Dec 2026.
    """
    problems = []
    for scene in spec.get("scenes") or []:
        sid = scene.get("id") or ""
        if not sid:
            problems.append("a scene has no id")
            continue
        if sid != os.path.basename(sid) or re.search(r"\s", sid):
            problems.append(f"{sid!r} is not a plain file name: narrate.py writes <id>.wav, "
                            f"so a slash makes a directory that does not exist and a space "
                            f"makes a name nobody types")
    return problems


def check_heads(spec, workdir, name):
    """Render just the running head and count its lines."""
    html = theme.page(
        '<div class="zone"></div>', "B",
        head_left=spec.get("head_left") or theme.DEFAULT_HEAD_LEFT,
        head_right=spec.get("head_right") or theme.DEFAULT_HEAD_RIGHT)
    probe = render.render(html, os.path.join(workdir, f"{name}-head.png"), workdir,
                          f"{name}-head")
    return [f"the running head wraps to {h.get('lines')} lines -> {h.get('text')!r}"
            for h in probe.get("headLines") or []]


def _head_name(path):
    """A per-spec work name that cannot collide across books."""
    digest = hashlib.sha1(path.encode("utf-8")).hexdigest()[:10]
    return f"{digest}-{os.path.basename(path)[:-5]}"


def _head_problem(spec, workdir, path):
    try:
        return check_heads(spec, workdir, _head_name(path))
    except Exception as exc:  # a probe that cannot run must not read as clean
        return [f"the running-head probe could not run: {exc}"]


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("specs", nargs="+",
                    help="one or more spec files, or directories to walk recursively")
    ap.add_argument("--duration-baseline", action="store_true",
                    help="refuse growth in specs declaring no durations; requires the full video/specs tree")
    ap.add_argument("--heads", action="store_true",
                    help="kept for compatibility: the head render is on by default")
    ap.add_argument("--no-heads", action="store_true",
                    help="skip the running-head render (no browser needed)")
    ap.add_argument("--licences", action="store_true",
                    help="also compare every closing card's licence line to the per-book survey "
                         "in video/licences.tsv")
    ap.add_argument("--narration", action="store_true",
                    help="also print, as a lead and never a failure, a closing card whose title "
                         "names something no scene in its own clip says; a closing card names "
                         "the page it hands forward to, so --closings' destination-title rule "
                         "is what judges it")
    ap.add_argument("--narration-absent", dest="narration_absent", action="store_true",
                    help="count a closing card naming a subject no scene says in any form as a "
                         "problem, instead of printing it as an ABSENT lead")
    ap.add_argument("--bylines", action="store_true",
                    help="also judge closing bylines against the destination page's own "
                         "title; off by default because the book is red on it today")
    ap.add_argument("--write-byline-baseline", dest="write_byline_baseline",
                    action="store_true",
                    help="rewrite video/byline-baseline.tsv from this run's byline findings "
                         "and exit 0; the list is the backlog, so delete a row when its card "
                         "is fixed")
    ap.add_argument("--bylines-exact", dest="bylines_exact", action="store_true",
                    help="also require a closing byline to equal the destination page's "
                         "name and a closing heading to equal that name without its "
                         "ordinal; off by default, the library composes both today")
    ap.add_argument("--prune-closing-backlog", action="store_true",
                    help="drop the rows of video/closing-card-known-failures.tsv whose "
                         "card passes on this tree; the step a batch landing runs")
    ap.add_argument("--closings", action="store_true",
                    help="also fail on a closing card that hands forward to a chapter "
                         "its own number does not name; off by default because one "
                         "card in the book is red on it today")
    args = ap.parse_args(argv)

    if args.duration_baseline and (len(args.specs) != 1 or
                                   os.path.realpath(args.specs[0]) != os.path.realpath(SPEC_ROOT) or
                                   not os.path.isdir(SPEC_ROOT)):
        ap.error("--duration-baseline requires the full video/specs directory")

    # A directory is walked, not globbed. check:specs used to be handed
    # video/specs/*/*.json, which is one level deep, so video/specs/mooc/part-4/1-vscode.json
    # was never read by this gate - the same short list that hid the worst card in the
    # library on 15 Dec. The count is printed for the same reason: a walk that says how
    # many files it opened cannot be quietly short.
    paths, walk_errors = [], []
    for arg in args.specs:
        if os.path.isdir(arg):
            for dirpath, dirnames, filenames in os.walk(arg, onerror=walk_errors.append):
                dirnames.sort()
                paths += [os.path.join(dirpath, n) for n in sorted(filenames) if n.endswith(".json")]
        else:
            paths.append(arg)
    print("check_spec: %d spec file(s)" % len(paths))

    problems = {str(err.filename or SPEC_ROOT): [f"cannot walk the spec directory: {err}"]
                for err in walk_errors}
    checked = 0
    narration_leads = {}
    label_leads = {}
    byline_leads = {}
    byline_baseline, byline_baseline_bad = load_byline_baseline()
    byline_baseline_seen = set()
    byline_known = {}
    byline_new = {}
    ordinal_leads = {}
    index = load_sections()
    titles = PageTitles()
    known_failures, known_rows_bad = qc.load_closing_known()
    closing_rebuilds, closing_rebuilds_bad = qc.load_closing_rebuilds()
    label_defects, label_defects_bad = qc.load_label_defects()
    qc.LABEL_DEFECTS_SEEN.clear()
    qc.UNVERIFIED_SEEN.clear()
    bilingual_counts = [0, 0]
    closing_leads = {}
    label_gloss_count = [0]
    label_gloss_leads = {}
    qc.CLOSING_KNOWN_SEEN.clear()
    processed = []
    references = ClosingReferences(titles, PageLabels())
    licences = {}
    try:
        import csv as _csv
        for row in _csv.DictReader(open(LICENCES, encoding="utf-8"), delimiter="\t"):
            licences[row.get("book_slug", "")] = {
                "marker": row.get("marker_required") or "",
                "status": row.get("status") or "",
            }
    except (OSError, ValueError, KeyError):
        licences = {}
    numbering = _load_numbering(NUMBERING)
    drift_checked = drift_unchecked = 0
    published_bidi = {}
    stale_bidi = {}
    loaded = []
    head_claims, head_claim_pages, head_claim_unjudged = [], [], []
    # The rows are needed inside the loop below, not only after it: whether a
    # spec describes a published film decides whether a bidi finding fails the
    # run or is reported as a known re-cut. Loading them later made every spec
    # look unpublished, which is the bug that hid this for one run.
    try:
        globals()["_VIDEO_ROWS"] = json.load(open(VIDEO_MAP, encoding="utf-8"))["videos"]
    except (OSError, ValueError, KeyError):
        globals()["_VIDEO_ROWS"] = {}
    for path in paths:
        try:
            spec = json.load(open(path, encoding="utf-8"))
        except (OSError, ValueError) as exc:
            problems[path] = [f"cannot read the spec: {exc}"]
            continue
        # A provenance written as a string is a well-formed JSON document that every
        # reader of it crashes on, because they all call .get. The gate then dies with
        # AttributeError and tells the next person nothing about their own file: it
        # reads as a bug in the checker, and the whole run is lost rather than the one
        # spec being named. One spec arrived that way on 15 Dec, written to a
        # specification that said "a provenance line", so the shape is checked here and
        # the file is named instead of the gate falling over. (main, 15 Dec 03:53)
        prov = spec.get("provenance")
        if prov is not None and not isinstance(prov, dict):
            problems[path] = [(
                "provenance is a %s, not an object: expected "
                '{"page": "content/<book>/<page>.md", "reconstructed": ..., ...}. '
                "Every reader of this field calls .get on it, so a string stops the "
                "whole gate instead of failing this one spec" % type(prov).__name__)]
            continue
        bilingual_defects, bilingual_queued = qc.gate_closing_bilingual_split(
            spec, path, closing_rebuilds)
        bilingual_counts[0] += len(bilingual_defects)
        bilingual_counts[1] += len(bilingual_queued)
        for line in bilingual_queued:
            closing_leads.setdefault(path, []).append(line)
        # The build refuses a film on qc.gate_bidi - a bare waw opening a
        # narration, a waw set against a Latin token, a digit-colon pair - and
        # this checker did not run it, so an author could pass review and then
        # watch the build refuse the film minutes later. On 19 Dec that happened
        # twice in one batch: 14.6 p03 opened on "وحين لا توجد..." and 14.7 p01
        # set "و O الكبيرة" as an item. Both are cheap to fix in the spec and
        # expensive to fix after the voice pass, which is where they were found.
        # A spec whose page already has a row describes a film that is built, and
        # its audio carries the text as recorded. Rewriting that text would make
        # the spec describe a film that does not exist - a worse fault than the
        # waw, and invisible. So the bidi findings are failures only for a page
        # that has no row yet; on a published page they are reported as known,
        # to be fixed in a re-cut, and do not fail the run.
        # A published page's findings are known only when the film already carries
        # them: video/bidi-baseline.json records them by page, scene and rule, so a
        # NEW one fails here instead of riding in on the allowance, and one that has
        # been fixed is reported stale rather than kept for ever.
        bidi = list(qc.gate_bidi(spec))
        if bidi:
            page = (spec.get("provenance") or {}).get("page")
            route = pagemap.page_key(page)
            known, bidi, stale = bidi_baseline.judge(
                route, bidi, bidi_baseline.load(), bool(_row_for_page(page)))
            for line in known:
                published_bidi.setdefault(path, []).append(line)
            for entry in stale:
                stale_bidi.setdefault(path, []).append(entry)
        found = (list(qc.gate_text(spec)) + bidi + bilingual_defects
                 + check_templates(spec)
                 + qc.gate_closing_distinct(spec, titles, known_failures, path, PageLabels())
                 + check_links(spec, index)
                 + check_scene_ids(spec))
        if args.closings:
            found += qc.gate_closing_chapter(spec, titles)
            found += qc.gate_closing_part(spec)
            # The card's title lines are judged against the destination page's own
            # title, and its byline against the label that page prints under its video
            # (gate_closing_byline, below). When the label and the title disagree, the
            # label is the artefact at fault: the card follows the label its destination
            # prints, so re-rendering it would change nothing a reader sees. Decided
            # 14 Dec 2026 on mit-6100l lecture-02, whose label reads السلاسل والتفرّع
            # for a page titled النصوص، والإدخال/الإخراج، والتفرّع: a byline that names
            # the right page and tells the reader nothing false must not fail a build.
            reviewed = reviewed_closing_titles()
            stem = os.path.basename(path)
            for problem in qc.gate_closing_title(spec, titles):
                scene = problem.split(":", 1)[0].strip()
                reason = reviewed.get((stem, scene))
                if reason:
                    label_leads.setdefault(path, []).append(
                        "title read and kept (%s): %s" % (reason, problem))
                else:
                    found.append(problem)
            # The label is its own surface and fails under its own check name. A card
            # follows the label it was built from, so charging a label's disagreement
            # with its page to the card would fail the one artefact that cannot be
            # re-cut without the other being fixed first. (main, 14 Dec 2026)
            label_problems, label_glosses = qc.gate_label_defects(
                spec, titles, PageLabels(), spec_path=path, recorded=label_defects,
                reviewed=reviewed_labels())
            label_gloss_count[0] += len(label_glosses)
            for key, label, message in label_glosses:
                label_gloss_leads.setdefault(path, []).append(message)
            for message in label_problems:
                found.append(message)
            recorded_here = [k for k in label_defects if k[0] == path]
            if recorded_here:
                label_leads.setdefault(path, []).append(
                    "%d label defect(s) recorded in %s" % (len(recorded_here), qc.LABEL_DEFECTS))
            found += qc.gate_closing_number(spec, titles)
        if args.closings or args.narration or getattr(args, "narration_absent", False):
            # A lead, never a failure: a closing card names the destination page, so by
            # construction the destination's name cannot be spoken in the clip it closes.
            # Naming correctness is judged by gate_closing_title against the destination
            # page's own h1 (--closings), which is the rule that can actually be met.
            # Class recorded 14 Dec 2026, first instance ostep-54-p09 (security-authentication
            # closes onto Access Control, whose name its own audio never says).
            # Two classes, because they are two different things. A term no scene
            # says in any form is a card naming a subject the clip never describes:
            # a real defect. A term the clip says in another form is Arabic doing
            # what Arabic does, and a lead. Until main rules on whether the first
            # class may fail a push, it prints as ABSENT here and only counts as a
            # problem under --narration-absent.
            _absent, _forms = [], []
            for _finding in qc.gate_closing_narration(spec):
                (_absent if _finding[3] == "absent" else _forms).append(qc.narration_message(_finding))
            if getattr(args, "narration_absent", False):
                found += _absent
            else:
                narration_leads[path] = ["ABSENT " + m for m in _absent] + _forms
        if args.licences:
            found += qc.gate_licence_line(spec, licences)
        if args.bylines or args.closings or getattr(args, "bylines_exact", False):
            # The label is the authority for the byline: the card points at a video,
            # and the label is what the reader sees printed under it. The page's own
            # title is the fallback for a destination that carries no label.
            #
            # A lead, never a failure. A closing card may name the chapter it hands
            # forward to rather than that chapter's landing page, which is what
            # go-tour's cards do ("الوحدة الرابعة · البنى والشرائح والخرائط" for a page
            # titled المؤشرات), and several books write a position and no topic at all.
            # Both read correctly; neither is worth re-rendering a video over. The class
            # is logged in video/known-issues.md, and the rule for new cards is that a
            # closing card names the destination's subject, not only its place.
            byline_findings = qc.gate_closing_byline(
                spec, BylineTargets(PageTitleArabic(titles), PageLabels()),
                second_reference=titles)
            rel = repo_path(path)
            known_here, new_here = byline_verdict(byline_findings, rel, byline_baseline)
            for finding in known_here:
                byline_baseline_seen.add((rel, finding.strip()))
            if new_here:
                # A finding the baseline does not list is the failure. Every spec handed
                # to this run is judged, so a card that names the wrong page stops the
                # build whether or not the checkout can read a base.
                found += new_here
            if known_here:
                byline_known[path] = known_here
            if new_here:
                byline_new[path] = new_here
        if getattr(args, "bylines_exact", False):
            found += qc.gate_closing_byline_exact(spec, BylineTargets(PageTitleArabic(titles), PageLabels()))
            found += qc.gate_closing_heading(spec, PageTitleArabic(titles))
        # A card claiming an ordinal the page prints differently. A lead, not a
        # failure: الفصل السادس والعشرون against a page titled الفصل 26 says the same
        # thing in another form, and nothing here misleads a reader. The rule for
        # cards built from here is that a new card prints the ordinal the way its
        # destination prints it; see video/known-issues.md.
        ordinal_leads[path] = qc.gate_closing_ordinal_drift(spec, PageTitleArabic(titles))
        got_checked, got_unchecked = qc.closing_chapter_coverage(spec, titles)
        drift_checked += got_checked
        drift_unchecked += got_unchecked
        checked += 1
        processed.append(path)
        loaded.append((path, spec, found))

    # A baseline row whose finding is gone is STALE: the list is the backlog and it
    # shrinks with the fix, in the same commit. Only rows whose spec this run judged are
    # judged stale, so a worker checking one spec does not get the whole file.
    # Only a run that judged bylines can call a baseline row stale, or call the baseline
    # unreadable a problem. A run without --bylines never computes the findings, so every
    # row would read as gone: `check_spec.py --no-heads video/specs` reported 31 STALE ROW
    # problems and exited 1 over a tree where nothing was wrong, which is the same class as
    # a gate that reads green without judging - a gate that reads red without judging.
    bylines_judged = bool(args.bylines or args.closings
                          or getattr(args, "bylines_exact", False))
    judged_paths = {repo_path(path) for path in processed}
    byline_stale = (stale_baseline_rows(byline_baseline, judged_paths, byline_baseline_seen)
                    if bylines_judged else [])
    for spec_path, finding in byline_stale:
        problems.setdefault(spec_path, []).append(
            f"STALE ROW in {BYLINE_BASELINE} - this byline finding is gone, so delete its "
            f"line: {finding}")
    for row in (byline_baseline_bad if bylines_judged else []):
        problems.setdefault(BYLINE_BASELINE, []).append(row)

    if args.write_byline_baseline:
        rows = []
        for path in sorted(set(byline_known) | set(byline_new)):
            rel = repo_path(path)
            for finding in byline_known.get(path, []) + byline_new.get(path, []):
                rows.append(f"{rel}\t{finding.strip()}")
        header = [
            "# Byline findings that are a known queue, not a pass.",
            "# Every spec is judged on every run: a finding listed here is printed and",
            "# allowed, a finding that is not listed fails the run, and a row whose finding",
            "# is gone is reported STALE. Every row is a real defect awaiting a re-cut - the",
            "# card names a page its destination is not. Fix the card, then delete its line",
            "# in the same commit.",
            "# Written by: python3 scripts/video/check_spec.py --no-heads --bylines "
            "--write-byline-baseline video/specs",
        ]
        with open(BYLINE_BASELINE, "w", encoding="utf-8") as fh:
            fh.write("\n".join(header) + "\n")
            for row in rows:
                fh.write(row + "\n")
        print(f"bylines: wrote {len(rows)} finding(s) from {len(processed)} judged spec(s) "
              f"to {BYLINE_BASELINE}")
        return 0

    # A recorded label defect whose label now agrees with its page is STALE: the list is
    # the backlog and it shrinks with the fix, in the same commit.
    if args.closings:
        seen = set(qc.LABEL_DEFECTS_SEEN)
        for (spec_path, scene_id) in sorted(label_defects):
            if spec_path in processed and (spec_path, scene_id) not in seen:
                problems.setdefault(spec_path, []).append(
                    f"{scene_id}: STALE ROW in {qc.LABEL_DEFECTS} - this label agrees with its "
                    f"page now, so delete its line.")
        for row in label_defects_bad:
            problems.setdefault(qc.LABEL_DEFECTS, []).append(row)

    if not args.no_heads and loaded:
        workdir = tempfile.mkdtemp(prefix="check-spec-")
        jobs = max(1, min(8, os.cpu_count() or 4))
        with concurrent.futures.ThreadPoolExecutor(max_workers=jobs) as pool:
            results = pool.map(lambda item: _head_problem(item[1], workdir, item[0]),
                               [(path, spec) for path, spec, _ in loaded])
            head_problems = list(results)
        for (path, spec, found), head_found in zip(loaded, head_problems):
            found.extend(head_found)
        if loaded and all(
            any("probe could not run" in line for line in head_found)
            for head_found in head_problems
        ):
            print("the running-head probe needs a browser and none answered; "
                  "no spec was checked for a wrapped head. Set CHROME or pass "
                  "--no-heads.")
            return 2

    for path, spec, found in loaded:
        if found:
            problems[path] = found

    # Reported on every run, never a failure: the head and the closing note are
    # drawn plain-escaped, so a numeral at the start of either reorders on screen
    # while the spec string stays right. A note is the only thing that sees it.
    try:
        globals()["_VIDEO_ROWS"] = json.load(open(VIDEO_MAP, encoding="utf-8"))["videos"]
    except (OSError, ValueError, KeyError):
        globals()["_VIDEO_ROWS"] = {}
    lead_notes = []
    duration_leads = []
    # A spec used to count as covered when any one scene declared a duration, and twelve
    # specs passed on a single duration sitting on the closing card. Coverage now means
    # every scene: a partially timed spec is as unmeasurable as an untimed one, and the
    # three counts say which job each spec needs.
    def _dated(scene):
        return (scene.get("duration") or 0) > 0

    fully, partial, none = [], [], []
    for path, spec, _found in loaded:
        scenes = spec.get("scenes") or []
        dated = sum(1 for scene in scenes if _dated(scene))
        if not scenes or dated == 0:
            none.append(path)
        elif dated < len(scenes):
            partial.append(path)
        else:
            fully.append(path)
    no_durations = partial + none
    # Two facts hide inside "fully timed", and reporting them as one reads as coverage when
    # it is partly a plan: a duration measured off a film that exists is a fact about a cut
    # that plays, and a duration derived before the film existed is a plan for one. The
    # library has far more specs than films, so the second number is a backlog and saying so
    # is the point of printing it.
    # The map is read here rather than through check_posters: that module refuses to run
    # unless it is invoked as `python3 -m scripts.video.check_posters`, so importing it from
    # this file stopped check:specs at a guard before the coverage line printed. A dict read
    # of the same file is less brittle and does the same job.
    def _map_key(page):
        parts = [x for x in (page or "").split("/") if x]
        if len(parts) < 3 or parts[0] != "content":
            return None
        book, rest = parts[1], "/".join(parts[2:])
        if rest.endswith(".md"):
            rest = rest[:-3]
        head, _, tail = rest.rpartition("--")
        return "/book/%s/%s/%s/" % (book, head, tail) if head else None

    def _filmed(spec):
        key = _map_key((spec.get("provenance") or {}).get("page") or "")
        return bool((globals().get("_VIDEO_ROWS") or {}).get(key or "", {}).get("src"))

    timed_filmed = sum(1 for p_, s_, _f in loaded if p_ in fully and _filmed(s_))
    timed_planned = len(fully) - timed_filmed
    print(f"duration coverage: {len(fully)} of {len(loaded)} readable specs declare a duration "
          f"on every scene ({len(partial)} on some scenes only, {len(none)} on none); of the "
          f"fully timed, {timed_filmed} are measured off a film that exists and {timed_planned} "
          f"are plans for films not yet cut; the backlog is the {len(no_durations)} that are "
          f"not fully timed")
    if args.duration_baseline:
        try:
            ok, message = duration_baseline_status(len(no_durations))
            print(message)
            if not ok:
                problems[DURATION_BASELINE] = [message]
                for path in no_durations:
                    print(f"  duration unchecked: {path}")
        except (OSError, KeyError, ValueError, TypeError) as err:
            problems[DURATION_BASELINE] = [f"invalid duration coverage baseline: {err}"]
    for path, spec, _found in loaded:
        _dnote = duration_lead(spec)
        if _dnote:
            duration_leads.append("%s: %s" % (os.path.basename(path), _dnote))
        for note in qc.head_notes(spec):
            lead_notes.append(f"{os.path.basename(path)}: {note}")
        own = _own_page_key(path, spec, _structure(spec.get("book") or ""))
        claim_key = _own_page_from_provenance(spec) or own
        page_title = titles.get(claim_key) if claim_key else None
        if claim_key is None or page_title is None:
            head_claim_unjudged.append((os.path.basename(path),
                                        "no own page" if claim_key is None else "no section file for %s" % (claim_key,)))
        else:
            head_claim_pages.append((claim_key[0], "%s--%s" % (claim_key[1], claim_key[2])))
            claim_notes = qc.head_claim_notes(spec, page_title)
            for note in claim_notes:
                lead_notes.append(f"{os.path.basename(path)}: {note}")
            if claim_notes:
                findings = qc.head_claim_findings(spec, page_title)
                classes = [c for c in HEAD_CLAIM_CLASSES
                           if any("%s-%s" % (k, sev) == c for k, sev, _n in findings)]
                cls = classes[0] if classes else HEAD_CLAIM_CLASSES[2]
                head_claims.append((claim_key[0], "%s--%s" % (claim_key[1], claim_key[2]),
                                    os.path.basename(path), claim_notes, cls))
        book = spec.get("book") or ""
        nav = qc.book_nav_numbers(book)
        class_a, class_b, _unjudged = qc.card_ordinal_classes(
            spec, _structure(book), own, titles, nav, _book_prints_numbers(book, titles, numbering))
        for note in class_a:
            lead_notes.append(f"CLASS A {os.path.basename(path)}: {note}")
        for note in class_b:
            lead_notes.append(f"CLASS B {os.path.basename(path)}: {note}")
        for note in narration_leads.get(path, []):
            lead_notes.append(f"LEAD {os.path.basename(path)}: {note}")
        for note in byline_leads.get(path, []):
            lead_notes.append(f"LEAD {os.path.basename(path)}: {note}")
        for note in ordinal_leads.get(path, []):
            lead_notes.append(f"LEAD {os.path.basename(path)}: {note}")
        for note in label_leads.get(path, []):
            lead_notes.append(f"LEAD {os.path.basename(path)}: {note}")

    # This run's own work, not a global: a worker handed two specs must never be
    # told that the other 1,061 rows are stale.

    head_problems, head_message = head_claim_status(head_claims, head_claim_pages,
                                                    head_claim_unjudged)
    print(head_message)
    if head_problems:
        problems["HEAD CLAIM"] = head_problems
    floor, floor_specs = _coverage_floor()
    partial = floor_specs is not None and checked < floor_specs
    coverage_problem = None if partial else qc.coverage_floor_problem(drift_checked, floor)
    if coverage_problem:
        problems[COVERAGE_FLOOR] = [coverage_problem]

    for path, found in problems.items():
        print(f"{path}")
        for line in found:
            print(f"  - {line}")
    leads = getattr(qc, "LEAD_TWO_SHAPES", [])
    if leads:
        print("closing-card leads: %d card(s) print a Latin run of a destination whose own "
              "name carries a waw glued to a Latin token or a code identifier in backticks, "
              "so the exactness rule cannot be met and the card is not failed for it:"
              % len(leads))
        for arabic, printed in leads[:20]:
            print("  %r -> %r" % (arabic, printed))
    if args.bylines or args.closings or getattr(args, "bylines_exact", False):
        known_total = sum(len(v) for v in byline_known.values())
        new_total = sum(len(v) for v in byline_new.values())
        print(f"bylines: {checked} spec(s) judged against their destination's label; "
              f"{known_total} finding(s) known in {BYLINE_BASELINE}, {new_total} new and "
              f"fatal, {len(byline_stale)} stale row(s). Every spec handed to this run is "
              f"judged, so the verdict does not depend on a base")
    if args.licences and qc.UNVERIFIED_SEEN:
        # Said once, in the same voice as the other verdicts, and only when it happened: a
        # clean run over a tree with no unverified book carries no line about a hatch
        # nobody used.
        books = sorted(set(qc.UNVERIFIED_SEEN))
        print(f"licence: {len(books)} book(s) are marked unverified, so the licence check did "
              f"not run for them: " + ", ".join(books))
    print(f"{checked} spec(s) checked, {len(problems)} with problems")
    print(f"label-gloss: {label_gloss_count[0]} label(s) carry a Latin gloss their page does "
          f"not print; same Arabic name, so not a defect")
    print(f"closing-bilingual: {bilingual_counts[0]} spec defect(s), "
          f"{bilingual_counts[1]} card rebuild(s) queued in {qc.CLOSING_CARD_REBUILDS}")
    for row in closing_rebuilds_bad:
        print(f"  {row}")
    # A batch landing is what makes a backlog row stale, so the fix is a flag rather than
    # a person remembering (main, 20 Dec 2026). It drops exactly the rows this run found
    # stale and leaves every other line byte-identical - it is not a rewrite of the file.
    if getattr(args, "prune_closing_backlog", False):
        stale_rows = [key for key in known_failures if key not in qc.CLOSING_KNOWN_SEEN]
        if stale_rows:
            drop = {("%s\t%s" % key) for key in stale_rows}
            path = qc.CLOSING_KNOWN_FAILURES
            lines = open(path, encoding="utf-8").read().split("\n")
            kept = [line for line in lines
                    if "\t".join(line.split("\t")[:2]) not in drop]
            open(path, "w", encoding="utf-8").write("\n".join(kept).rstrip("\n") + "\n")
            print(f"prune: dropped {len(stale_rows)} stale row(s) from {path}; re-run to confirm")
        else:
            print("prune: nothing to drop; the backlog is current")
        return 0

    if known_failures or qc.CLOSING_KNOWN_SEEN or known_rows_bad:
        print(f"closing cards: {len(qc.CLOSING_KNOWN_SEEN)} known failure(s) on this tree, "
              f"{len(known_failures) - len(qc.CLOSING_KNOWN_SEEN)} listed row(s) now stale, "
              f"{len(known_rows_bad)} malformed row(s) in {qc.CLOSING_KNOWN_FAILURES}")
        for row in known_rows_bad:
            print(f"  {row}")
    print(f"closing cards: {drift_checked} checked against the destination page's "
          f"chapter number, {drift_unchecked} unchecked (no Latin chapter number on "
          f"the card, or no number in the destination page's title)")
    # Named, not counted: a silent unchecked group is how a real backwards jump hides,
    # and an excluded page is exactly where a legitimate jump lives (main, 20 Dec 2026).
    if qc.CHAPTER_UNCHECKED:
        print(f"closing cards: {len(qc.CHAPTER_UNCHECKED)} card(s) the chapter-number "
              f"check could not judge, named so none of them is silent:")
        by_reason = {}
        for spec_id, scene_id, url, why in qc.CHAPTER_UNCHECKED:
            by_reason.setdefault(why, []).append("%s -> %s" % (scene_id, url))
        for why, rows in sorted(by_reason.items()):
            print(f"  {len(rows)} x {why}:")
            for row in rows[:3]:
                print(f"    {row}")
            if len(rows) > 3:
                print(f"    ... and {len(rows) - 3} more of this reason")
    if duration_leads:
        # The denominator is the population duration_lead can fire on: a spec that
        # declares a duration on at least one scene. It used to be a name that was
        # never assigned, so the line raised NameError on any tree with a lead and the
        # check died after printing clean verdicts - the tail read as a pass.
        # Counted from `loaded`, not from the coverage lists: `partial` is rebound to a
        # bool by the coverage-floor block further down, so len(partial) here raised
        # "object of type 'bool' has no len()" on any tree with a duration lead.
        declaring = sum(1 for _p, _s, _f in loaded
                        if any((sc.get("duration") or 0) > 0 for sc in (_s.get("scenes") or [])))
        print(f"duration lead {len(duration_leads)} of {declaring} specs that declare "
              f"durations. A stale set "
              f"changes no frame a reader sees; it means a rebuild from that spec would not "
              f"reproduce the file that shipped")
        for note in duration_leads:
            print(f"  duration: {note}")
    if lead_notes:
        print(f"lead notes: {len(lead_notes)} card line(s) open with a figure or an ordinal")
        for note in lead_notes:
            print(f"  note: {note}")
    if floor is not None and drift_checked > floor:
        print(f"closing-card coverage rose to {drift_checked} from {floor}; raise the "
              f"floor in {COVERAGE_FLOOR}.")
    if stale_bidi:
        total = sum(len(v) for v in stale_bidi.values())
        print(f"bidi baseline: {total} recorded finding(s) across {len(stale_bidi)} spec(s) "
              f"are no longer in their spec; drop them from video/bidi-baseline.json")
    if published_bidi:
        total = sum(len(v) for v in published_bidi.values())
        print(f"published films: {total} bidi finding(s) across {len(published_bidi)} spec(s), "
              f"known and not failing - the film's audio carries this text as recorded, so the "
              f"spec is right and the card is not; fix in a re-cut, never by editing the spec")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
