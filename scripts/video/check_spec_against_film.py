"""Fail when a spec that changed cannot rebuild the film its row serves.

Every other gate reads the artefact and certifies it, or reads the spec and
certifies it. None compares the two, so a spec can drift from its film for as long
as nothing re-cuts it, and the first thing that notices is a re-cut arriving on a
live page at the wrong size. That happened twice on 15 Dec: date's spec said
title_px 88 against a card measuring 94, recursive's said 80 against 101, and
neither was caught before the films shipped.

This compares the one field that survived every existing gate: the height of the
closing card's headline. It renders the closing card from the spec, measures the
band, and measures the same band on the closing frame of the film the map row
currently serves. More than TOLERANCE apart fails.

The spec and the film disagree; establish which is right. For size, position and
layout the film is the record of what a reader saw, so the spec is corrected to it -
that order is how date produced a card smaller than the one it replaced. For the
words on the card the destination page's own heading is the authority, so whichever
of the two disagrees with the page is the one that gets fixed, and if that is the
film it is a re-cut and not a spec edit.

Why the rule has two halves and not one: a missing deed URI moves the mean absolute
difference by about a hundredth - measured at 1.03 with a worst pixel of 74 - and a
single capital letter moves it to 0.12 with a worst pixel of 124. Both were found on
15 Dec, one by the pass and one here, and a mean-only threshold passes both.

Only the specs the diff touches are checked - 447 re-renders is not a build step.

    python3 scripts/video/check_spec_against_film.py --base origin/main
    python3 scripts/video/check_spec_against_film.py --specs video/specs/x.json
"""

from __future__ import annotations

import argparse
import copy
import hashlib
import json
import os
import subprocess
import sys
import tempfile
import urllib.request

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))

from scripts.video import card_match as cm             # noqa: E402
from scripts.video import qc                            # noqa: E402
from scripts.video.deploy_base import resolve as resolve_deploy_base  # noqa: E402
from scripts.video import headline_band as hb          # noqa: E402
from scripts.video import render, scenes as scene_lib, theme  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
MAP = os.path.join(ROOT, "src", "lib", "video-map.json")
SPECS = os.path.join("video", "specs")
TOLERANCE = 2          # px; see headline_band's calibration note
def cache_dir():
    """Where fetched films live between runs.

    A run over 49 films is killed by anything that ends the process - a sandbox
    restart, a timeout, a closed laptop - and a cache in the system temp directory
    is wiped by the same event that killed it, so the next run pays the whole price
    again. This one sits under the user's cache directory, which outlives a
    restart. SPEC_FILM_CACHE overrides it for a scratch run.
    """
    override = os.environ.get("SPEC_FILM_CACHE")
    if override:
        return override
    base = os.environ.get("XDG_CACHE_HOME") or os.path.join(os.path.expanduser("~"), ".cache")
    return os.path.join(base, "arabic-cs-library", "spec-artefact")


CACHE = cache_dir()


def git(*args):
    return subprocess.run(["git", *args], cwd=ROOT, capture_output=True, text=True, check=True).stdout


def changed_specs(base):
    try:
        out = git("diff", "--name-only", base, "HEAD", "--", SPECS)
    except subprocess.CalledProcessError:
        print(f"cannot diff against {base}; pass --specs", file=sys.stderr)
        return []
    return [os.path.join(ROOT, p.strip()) for p in out.splitlines()
            if p.strip().endswith(".json") and os.path.exists(os.path.join(ROOT, p.strip()))]


