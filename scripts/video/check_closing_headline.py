#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every closing card's headline names the page it hands the reader to.

A closing card has one large Arabic line, and that line's job is the destination's
name. Until 21 Dec 2026 the card also carried a byline, and the byline gate compared
that. The byline is gone - it repeated the headline, or the book's name that the header
already prints, or a position the destination page prints itself - so the thing that
carries the name is the headline, and this reads the headline.

The authority for a page's title is its frontmatter: that is what the page renders, and
what a reader sees. The build's manifest is a copy of it that disagrees on 45 pages; it
is used only where no content file exists at all (go-tour's pages are generated), and a
card judged from the manifest says so in the report rather than passing as frontmatter.

A card passes when its headline carries the page's title, compared with the hamza, the
diacritics, the ta marbuta and the punctuation taken out. A shortened headline passes:
a card that prints "الخيوط" for a page titled "الخيوط: ما تدفعه مقابل التزامن" names its
destination, and a gate that calls 165 correct cards wrong is a gate people learn to
ignore. A card whose headline is a shortened form is reported as one, not silently
counted with the exact matches.

Three ways a card fails:

  claim     the headline opens with a chapter or section number - "الفصل 26: التزامن"
            - unless the claim is the whole headline, because then it is the name
  mismatch  the headline names the destination in its own words, which is a finding
  empty     the headline is empty

A destination that does not resolve to a page is not a headline defect: it is reported
on its own line, because the fix is the destination and the fix for a mismatch is the
headline, and one will be done before the other.

    python3 scripts/video/check_closing_headline.py            # report
    python3 scripts/video/check_closing_headline.py --gate     # exit 1 on a new finding
    python3 scripts/video/check_closing_headline.py --update-baseline
"""
from __future__ import annotations

import argparse
import glob
import json
import os
import re
import sys

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import qc  # noqa: E402
import check_closing_names as names  # noqa: E402

MANIFEST = os.path.join(REPO, "src/lib/generated/manifest.json")
BASELINE = os.path.join(REPO, "video/closing-headline-baseline.tsv")
SPECS = os.path.join(REPO, "video/specs")

PAGE_URL = re.compile(r"^/book/([^/]+)/([^/]+)/([^/]+)/$")
BOOK_URL = re.compile(r"^/book/([^/]+)/$")

CLAIM = re.compile(
    r"^(?:الفصل|القسم|الجزء|الوحدة|الدرس|المحاضرة|المجلد|الباب|الملحق|"
    r"Chapter|Section|Part|Unit|Lesson|Lecture|Volume|Appendix)\s+[\d٠-٩]+\s*[:：]\s*")


def pages():
    """(book, chapter, slug) -> (title, source), frontmatter first, manifest second."""
    out = {}
    for section in json.load(open(MANIFEST, encoding="utf-8")).get("sections") or []:
        key = (section.get("book"), section.get("chapter"), section.get("slug"))
        title = names.page_title(*key)
        out[key] = (title, "frontmatter") if title else (section.get("title") or "", "manifest")
    return out


def headline_of(scene):
    """The line the card draws large: its title, or the byline promoted into that slot.

    Twenty-six closing cards carry no written title and put the destination's name in
    `byline`; the template lifts that line into the headline slot, so on those cards the
    byline IS the headline. Reading only `title` there reported 27 empty headlines that
    a reader sees filled, which is a check measuring the spec instead of the card.
    """
    title = (scene.get("title") or "").strip()
    if title:
        return title
    import scenes  # noqa: E402  (scripts/video is on sys.path)
    if scenes._byline_has_title(scene):
        return (scene.get("byline") or "").strip()
    return ""


def judge(scene, page):
    """(verdict, headline, page title) for one closing card."""
    url = (scene.get("url") or "").strip()
    headline = headline_of(scene)
    u = url if url.endswith("/") else url + "/"
    m = PAGE_URL.match(u)
    if not m:
        return ("destination is a book root" if BOOK_URL.match(u) else
                "destination is off-site", headline, "")
    title, _source = page.get(tuple(m.groups()), ("", "manifest"))
    if not title:
        return "destination does not resolve", headline, ""
    if not headline:
        return "empty", headline, title
    claim = CLAIM.match(headline)
    if claim and headline[claim.end():].strip():
        return "claim", headline, title
    # A page title written "<Latin> (<Arabic>)" carries the name twice, and a card drawn for
    # an Arabic reader carries one half. Comparing the whole title called fourteen correct
    # cards mismatches - database-foundations' "النموذج المنطقي للبيانات" against "Logical
    # data model (نموذج البيانات المنطقي)" is the same name twice. The byline gate settled
    # this shape; this one compares the same way, Arabic half first and the whole title as a
    # fallback for a page that carries only one.
    latin, arabic = qc.split_page_title(title)
    for candidate in [arabic, title]:
        if not candidate:
            continue
        a, b = names.normalise(headline), names.normalise(candidate)
        if a and b and a == b:
            return "match", headline, title
        if a and b and (a in b or b in a):
            return "shortened form", headline, title
        # A shortened form need not be a substring: "النموذج المنطقي للبيانات" and
        # "نموذج البيانات المنطقي" are the same name with its words in another order, and
        # fourteen cards were called mismatches for that alone. Every word of the card's
        # line has to appear in the page's name; order and the definite article do not.
        if a and b:
            def bare(w):
                # Arabic glues its prepositions to the article: البيانات, للبيانات, بالبيانات
                # are one word wearing three prefixes, and a card that shortens a page's name
                # may pick a different one.
                for pre in ("وال", "بال", "كال", "فال", "لل", "ال"):
                    if w.startswith(pre) and len(w) > len(pre) + 2:
                        return w[len(pre):]
                return w
            want = [bare(t) for t in a.split() if len(t) > 2]
            have = {bare(t) for t in b.split()}
            if len(want) >= 2 and all(t in have for t in want):
                return "shortened form", headline, title
    return "mismatch", headline, title


def read_cards():
    for path in sorted(glob.glob(os.path.join(SPECS, "*", "*.json"))):
        spec = json.load(open(path, encoding="utf-8"))
        for scene in spec.get("scenes") or []:
            if scene.get("template") != "closing":
                continue
            yield os.path.relpath(path, REPO), scene


def run(gate=False, update=False):
    page = pages()
    rows = []
    for path, scene in read_cards():
        verdict, headline, title = judge(scene, page)
        rows.append((scene.get("id"), path, verdict, headline, title))
    counts = {}
    for row in rows:
        counts[row[2]] = counts.get(row[2], 0) + 1
    for verdict in ("match", "shortened form", "claim", "mismatch", "empty",
                    "destination is a book root", "destination is off-site",
                    "destination does not resolve"):
        print("  %-32s %5d" % (verdict, counts.get(verdict, 0)))
    print("closing cards read: %d" % len(rows))
    for row in rows:
        if row[2] in ("claim", "mismatch", "empty"):
            print("  %-9s %-58s %r against %r" % (row[2].upper(), row[0], row[3], row[4]))
    for row in rows:
        if row[2].startswith("destination "):
            print("  DEST      %-58s %r" % (row[0], row[3]))
    if update:
        with open(BASELINE, "w", encoding="utf-8") as fh:
            fh.write("scene\tverdict\n")
            for row in rows:
                if row[2] in ("claim", "mismatch", "empty"):
                    fh.write("%s\t%s\n" % (row[0], row[2]))
        print("baseline written: %s" % os.path.relpath(BASELINE, REPO))
        return 0
    if not gate:
        return 0
    known = set()
    if os.path.exists(BASELINE):
        for line in open(BASELINE, encoding="utf-8").read().splitlines()[1:]:
            if line.strip():
                known.add(line.split("\t")[0])
    findings = {row[0] for row in rows if row[2] in ("claim", "mismatch", "empty")}
    new = sorted(findings - known)
    stale = sorted(known - findings)
    for scene in new:
        print("  NEW    %s" % scene)
    for scene in stale:
        print("  STALE  %s (fixed: remove it from the baseline in the same commit)" % scene)
    print("gate: %d finding(s), %d new, %d stale" % (len(findings), len(new), len(stale)))
    return 1 if (new or stale) else 0


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--gate", action="store_true", help="exit 1 on a new or a stale finding")
    ap.add_argument("--update-baseline", action="store_true", help="re-cut the baseline file")
    args = ap.parse_args()
    sys.exit(run(gate=args.gate, update=args.update_baseline))
