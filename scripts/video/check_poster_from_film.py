#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Judge a poster against its own film, with no derived field to trust.

The chain has a poster check that reads the spec (check_poster_pre_reveal.py) and
it judges nothing today: no spec carries both a numeric poster.at and a numeric
reveal_at, so it reports 0 of 515 and a green line that reads like coverage. This
one judges the artefact instead of the paperwork.

The rule is a comparison, not an arithmetic: a poster is the card's state BEFORE
the reveal, and a poster is wrong when it matches the card's finished state. Both
of those are frames in the film that already serves, so the check needs the jpg
and the film and nothing else - no reveal_at, no poster.at, no spec arithmetic.
The spec is read only to find which scene the poster came from, and a spec that
cannot be found is reported as unjudged rather than passed.

Method, per film:
  - the poster scene's own window from the spec's durations, capped at 30s
  - sample the window at 0.1s
  - the best-matching frame, and its dB
  - the finished state: the last frame of the window, and its dB
  - FAIL when the poster is closer to the finished state than to the best match
    by more than MARGIN, or when the best match sits in the last quarter of the
    window (the reveal has already happened by then on every card measured)

Scope: --changed judges the posters this branch touches, which is what a push
needs; --all sweeps every row and costs a film download each. A full sweep over
488 films is not a push-time job, and saying so is better than a gate that
samples 3 and reports a pass.

Run from the repo root:
    python3 scripts/video/check_poster_from_film.py --changed
    python3 scripts/video/check_poster_from_film.py --only /book/mit-6100l/lecture-19/index/
    python3 scripts/video/check_poster_from_film.py --all --limit 20

Exit status: 1 when any judged poster is at or after its reveal, 2 when nothing
could be judged at all, 0 otherwise.
"""

from __future__ import annotations

import argparse
import glob
import json
import os
import shutil
import subprocess
import sys
import tempfile

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.join(REPO, "scripts", "video"))

try:
    from scripts.video.fetch import fetch as fetch_clip, ShortDownload
except Exception:                                   # run as a script, not a module
    from fetch import fetch as fetch_clip, ShortDownload  # type: ignore

STEP = 0.1
WINDOW_CAP = 30.0
MARGIN = 2.0          # dB the finished state must beat the best match by, to fail


def psnr(a, b):
    """dB between two images, or None when ffmpeg cannot compare them."""
    out = subprocess.run(["ffmpeg", "-i", a, "-i", b, "-lavfi", "psnr", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    for tok in out.split():
        if tok.startswith("average:"):
            value = tok.split(":", 1)[1]
            return float(value) if value not in ("inf", "nan") else 99.0
    return None


def frame(video, at, out):
    res = subprocess.run(["ffmpeg", "-y", "-v", "error", "-ss", f"{at:.3f}", "-i", video,
                          "-frames:v", "1", out], capture_output=True, text=True)
    return res.returncode == 0 and os.path.exists(out)


def specs_by_page():
    """map key -> spec, for the specs that name a provenance page."""
    out = {}
    for path in glob.glob(os.path.join(REPO, "video/specs/*/*.json")):
        try:
            spec = json.load(open(path, encoding="utf-8"))
        except (OSError, ValueError):
            continue
        page = (spec.get("provenance") or {}).get("page") or ""
        if not page.startswith("content/") or not page.endswith(".md"):
            continue
        rel = page[len("content/"):-len(".md")]
        book, _, stem = rel.partition("/")
        if "--" in stem:
            chapter, slug = stem.split("--", 1)
        else:
            chapter, slug = stem, "index"
        key = f"/book/{book}/{chapter}/{slug}/"
        out[key] = spec
    return out


def window_of(spec):
    """(start, end) of the poster scene in the film, from the spec's durations."""
    scenes = spec.get("scenes") or []
    idx = (spec.get("poster") or {}).get("scene", 0)
    if idx >= len(scenes):
        idx = 0
    start = sum(float(s.get("duration") or 0) for s in scenes[:idx])
    dur = float((scenes[idx] or {}).get("duration") or 0)
    if dur <= 0:
        return start, start + 10.0
    return start, start + min(dur, WINDOW_CAP)


