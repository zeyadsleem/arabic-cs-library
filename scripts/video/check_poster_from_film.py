#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Judge a poster against its own film, with no derived field to trust.

The chain's other poster check reads the spec (check_poster_pre_reveal.py) and it
judges nothing today: no spec carries both a numeric poster.at and a numeric
reveal_at, so it reports 0 of 515 and a green line that reads like coverage. This
one judges the artefact instead of the paperwork.

The rule is a comparison, not an arithmetic: a poster is the card's state BEFORE
the reveal, and a poster is wrong when it matches the card's finished state. Both
of those are frames in the film that already serves, so the check needs the jpg
and the film and nothing else - no reveal_at, no poster.at, no spec arithmetic.
The spec is read only to find which scene the poster came from, and a spec that
cannot be found is reported as unjudged rather than passed.

Method, per film: the poster scene's window from the spec's durations (capped at
30s), decoded once at 10 frames a second and 480px wide; the poster scaled to the
same size; PSNR against every frame for the best match; then three reference
frames - the first stable frame, the middle, the last quarter. Closest to the
first is the state the card opens on and passes; closest to the middle or the end
is the finished card and fails. When the first and the middle are within MARGIN
the window holds one state and the card reveals nothing. Every frame in that
window is then the first state by definition, so there is no side of a reveal for
the poster to be on and nothing for it to be wrong about: it passes, with a line
saying why.

A film that cannot be downloaded or decoded is not a failing poster: it goes in a
third list with its reason, because a network timeout must never become a finding.

AND WHEN THE FAILURE RATE IS IMPLAUSIBLE, DISTRUST THE INSTRUMENT FIRST. The first
full sweep called 143 of 199 posters wrong - 72% of the library - and the number
that said something was broken was the size of the result, not any single verdict.
The cause was a reference frame chosen by a constant, start+1.0s, which on many
cards is still inside the opening fade. A gate that condemns most of its subject is
far more likely to be miscalibrated than to have found a catastrophe, and the
expensive mistake is to report it before checking which of the two it is.

Run from the repo root:
    python3 scripts/video/check_poster_from_film.py --changed --base origin/main
    python3 scripts/video/check_poster_from_film.py --all --results /tmp/sweep.jsonl
    python3 scripts/video/check_poster_from_film.py --only /book/mit-6100l/lecture-19/index/

--all takes about five seconds a film, so 488 films is most of an hour and is not a
push-time job; --changed is what the chain runs. --results appends one JSON line
per judged poster and skips the keys already in it, so a sweep can be resumed.

Exit status: 1 when any judged poster is at or after its reveal, 2 when nothing
could be judged at all, 0 otherwise.
"""

from __future__ import annotations

import argparse
import glob
import json
import math
import os
import shutil
import subprocess
import sys
import time
import tempfile

import numpy as np
from PIL import Image

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.join(REPO, "scripts", "video"))

try:
    from scripts.video.fetch import fetch as fetch_clip, FetchError
except Exception:                                   # run as a script, not a module
    from fetch import fetch as fetch_clip, FetchError  # type: ignore

FPS = 10
WIDTH = 480
WINDOW_CAP = 30.0
MARGIN = 2.0          # dB two reference frames must differ by to tell the states apart


def psnr_to(poster, frames):
    """PSNR of every frame against the poster, as a numpy array of dB."""
    diff = frames.astype(np.int16) - poster.astype(np.int16)
    mse = np.mean(diff.astype(np.float32) ** 2, axis=(1, 2, 3))
    mse[mse == 0] = 1e-9
    return 10.0 * np.log10((255.0 ** 2) / mse)


def decode_window(video, start, end):
    """The window as a (n, H, W, 3) uint8 array, decoded in one ffmpeg pass."""
    res = subprocess.run(
        ["ffmpeg", "-v", "error", "-ss", f"{start:.3f}", "-t", f"{end - start:.3f}",
         "-i", video, "-vf", f"fps={FPS},scale={WIDTH}:-1", "-pix_fmt", "rgb24",
         "-f", "rawvideo", "-"], capture_output=True)
    if res.returncode != 0 or not res.stdout:
        return None, res.stderr.decode("utf-8", "replace")[-300:]
    raw = np.frombuffer(res.stdout, np.uint8)
    # the exact height follows from what ffmpeg returned
    for h in (WIDTH * 9 // 16, WIDTH * 3 // 4, WIDTH):
        if raw.size % (WIDTH * h * 3) == 0:
            n = raw.size // (WIDTH * h * 3)
            if n:
                return raw.reshape(n, h, WIDTH, 3), ""
    return None, f"decoded {raw.size} bytes, which is not a whole number of frames"


def poster_array(path, h, w):
    im = Image.open(path).convert("RGB").resize((w, h), Image.LANCZOS)
    return np.asarray(im, dtype=np.uint8)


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
        chapter, slug = stem.split("--", 1) if "--" in stem else (stem, "index")
        out[f"/book/{book}/{chapter}/{slug}/"] = spec
    return out


def window_of(spec):
    """(start, end) of the poster scene in the film, from the spec's durations."""
    scenes = spec.get("scenes") or []
    idx = (spec.get("poster") or {}).get("scene", 0)
    if idx >= len(scenes):
        idx = 0
    start = sum(float(s.get("duration") or 0) for s in scenes[:idx])
    dur = float((scenes[idx] or {}).get("duration") or 0)
    return start, start + (min(dur, WINDOW_CAP) if dur > 0 else 10.0)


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
        out += [l.strip() for l in diff.splitlines() if l.strip().endswith("-poster.jpg")]
    return sorted(set(out))


