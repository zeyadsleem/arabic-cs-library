# -*- coding: utf-8 -*-
"""Check that every wired poster shows the card BEFORE its reveal.

A poster is the frame a reader sees before pressing play, and a card with a
reveal holds its second half back until the voice reaches it. The poster is the
first state, ruled on 17 Dec 2026 by looking at both states at both sizes: the
reveal adds text, text does not survive the reduction to a thumbnail, and a
poster taken at or after the reveal shows the finished card as grey lines under a
title that still reads.

This check used to say the opposite - it failed a pre-reveal poster and its
--retake wrote one from the revealed state. That direction shipped twenty late
posters before it was caught, so the words matter here as much as the pixels.

The check compares the delivered poster with both rendered states of the poster
scene and counts pixels that differ. A post-reveal poster differs from the
revealed card by 8 to 20 pixels at 240x135 and from the pre-reveal card by 150 to
800; a pre-reveal poster is the other way round. The gap is wide enough to call a
defect rather than a judgement.

Run from the repo root:
    python3 -m scripts.video.check_posters                 # report
    python3 -m scripts.video.check_posters --retake         # re-take what fails
    python3 -m scripts.video.check_posters --only /book/aosabook/v1-asterisk/index/

Exit status: 1 when any poster is at or after its reveal, 0 otherwise. Needs Chrome.

Not the poster gate. The gate is scripts/video/check_poster_from_film.py, which
judges a poster against its own film and is what the chain runs; this file is kept
as the render probe's subject (scripts/video/test_render_probe.py imports it) and as
the tool for --retake. Deleting it would delete a chain-visible test's subject, which
is a migration of that test, not a cleanup.
"""

from __future__ import annotations

import argparse
import glob
import json
import os
import shutil
import subprocess
import sys

if __package__ in (None, ""):
    sys.exit("run as python3 -m scripts.video.check_posters")

from scripts.video.fetch import ShortDownload, fetch as fetch_clip
import tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import render   # noqa: E402
import scenes as sl   # noqa: E402
import theme    # noqa: E402

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SIZE = (240, 135)
DIFF = 20            # a pixel counts as different above this grey-level gap
REVEAL_MIN = 25      # pixels differing from the revealed card, at most
PRE_MIN = 100        # pixels differing from the pre-reveal card, at least
SETTLE = 0.5         # seconds before the reveal to take the poster (floor)
try:
    from scripts.video.assemble import POSTER_SETTLE
except Exception:      # the build is not importable here; keep the same number
    POSTER_SETTLE = 0.6


def key_for_page(page):
    """The map key a provenance page path belongs to, or None."""
    if not page or not page.endswith(".md"):
        return None
    rel = page[:-3]
    for root in ("content/", "content-src/"):
        if rel.startswith(root):
            rel = rel[len(root):]
            break
    if "/" not in rel:
        return None
    d, f = rel.rsplit("/", 1)
    if "--" in f:
        chapter, slug = f.split("--", 1)
        return f"/book/{d}/{chapter}/{slug}/"
    return f"/book/{d}/{f}/"


def _gray(path):
    res = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-vf",
                          f"scale={SIZE[0]}:{SIZE[1]},format=gray", "-frames:v", "1",
                          "-f", "rawvideo", "-"], capture_output=True)
    return res.stdout


def diff_count(a, b):
    """Pixels that differ between two images at SIZE, or None if unreadable."""
    A, B = _gray(a), _gray(b)
    if not A or len(A) != len(B):
        return None
    return sum(1 for x, y in zip(A, B) if abs(x - y) > DIFF)


def verdict(ab, pa, pb):
    """post-reveal, PRE-REVEAL, unclear, or no reveal on this card."""
    if not ab or ab < 20:
        return "no reveal on this card"
    if pa is None or pb is None:
        return "unreadable"
    if pb < pa * 0.5:
        return "post-reveal"
    if pa < pb * 0.5:
        return "PRE-REVEAL"
    return "unclear"


