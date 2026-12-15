# -*- coding: utf-8 -*-
"""Check that every wired poster shows the revealed state of its first card.

A poster is the frame a reader sees before pressing play, and a card with a
reveal holds its second half back until the voice reaches it. Ten shipped
posters turned out to be sampled before that moment, showing a card with its
stats column or its item list missing: the spec's poster.at looked reasonable
and the audio is what decides the reveal, so nothing static could see it.

The check compares the delivered poster with both rendered states of the poster
scene and counts pixels that differ. Measured on the ten: a post-reveal poster
differs from the revealed card by 8 to 20 pixels at 240x135 and from the
pre-reveal card by 150 to 800; a pre-reveal poster is the other way round. The
gap is wide enough to call a defect rather than a judgement.

Run from the repo root:
    python3 -m scripts.video.check_posters                 # report
    python3 -m scripts.video.check_posters --retake         # re-take what fails
    python3 -m scripts.video.check_posters --only /book/aosabook/v1-asterisk/index/

Exit status: 1 when any poster is pre-reveal, 0 otherwise. Needs Chrome.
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
SETTLE = 0.5         # seconds past the reveal to take the poster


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


def retake(entry, spec, poster, work, log):
    """Download the asset, find the reveal, and replace the poster if it matches.

    Two ways to know where the reveal is. Preferred: the frame that matches the
    spec's rendered revealed card. Fallback, for a video whose card no longer
    matches its spec (edited after the build): the video's own two states, taken
    as its first frame and the frame furthest from it inside the poster scene, so
    the poster still shows the card the video actually holds.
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
    hit, source = None, "rendered card"
    for t, png in sampled:
        da, db = diff_count(png, A), diff_count(png, B)
        if db is not None and da is not None and db <= REVEAL_MIN and da >= PRE_MIN:
            hit = (t, png)
            break
    if hit is None:
        # The video's own states: the opening frame, and the frame furthest from it.
        first = sampled[0]
        far = max(sampled, key=lambda f: diff_count(f[1], first[1]) or 0)
        spread = diff_count(far[1], first[1]) or 0
        if spread < PRE_MIN:
            return "no reveal in the poster scene", {"spread": spread}
        A, B, source = first[1], far[1], "the video's own states"
        hit = far
    t, png = hit
    pick = next(((tt, pp) for tt, pp in sampled if tt >= t + SETTLE), (t, png))
    tmp = os.path.join(work, "poster.jpg")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", pick[1], "-q:v", "2", tmp], check=True)
    pa, pb = diff_count(tmp, A), diff_count(tmp, B)
    # The bar is "much closer to the revealed card than to the pre-reveal one",
    # not an absolute number: a frame taken from the video carries its encoding
    # noise and the progress bar, which the rendered card does not.
    ok = (pa is not None and pb is not None and pa >= PRE_MIN
          and pb <= max(REVEAL_MIN, pa * 0.25))
    if not ok:
        return f"verify failed (A {pa}, B {pb})", {"source": source}
    shutil.copyfile(tmp, poster)
    return f"re-taken from {source}", {"at": pick[0], "poster_vs_a": pa, "poster_vs_b": pb}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--specs", default=os.path.join(REPO, "video/specs"))
    ap.add_argument("--only", default="", help="one map key")
    ap.add_argument("--retake", action="store_true")
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()

    work = tempfile.mkdtemp(prefix="posters-")
    rows, bad = [], 0
    for path, key, entry, spec in entries(args.specs):
        if args.only and key != args.only:
            continue
        poster = poster_file(entry)
        if not poster or not os.path.exists(poster):
            rows.append({"key": key, "verdict": "poster missing"})
            continue
        idx = (spec.get("poster") or {}).get("scene", 0)
        scene = (spec.get("scenes") or [{}])[idx] if spec.get("scenes") else {}
        if not (scene.get("stats") or scene.get("items")):
            continue                      # nothing reveals on this card
        A, B = states(spec, work)
        pa, pb = diff_count(poster, A), diff_count(poster, B)
        v = verdict(diff_count(A, B), pa, pb)
        row = {"key": key, "at": (spec.get("poster") or {}).get("at"),
               "verdict": v, "poster_vs_a": pa, "poster_vs_b": pb}
        if v == "PRE-REVEAL":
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
    print(f"{len(rows)} poster(s) checked, {bad} needing a re-take", flush=True)
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