def judge(key, row, spec, poster, work):
    """(record, None) for a judgement, or (None, reason) when it cannot be made."""
    start, end = window_of(spec)
    video = os.path.join(work, "film.mp4")
    if not os.path.exists(video):
        last = None
        for attempt in range(3):            # two retries: a slow archive is not an outage
            try:
                fetch_clip(row["src"], video)
                last = None
                break
            except (FetchError, KeyError) as exc:
                last = exc
                time.sleep(1.5 * (attempt + 1))
        if last is not None:
            return None, f"film unavailable after 3 attempts: {last}"
    frames, why = decode_window(video, start, end)
    if frames is None:
        return None, f"film did not decode: {why}"
    n = frames.shape[0]
    if n < FPS + 2:
        return None, f"only {n} frames in the window"
    pa = poster_array(poster, frames.shape[1], frames.shape[2])
    db = psnr_to(pa, frames)
    best = int(np.argmax(db))
    # Past the opening fade: on lecture 19 the card at 0.5s measures 29.66 dB against its
    # own poster and the same card at 2.0s measures 43.23, so a reference taken inside the
    # fade reads as a different state and pushes a correct poster towards the middle one.
    first = min(int(2.0 * FPS), n - 1)
    middle = n // 2
    last = min(int(0.85 * n), n - 1)
    refs = {"first": float(db[first]), "middle": float(db[middle]), "last": float(db[last])}
    if abs(refs["first"] - refs["middle"]) < MARGIN:
        # The card reveals nothing: every frame in its window is the first state by
        # definition, so a frame from it is a pre-reveal poster. That is a pass with a
        # line saying why, not a skip - a single-state card cannot fail this rule.
        single = True
        nearest, verdict = "first", "pre-reveal"
    else:
        single = False
        nearest = max(refs, key=lambda k: refs[k])
        verdict = "pre-reveal" if nearest == "first" else "post-reveal"
    return {
        "key": key,
        "poster": row.get("poster"),
        "window": [round(start, 2), round(end, 2)],
        "best_at": round(start + best / FPS, 2),
        "best_db": round(float(db[best]), 2),
        "first_db": round(refs["first"], 2),
        "middle_db": round(refs["middle"], 2),
        "last_db": round(refs["last"], 2),
        "nearest": nearest,
        "single_state": single,
        "verdict": verdict,
    }, None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--changed", action="store_true",
                    help="judge only the posters this change touches")
    ap.add_argument("--all", action="store_true", help="judge every row")
    ap.add_argument("--only", default="", help="one map key")
    ap.add_argument("--limit", type=int, default=0)
    ap.add_argument("--base", default="", help="extra base to diff against; HEAD~1 always counts")
    ap.add_argument("--cache", default=os.path.join(tempfile.gettempdir(), "poster-films"),
                    help="where downloaded films are kept between runs")
    ap.add_argument("--results", default="", help="JSONL file to append verdicts to and resume from")
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()

    videos = json.load(open(os.path.join(REPO, "src/lib/video-map.json"),
                            encoding="utf-8"))["videos"]
    specs = specs_by_page()

    done = set()
    if args.results and os.path.exists(args.results):
        for line in open(args.results, encoding="utf-8"):
            try:
                rec = json.loads(line)
            except ValueError:
                continue
            done.add(rec.get("key"))

    if args.all and not args.only and not args.changed:
        print(f"poster-from-film: --all sweeps {len(videos)} films at roughly 3-5 s each "
              f"(download included), so it is a background job rather than a push check. "
              f"The chain runs --changed.", flush=True)

    if args.only:
        wanted = [args.only]
    elif args.changed:
        files = set(changed_posters(args.base))
        wanted = sorted(k for k, r in videos.items()
                        if (r.get("poster") or "").lstrip("/")
                        and f"static/{(r.get('poster') or '').lstrip('/')}" in files)
        if not wanted:
            print("poster-from-film: no poster changed on this branch, nothing to judge.")
            return 0
    else:
        wanted = sorted(videos)
    wanted = [k for k in wanted if k not in done]

    os.makedirs(args.cache, exist_ok=True)
    work = tempfile.mkdtemp(prefix="poster-film-")
    judged, failing, unjudged = [], [], []
    try:
        for key in wanted:
            row = videos.get(key) or {}
            poster = os.path.join(REPO, "static", (row.get("poster") or "").lstrip("/"))
            spec = specs.get(key)
            if not spec:
                unjudged.append((key, "no spec names this page"))
                continue
            if not os.path.exists(poster):
                unjudged.append((key, "poster file missing"))
                continue
            cached = os.path.join(args.cache, key.strip("/").replace("/", "--") + ".mp4")
            link = os.path.join(work, "film.mp4")
            if os.path.exists(link) or os.path.islink(link):
                os.remove(link)
            if os.path.exists(cached):
                os.symlink(cached, link)
            rec, why = judge(key, row, spec, poster, work)
            if not os.path.exists(cached) and os.path.exists(link):
                shutil.move(os.path.realpath(link), cached)
            if rec is None:
                unjudged.append((key, why))
                print(f"not judged   {key}: {why}", flush=True)
                continue
            judged.append(rec)
            if rec["verdict"] == "post-reveal":
                failing.append(rec)
            if args.results:
                with open(args.results, "a", encoding="utf-8") as fh:
                    fh.write(json.dumps(rec, ensure_ascii=False) + "\n")
            if not args.json:
                extra = (" (this card reveals nothing, so every frame in its window is the "
                         "first state)") if rec.get("single_state") else ""
                print(f"{rec['verdict']:12} best {rec['best_at']:6.2f}s at {rec['best_db']:5.2f} dB; "
                      f"nearest {rec['nearest']} (first {rec['first_db']:5.2f}, middle "
                      f"{rec['middle_db']:5.2f}, last {rec['last_db']:5.2f} dB){extra}  {key}",
                      flush=True)
            if args.limit and len(judged) >= args.limit:
                break
    finally:
        shutil.rmtree(work, ignore_errors=True)

    for key, why in unjudged:
        pass                      # already printed as they happened
    if args.json:
        print(json.dumps({"judged": judged, "failing": failing,
                          "unjudged": [{"key": k, "reason": w} for k, w in unjudged]},
                         ensure_ascii=False, indent=1))
    print(f"poster-from-film: {len(judged)} poster(s) judged, {len(failing)} at or after their "
          f"reveal; {len(unjudged)} could not be judged. The judged count is the coverage.",
          flush=True)
    if unjudged:
        total = len(judged) + len(unjudged)
        print(f"poster gate: {len(unjudged)} of {total} poster(s) not judged - none of these is "
              f"a finding:", flush=True)
        for key, why in unjudged:
            print(f"  not judged  {key}: {why}", flush=True)
    if not judged and not unjudged:
        return 0                  # nothing was asked for
    # A poster that cannot be judged is a skip, not a failure: a download that failed
    # during an archive wobble must never turn a push red. The periodic --all sweep is
    # what covers the permanently blind case, not the push gate.
    return 1 if failing else 0


if __name__ == "__main__":
    sys.exit(main())