def states(spec, work):
    """Render the poster scene in both states; returns (A, B) PNG paths."""
    cfg = spec.get("poster") or {}
    idx = cfg.get("scene", 0)
    scene = dict(spec["scenes"][idx])
    scene["reveal_at"] = 3          # only "has a reveal at all" matters to the picture
    hl = spec.get("head_left") or theme.DEFAULT_HEAD_LEFT
    hr = spec.get("head_right") or theme.DEFAULT_HEAD_RIGHT
    out = {}
    name = spec["id"].replace("/", "-")
    for state in ("A", "B"):
        html = theme.page(sl.build(scene), state, scene.get("extra_css", ""), hr, hl)
        png = os.path.join(work, f"{name}-{state}.png")
        render.render(html, png, work, f"{name}-{state}")
        out[state] = png
    return out["A"], out["B"]


def entries(specs_dir):
    """(spec path, map key, map entry, spec) for every wired lesson."""
    vm = json.load(open(os.path.join(REPO, "src/lib/video-map.json"), encoding="utf-8"))["videos"]
    for path in sorted(glob.glob(os.path.join(specs_dir, "**/*.json"), recursive=True)):
        try:
            spec = json.load(open(path, encoding="utf-8"))
        except (OSError, ValueError):
            continue
        key = key_for_page(((spec.get("provenance") or {}).get("page") or ""))
        if key and key in vm:
            yield path, key, vm[key], spec


def poster_file(entry):
    p = entry.get("poster") or ""
    if p.startswith("/media/"):
        return os.path.join(REPO, "static", p.lstrip("/"))
    return p


def frames(video, work, seconds=9.0, fps=4):
    """Sample the opening seconds once; returns [(t, png)]."""
    os.makedirs(work, exist_ok=True)
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-t", str(seconds), "-i", video,
                    "-vf", f"fps={fps}", os.path.join(work, "f%03d.png")], check=True)
    out = []
    for i, png in enumerate(sorted(glob.glob(os.path.join(work, "f*.png"))), start=1):
        out.append((round(i / fps, 3), png))
    return out


def reveal_frame(sampled, A, B):
    """The first sampled frame the gate itself would call post-reveal, or None.

    The reveal is found with the same relative rule verdict() applies to a poster,
    not with a pixel threshold. An absolute threshold cannot work here: a frame of
    a real film sits about 230 pixels from a rendered card on this film's own
    numbers, so a bar of REVEAL_MIN (25) is never met by any frame of any film, and
    a retake that waits for it silently falls through to its fallback every time.
    """
    ab = diff_count(A, B)
    for t, png in sampled:
        if verdict(ab, diff_count(png, A), diff_count(png, B)).upper() == "POST-REVEAL":
            return t, png
    return None