def page_key(spec_path):
    """The map key a spec's provenance.page names.

    content/<book>/<chapter>--<slug>.md is the shape most books use;
    content/<book>/<chapter>/<slug>.md is the shape the deeper ones use.
    """
    spec = json.load(open(spec_path, encoding="utf-8"))
    page = (spec.get("provenance") or {}).get("page") or ""
    parts = page.split("/")
    if len(parts) == 3 and parts[0] in ("content", "content-src"):
        book, leaf = parts[1], parts[2]
        leaf = leaf[:-3] if leaf.endswith(".md") else leaf
        # content/<book>/<chapter>--<slug>.md, or content-src/<book>/<chapter>.md
        # whose page is that chapter's index.
        chapter, slug = leaf.split("--", 1) if "--" in leaf else (leaf, "index")
    elif len(parts) == 4 and parts[0] in ("content", "content-src"):
        book, chapter, leaf = parts[1], parts[2], parts[3]
        slug = leaf
        if "--" in slug:
            chapter, slug = slug.split("--", 1)
    else:
        return None
    slug = slug[:-3] if slug.endswith(".md") else slug
    return f"/book/{book}/{chapter}/{slug}/"


FETCH_TIMEOUT = 60


def film_sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for block in iter(lambda: f.read(1 << 20), b""):
            h.update(block)
    return h.hexdigest()


def cached_film_agrees(local, row):
    """Whether a kept film is the object the row records.

    A cache that survives a restart must be checked against something that is not
    the cache: the row carries the size and sha256 of the object a reader downloads,
    so a file kept under that name is only reused when it is that size and that
    hash. Without this, an archive object re-uploaded under the same name would be
    compared against the film it replaced, and the gate would certify the old one.
    """
    if not os.path.exists(local) or os.path.getsize(local) == 0:
        return False
    size = row.get("bytes")
    if isinstance(size, int) and os.path.getsize(local) != size:
        return False
    recorded = (row.get("sha256") or "").lower()
    if recorded and film_sha256(local) != recorded:
        return False
    return True


def served_film(url, row=None):
    """The film the row serves, from a cache that is never trusted blind.

    A film is fetched once and kept, so a second run over the same specs is local,
    and the kept copy survives a restart because it is not in the temp directory.
    A kept copy is reused only when it matches the row's recorded size and hash.
    The fetch is bounded: archive.org can hold a connection open for minutes, and an
    unbounded read turns a gate into a command that never returns, which reads as a
    pass when it is killed. A timeout is reported as a problem naming the url, never
    skipped quietly - a spec that could not be compared is not a spec that agrees.
    """
    row = row or {}
    os.makedirs(CACHE, exist_ok=True)
    local = os.path.join(CACHE, os.path.basename(url))
    if cached_film_agrees(local, row):
        return local
    last = None
    for attempt in (1, 2):
        try:
            with urllib.request.urlopen(url, timeout=FETCH_TIMEOUT) as r, open(local + ".part", "wb") as f:
                f.write(r.read())
            os.replace(local + ".part", local)
            return local
        except Exception as e:                                        # noqa: BLE001
            last = e
            print(f"spec-against-film: fetch attempt {attempt} of {url} failed: {e}", file=sys.stderr)
    raise RuntimeError(f"could not fetch {url} within {FETCH_TIMEOUT}s twice: {last}")


def render_closing(spec_path, workdir):
    """Render the closing card from the spec: its settled state, and its headline band.

    A closing card reveals; the film ends on the settled state, so both the "A" and
    the revealed "B" render are produced and the caller compares whichever the film
    actually ends on. Returning one of them and calling it the card would decide the
    answer before looking.
    """
    spec = json.load(open(spec_path, encoding="utf-8"))
    scene = copy.deepcopy(next((s for s in spec["scenes"] if s.get("template") == "closing"), None) or {})
    if not scene:
        return None
    # The pipeline does not print the spec's note verbatim: qc.card_note adds the
    # licence marker, or strips one that the row does not grant. A gate that rendered
    # the raw note would report a difference on every card whose credit the pipeline
    # completes, and call a correct card wrong.
    scene["note"] = qc.card_note(spec.get("book"), scene.get("note"), qc.load_licences())
    body = scene_lib.build(scene)
    pngs = []
    for state in ("A", "B"):
        if state == "B" and not scene.get("reveal_at"):
            continue
        out = os.path.join(workdir, f"{os.path.basename(spec_path)}-{state}.png")
        render.render(theme.page(body, state, scene.get("extra_css", ""),
                                 spec.get("head_right", theme.DEFAULT_HEAD_RIGHT),
                                 spec.get("head_left", theme.DEFAULT_HEAD_LEFT)),
                      out, workdir, f"card-{state}")
        pngs.append(out)
    b = hb.headline_band(hb.frame_gray(pngs[-1]))
    return {"pngs": pngs, "band": b[2] if b else None, "title_px": scene.get("title_px")}