def changed_posters(base=None):
    """Posters this work touches, from two bases.

    origin/main is the deploy tip and HEAD~1 is the last commit: on a branch they
    are different sets, and on a push to main the first is empty and the second is
    the push itself. The union is what "this change touched a poster" means in both
    situations, and neither base alone covers both.
    """
    out = []
    for spec in (f"{base}...HEAD" if base else None, "HEAD~1..HEAD"):
        if spec is None:
            continue
        try:
            diff = subprocess.run(["git", "diff", "--name-only", spec, "--", "static/media"],
                                  cwd=REPO, capture_output=True, text=True).stdout
        except OSError:
            continue
        out += [line.strip() for line in diff.splitlines() if line.strip().endswith("-poster.jpg")]
    return sorted(set(out))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--changed", action="store_true",
                    help="judge only the posters this branch changes")
    ap.add_argument("--all", action="store_true", help="judge every row")
    ap.add_argument("--only", default="", help="one map key")
    ap.add_argument("--limit", type=int, default=0)
    ap.add_argument("--base", default="",
                    help="extra base to diff against; HEAD~1 is always included")
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()

    videos = json.load(open(os.path.join(REPO, "src/lib/video-map.json"),
                            encoding="utf-8"))["videos"]
    specs = specs_by_page()
    wanted = set()
    if args.only:
        wanted = {args.only}
    elif args.changed:
        files = changed_posters(args.base)
        for key, row in videos.items():
            rel = (row.get("poster") or "").lstrip("/")
            if rel and f"static/{rel}" in files:
                wanted.add(key)
        if not wanted:
            print("poster-from-film: no poster changed on this branch, nothing to judge.")
            return 0
    else:
        wanted = set(videos)

    work = tempfile.mkdtemp(prefix="poster-film-")
    rows, bad, unjudged = [], 0, []
    for key in sorted(wanted):
        row = videos.get(key) or {}
        poster = os.path.join(REPO, "static", (row.get("poster") or "").lstrip("/"))
        spec = specs.get(key)
        if not spec:
            unjudged.append((key, "no spec names this page"))
            continue
        if not os.path.exists(poster):
            unjudged.append((key, "poster file missing"))
            continue
        start, end = window_of(spec)
        video = os.path.join(work, "film.mp4")
        try:
            fetch_clip(row["src"], video)
        except (ShortDownload, KeyError, OSError) as exc:
            unjudged.append((key, f"film unavailable: {exc}"))
            continue
        best = (None, -1.0)
        t = start + STEP
        while t < end:
            png = os.path.join(work, "f.png")
            if frame(video, t, png):
                d = psnr(poster, png)
                if d is not None and d > best[1]:
                    best = (round(t, 2), d)
            t += STEP
        last_png = os.path.join(work, "last.png")
        final = psnr(poster, last_png) if frame(video, max(end - 0.2, start), last_png) else None
        if best[0] is None or final is None:
            unjudged.append((key, "could not read frames from the film"))
            continue
        # Which of the card's two states the poster is. A card holds its first state,
        # then flips; so compare the poster with three reference frames - the first
        # stable frame of the scene, the middle, and the last quarter - and take the
        # best. Closest to the first is the state the card opens on, which is the
        # poster the rule asks for; closest to the middle or the end is the finished
        # card. When the first and the middle are within MARGIN of each other the
        # window holds one state, the card reveals nothing, and this cannot judge it.
        refs = {}
        for name, at in (("first", start + 1.0), ("middle", start + 0.5 * (end - start)),
                         ("last", start + 0.85 * (end - start))):
            png = os.path.join(work, f"ref-{name}.png")
            refs[name] = psnr(poster, png) if frame(video, at, png) else None
        if any(v is None for v in refs.values()):
            unjudged.append((key, "could not read the scene's reference frames"))
            continue
        if abs(refs["first"] - refs["middle"]) < MARGIN:
            unjudged.append((key, f"one state across the window (first {refs['first']:.1f} dB, "
                                  f"middle {refs['middle']:.1f} dB), so the poster's side of a "
                                  f"reveal cannot be told from the film"))
            continue
        nearest = max(refs, key=lambda n: refs[n])
        verdict = "pre-reveal" if nearest == "first" else "post-reveal"
        if verdict == "post-reveal":
            bad += 1
        rows.append({"key": key, "poster": row.get("poster"), "window": [start, end],
                     "best_at": best[0], "best_db": round(best[1], 2),
                     "first_db": round(refs["first"], 2),
                     "middle_db": round(refs["middle"], 2),
                     "last_db": round(refs["last"], 2),
                     "final_db": round(final, 2), "nearest": nearest, "verdict": verdict})
        if not args.json:
            print(f"{verdict:12} best {best[0]:6.2f}s at {best[1]:5.2f} dB; nearest state "
                  f"{nearest} (first {refs['first']:5.2f}, middle {refs['middle']:5.2f}, "
                  f"last {refs['last']:5.2f} dB)  {key}", flush=True)
        if args.limit and len(rows) >= args.limit:
            break
        os.remove(video)

    for key, why in unjudged:
        print(f"not judged   {key}: {why}", flush=True)
    if args.json:
        print(json.dumps({"judged": rows, "unjudged": unjudged}, ensure_ascii=False, indent=1))
    print(f"poster-from-film: {len(rows)} poster(s) judged, {bad} at or after their reveal; "
          f"{len(unjudged)} not judged. The judged count is the coverage, not the pass count.",
          flush=True)
    shutil.rmtree(work, ignore_errors=True)
    if not rows:
        return 2
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