def retake(entry, spec, poster, work, log):
    """Download the asset, find the reveal, and replace the poster if it matches.

    Two ways to know where the reveal is. Preferred: the frame the gate would call
    post-reveal against the spec's rendered cards. Fallback, for a video whose card
    no longer matches its spec (edited after the build): the video's own two states,
    taken as its first frame and the frame furthest from it inside the poster scene,
    so the poster still shows the card the video actually holds. Either way the
    reveal is a frame, and the poster is the frame before it - not the frame before
    whichever frame happened to differ most from the opening.
    """
    url = entry["src"]
    video = os.path.join(work, "asset.mp4")
    try:
        fetch_clip(url, video)
    except ShortDownload as exc:
        # A short file read as an artefact says "no reveal in the poster scene",
        # which is a statement about the video and would be false.
        return "download failed", {"short": str(exc)}
    A, B = states(spec, work)
    scene = (spec.get("scenes") or [{}])[(spec.get("poster") or {}).get("scene", 0)]
    window = max(4.0, min(float(scene.get("duration") or 9.0) - 0.5, 30.0))
    sampled = frames(video, os.path.join(work, "frames"), seconds=window)
    source = "rendered card"
    hit = reveal_frame(sampled, A, B)
    if hit is None:
        # The video's own states: the opening frame, and the frame furthest from it.
        first = sampled[0]
        far = max(sampled, key=lambda f: diff_count(f[1], first[1]) or 0)
        spread = diff_count(far[1], first[1]) or 0
        if spread < PRE_MIN:
            return "no reveal in the poster scene", {"spread": spread}
        A, B, source = first[1], far[1], "the video's own states"
        hit = reveal_frame(sampled, A, B)
        if hit is None:
            return "no reveal in the poster scene", {"source": source}
    t, png = hit
    # The poster is the frame BEFORE the reveal, so walk back from it rather than
    # forward: the last sampled frame at or before reveal - POSTER_SETTLE, and
    # never earlier than the floor the build uses for a scene that reveals nothing.
    want = max(SETTLE, t - POSTER_SETTLE)
    pick = next(((tt, pp) for tt, pp in reversed(sampled) if tt <= want), (t, png))
    tmp = os.path.join(work, "poster.jpg")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", pick[1], "-q:v", "2", tmp], check=True)
    pa, pb = diff_count(tmp, A), diff_count(tmp, B)
    # The bar is the gate's own: the frame has to be one verdict() calls PRE-REVEAL,
    # which is a relative comparison, not an absolute number. A frame taken from the
    # video carries its encoding noise and the progress bar, which the rendered card
    # does not, so an absolute bar rejects every real frame - and did, silently,
    # until this was written as the gate's rule instead of a second opinion of it.
    ok = (pa is not None and pb is not None
          and verdict(diff_count(A, B), pa, pb).upper() == "PRE-REVEAL")
    if not ok:
        return f"verify failed (A {pa}, B {pb})", {"source": source}
    shutil.copyfile(tmp, poster)
    # Read the file that was actually written back and compare that, because a
    # rewrite tool that reports success without looking at its own output is how
    # the late posters happened in the first place.
    back_a, back_b = diff_count(poster, A), diff_count(poster, B)
    if (back_a is None or back_b is None
            or verdict(diff_count(A, B), back_a, back_b).upper() != "PRE-REVEAL"):
        return (f"wrote a frame that does not read as pre-reveal "
                f"(A {back_a}, B {back_b})"), {"source": source}
    return (f"re-taken from {source}: frame at {pick[0]:.2f}s, wanted at or before "
            f"{want:.2f}s, A {back_a} B {back_b}"), {
                "at": pick[0], "wanted_at": round(want, 3),
                "poster_vs_a": back_a, "poster_vs_b": back_b}