def film_band(path):
    b = hb.headline_band(hb.frame_gray(path, seek=2))
    return b[2] if b else None


def resolve_base(explicit=None):
    """(base, why): the command line, then SPEC_STRICT_BASE, then what last shipped.

    The deployed tip comes from deploy_base.resolve(), which reads the gh-pages head
    commit's own message and falls back to deploy/last-deployed.json - the same resolver
    check_poster_from_film and check_poster_follows_spec use, and the same order
    ensure-strict-base.mjs fetches for. This used to borrow check_spec.strict_base(),
    which meant a change in check_spec could take this gate down with an ImportError;
    it did on 19 Dec. One value, one resolver, and the reason travels with the answer
    so a fallback shows up in the gate's own line instead of being inferred.
    """
    if explicit:
        return explicit, "given on the command line"
    env = os.environ.get("SPEC_STRICT_BASE")
    if env:
        return env, "SPEC_STRICT_BASE"
    tip, why = resolve_deploy_base(ROOT)
    if tip:
        return tip, why
    return "origin/main", f"no deploy base ({why}), fell back to origin/main"


PENDING = os.path.join(ROOT, "video", "spec-artefact-pending.tsv")


def load_pending(path=PENDING):
    """Specs whose card disagrees with the film their row serves, pending a re-cut.

    The finding stays reported and failing; the row names the cause so the next reader
    does not have to reconstruct the pair from a tsv (main, 20 Dec 2026). One row per
    spec. The row comes out when the film is re-cut from the spec.
    """
    out = {}
    if not os.path.exists(path):
        return out
    import csv as _csv
    with open(path, encoding="utf-8") as fh:
        rows = [l for l in fh if not l.startswith("#")]
    for rec in _csv.DictReader(rows, delimiter="\t"):
        if rec.get("spec"):
            out[rec["spec"]] = rec
    return out


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--base", default=None,
                    help="commit to diff for changed specs; defaults to the last deployed "
                         "source tip, then origin/main - the same base the other diff-scoped "
                         "gates use")
    ap.add_argument("--specs", nargs="*", default=None)
    ap.add_argument("--allow-fail", action="store_true", help="report and exit 0")
    args = ap.parse_args(argv)

    base, why = resolve_base(args.base)
    specs = [os.path.abspath(p) for p in args.specs] if args.specs else changed_specs(base)
    if not args.specs:
        print(f"spec-against-film: base {base} ({why})", file=sys.stderr)
    if not specs:
        print("spec-against-film: no changed spec in this diff, nothing to compare")
        return 0

    rows = json.load(open(MAP, encoding="utf-8")).get("videos") or {}
    problems, checked, unchecked = [], 0, []
    with tempfile.TemporaryDirectory() as work:
        for done, spec_path in enumerate(specs, 1):
            key = page_key(spec_path)
            # One line per spec, so a killed run can say which spec it was on and how
            # many it had finished, instead of looking like a gate that passed slowly.
            print(f"spec-against-film: {done}/{len(specs)} {key or os.path.relpath(spec_path, ROOT)}",
                  file=sys.stderr, flush=True)
            row = rows.get(key or "")
            if not row:
                # A spec whose page serves no film is a legitimate state: the spec
                # exists and the film is not built yet. Main's ruling of 16 Dec: it
                # is unchecked with the reason, never a card failure, or every later
                # change to one of those specs fails a gate about a card no film
                # carries and the gate teaches people to ignore it.
                unchecked.append(f"{os.path.relpath(spec_path, ROOT)}: no film served for "
                                 f"{key or 'an unknown page'} (no row in the map), so nothing to compare")
                continue
            try:
                card = render_closing(spec_path, work)
            except Exception as e:                                    # noqa: BLE001
                problems.append(f"{os.path.relpath(spec_path, ROOT)}: could not render the closing card: {e}")
                continue
            if card is None:
                problems.append(f"{os.path.relpath(spec_path, ROOT)}: the spec has no closing scene")
                continue
            spec_band, spec_px = card["band"], card["title_px"]
            try:
                film = served_film(row["src"], row)
            except Exception as e:                                    # noqa: BLE001
                problems.append(f"{os.path.relpath(spec_path, ROOT)}: could not fetch the served film "
                                f"{row['src']}: {e}")
                continue
            # The whole card, not one number from it: a spec that rebuilds its film
            # has the film's note, its byline, its headline and its size, because a
            # card that differs anywhere is not the card the film carries.
            frame = cm.film_card(film)
            # The structure decides and the pixels report (main, 16 Dec): a raw pixel
            # difference cannot tell a changed word from the same card read back through
            # a decoder, and on model-drawio it read 1.11 with 715 pixels over 8 on a
            # card that agrees edge for edge. A structural pass is preferred over a
            # pixel pass, and within either the closer one is reported.
            best = None
            for png in card["pngs"]:
                ok, why, report = cm.judge(frame, cm.rendered_card(png))
                if best is None or (ok, -report["mad"]) > (best[0], -best[2]["mad"]):
                    best = (ok, why, report, png)
            ok, why, report, png = best
            if not ok:
                problems.append(
                    f"{key}: the card the spec renders is not the card the film serves - "
                    f"{'; '.join(why)}. Reported, not decided on: mean absolute difference "
                    f"{report['mad']:.2f}, worst pixel {report['worst']}, and {report['over']} pixel(s) over "
                    f"{cm.PIXEL_MATCH}. title_px is {spec_px}. The spec and the "
                    f"film disagree; establish which is right. Size, position and layout: the film is what "
                    f"a reader saw, so correct the spec to it. The words on the card: the destination page's "
                    f"own heading is the authority, and if the film disagrees with the page it is a re-cut, "
                    f"not a spec edit.")
                continue
            band = hb.headline_band(hb.frame_gray(png))
            measured_film = band[2] if band else None
            checked += 1
            if spec_band is None or measured_film is None:
                problems.append(f"{key}: no headline band measured (spec {spec_band}, film {measured_film})")
                continue
            if abs(spec_band - measured_film) > TOLERANCE:
                problems.append(
                    f"{key}: the spec renders its closing headline at {spec_band} px and the film the row "
                    f"serves measures {measured_film} px, {abs(spec_band-measured_film)} px apart. title_px is "
                    f"{spec_px}. The film is right and the spec is wrong: correct the spec to what the film "
                    f"says before any re-cut, and never the other way round.")
            else:
                print(f"{key}: spec {spec_band} px, film {measured_film} px, agrees (title_px {spec_px})")

    print(f"spec-against-film: {checked} spec(s) compared against their films, "
          f"{len(unchecked)} unchecked (no film served), {len(problems)} problem(s)")
    for u in unchecked:
        print(f"  unchecked: {u}")
    pending = load_pending()
    for p in problems:
        spec = p.split(":", 1)[0].strip()
        rec = pending.get(spec)
        cause = ("  [pending-target: %s - %s]" % (rec.get("shape", ""), rec.get("reason", ""))
                 if rec else "")
        print(f"  {p}{cause}")
    if problems and not args.allow_fail:
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