def stat_warnings(specs_dir):
    """Every stats entry that is not a {value, label} pair, named page by page.

    A bare string in a title card is a fault in the spec, not a shape the renderer should
    accept: it prints a number with no label, and nobody learns until a film is cut from it.
    The renderer draws it so a full run can finish; this list is what gets it fixed, so it
    names the page, the spec file and the entry, and says whether the page is filmed.

    This walks the spec directory rather than the video map, because a spec for a page that
    has no film yet is not wired in the map and is the cheapest one to fix: the fault is
    found here before the film exists rather than after it is cut.
    """
    vm = json.load(open(os.path.join(REPO, "src/lib/video-map.json"), encoding="utf-8"))["videos"]
    out = []
    for path in sorted(glob.glob(os.path.join(specs_dir, "**/*.json"), recursive=True)):
        try:
            spec = json.load(open(path, encoding="utf-8"))
        except (OSError, ValueError):
            continue
        page = (spec.get("provenance") or {}).get("page") or ""
        key = key_for_page(page) or page
        entry = vm.get(key_for_page(page) or "", {})
        for i, scene in enumerate(spec.get("scenes") or []):
            for j, item in sl.stat_faults(scene):
                out.append({"page": key, "spec": os.path.relpath(path, REPO),
                            "scene": i, "entry": "stats[%s]" % j, "value": repr(item),
                            "film": bool(entry.get("src"))})
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--specs", default=os.path.join(REPO, "video/specs"))
    ap.add_argument("--only", default="", help="one map key")
    ap.add_argument("--changed", nargs="?", const="HEAD^", default="",
                    help="only the posters whose file changed against this git ref (default HEAD^); "
                         "a full run renders every poster and takes minutes")
    ap.add_argument("--retake", action="store_true")
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()

    changed = None
    if args.changed:
        out = subprocess.run(["git", "-C", REPO, "diff", "--name-only", args.changed, "--", "static"],
                             capture_output=True, text=True)
        if out.returncode != 0:
            # A shallow checkout has no history, so there is no diff to scope this to.
            # Saying nothing would read as a clean result, so it says all three things:
            # no diff visible, why, and what it therefore did not judge.
            print("check_posters: no diff visible: git cannot resolve %r in this clone (%s), so 0 "
                  "poster(s) were compared - this is not a pass. A full-history checkout judges "
                  "the posters that changed against it."
                  % (args.changed, out.stderr.strip().splitlines()[0] if out.stderr.strip() else "no such ref"),
                  flush=True)
            return 0
        changed = {os.path.join(REPO, p.strip()) for p in out.stdout.splitlines() if p.strip()}
        if not changed:
            print("check_posters: no poster changed against %r - nothing to render" % args.changed,
                  flush=True)
            return 0

    warns = stat_warnings(args.specs)
    for w in warns:
        print("STATS   page=%s  spec=%s  scene=%d %s = %s  film=%s"
              % (w["page"], w["spec"], w["scene"], w["entry"], w["value"],
                 "yes" if w["film"] else "no"), flush=True)
    if warns and not args.json:
        print("check_posters: %d malformed stat(s) in %d spec(s), %d of them on a page with "
              "no film; the renderer draws them label-less, the specs need fixing"
              % (len(warns), len({w["spec"] for w in warns}),
                 sum(1 for w in warns if not w["film"])), flush=True)

    work = tempfile.mkdtemp(prefix="posters-")
    rows, bad = [], 0
    for path, key, entry, spec in entries(args.specs):
        if args.only and key != args.only:
            continue
        poster = poster_file(entry)
        if changed is not None and poster not in changed:
            continue
        if not poster or not os.path.exists(poster):
            rows.append({"key": key, "verdict": "poster missing"})
            continue
        idx = (spec.get("poster") or {}).get("scene", 0)
        scene = (spec.get("scenes") or [{}])[idx] if spec.get("scenes") else {}
        if not (scene.get("stats") or scene.get("items")):
            continue                      # nothing reveals on this card
        try:
            A, B = states(spec, work)
        except Exception as exc:                 # one broken spec must not stop the run
            rows.append({"key": key, "verdict": "cannot render", "error": repr(exc)})
            print(f"{'cannot render':22} {key}  ({exc})", flush=True)
            continue
        pa, pb = diff_count(poster, A), diff_count(poster, B)
        v = verdict(diff_count(A, B), pa, pb)
        row = {"key": key, "at": (spec.get("poster") or {}).get("at"),
               "verdict": v, "poster_vs_a": pa, "poster_vs_b": pb}
        if v.upper() == "PRE-REVEAL":
            # pre-reveal is what the rule asks for: it is the pass, not the fault
            rows.append(row)
            if not args.json:
                print(f"{row['verdict']:22} at={row['at']} {key}  (pre-reveal, the rule)",
                      flush=True)
            continue
        if v.upper() == "POST-REVEAL":
            if args.retake:
                status, info = retake(entry, spec, poster, work, row)
                row.update({"retake": status, **info})
                if not status.startswith("re-taken"):
                    bad += 1
            else:
                bad += 1
        rows.append(row)
        if not args.json:
            print(f"{row['verdict']:22} at={row['at']} {key}"
                  + (f"  -> {row.get('retake')} at {row.get('at')}s "
                     f"(A {row.get('poster_vs_a')}, B {row.get('poster_vs_b')})"
                     if row.get("retake") else ""), flush=True)
    if args.json:
        print(json.dumps(rows, ensure_ascii=False, indent=1))
    print(f"{len(rows)} poster(s) checked, {bad} at or after their reveal and needing a "
          f"re-take; a poster that is pre-reveal passes, which is the rule", flush=True)
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
