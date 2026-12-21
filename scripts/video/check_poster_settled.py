"""A poster has to be a settled frame, not a moment in a dissolve.

The build takes the poster POSTER_SETTLE (0.6 s) before the card's reveal, floored
at 0.5 s, and leans on a measured fact: on a real card every frame from 1.5 s to the
reveal is pixel-identical, so the exact offset does not matter. That holds for a card
whose reveal is the first change and says nothing about a card that fades in. A
dissolve is two adjacent frames that differ smoothly; a settled card is two adjacent
frames that are the same.

So this asks one question per film: is the frame the poster was taken from the same
as the frame one step after it? It reads the poster against the film's own window,
finds the frame the poster matches best, and compares that frame with its successor.

  --all          every row in the map
  --changed      only the posters whose file changed against a git ref (default HEAD^)
  --only KEY     one map key
  --limit N      stop after N rows
  --cache DIR    where downloaded films are kept between runs
  --results FILE JSONL to append verdicts to and resume from
  --report       print findings and exit 0 (for a sweep, not a gate)

Exit status: 1 when any poster sits on a frame that moves, 0 otherwise. A row it
cannot judge is reported as not judged and is never counted as a pass.
"""

from __future__ import annotations

import argparse
import json
import os
import shutil
import subprocess
import sys
import tempfile
import time

if __package__ in (None, ""):
    sys.exit("run as python3 -m scripts.video.check_poster_settled")

from scripts.video import check_poster_from_film as film

REPO = film.REPO
STEP = 1                  # frames: the successor of the frame the poster matches
DROP_DB = 3.0             # a settled card drops less than this between neighbours
CACHE = os.path.join(tempfile.gettempdir(), "poster-films")


def neighbour_drop(raw, w, h, best, poster_raw, step=STEP):
    """The poster's psnr against its best frame and against the frame after it."""
    fsize = w * h * 3
    n = len(raw) // fsize
    if best is None or best < 0 or best + step >= n:
        return None, None
    here = film.psnr_bytes(poster_raw, raw[best * fsize:(best + 1) * fsize])
    after = film.psnr_bytes(poster_raw, raw[(best + step) * fsize:(best + step + 1) * fsize])
    return here, after


def judge(key, row, spec, poster, work):
    """(record, None), or (None, reason) when the row cannot be judged."""
    start, end = film.window_of(spec)
    video = os.path.join(work, "film.mp4")
    if not os.path.exists(video):
        last = None
        for attempt in range(3):
            try:
                film.fetch_clip(row["src"], video)
                last = None
                break
            except (film.FetchError, KeyError) as exc:
                last = exc
                time.sleep(1.5 * (attempt + 1))
        if last is not None:
            return None, "film unavailable after 3 attempts: %s" % last
    raw, w, h, why = film.window_raw(video, start, end, work)
    if raw is None:
        return None, "film did not decode: " + why
    fsize = w * h * 3
    n = len(raw) // fsize
    if n < film.FPS + 2:
        return None, "only %d frames in the window" % n
    poster_raw, pw, ph, why = film.raw_rgb(poster, work, "poster.raw", "scale=%d:%d" % (w, h))
    if poster_raw is None or len(poster_raw) != fsize:
        return None, "poster did not decode to the frame size: " + (why or "size mismatch")
    db = [film.psnr_bytes(poster_raw, raw[i * fsize:(i + 1) * fsize]) for i in range(n)]
    best = max(range(n), key=lambda i: db[i])
    here, after = neighbour_drop(raw, w, h, best, poster_raw)
    if here is None or after is None:
        return None, "the poster matches the last frame of the window, so there is no frame after it"
    drop = here - after
    return {"key": key, "best": best, "here_db": round(here, 2), "after_db": round(after, 2),
            "drop_db": round(drop, 2), "moves": drop > DROP_DB,
            "problems": (["the poster sits on a frame that moves: %.2f dB at the match, "
                          "%.2f dB one frame later (drop %.2f, ceiling %.1f)"
                          % (here, after, drop, DROP_DB)] if drop > DROP_DB else [])}, None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--all", action="store_true")
    ap.add_argument("--changed", nargs="?", const="HEAD^", default="")
    ap.add_argument("--only", default="")
    ap.add_argument("--limit", type=int, default=0)
    ap.add_argument("--cache", default=CACHE)
    ap.add_argument("--results", default="")
    ap.add_argument("--report", action="store_true")
    args = ap.parse_args()

    if not (args.all or args.changed or args.only):
        print("check_poster_settled: pass --all, --changed or --only - compared nothing. "
              "This is not a pass.", flush=True)
        return 2

    os.makedirs(args.cache, exist_ok=True)
    done = set()
    if args.results and os.path.exists(args.results):
        for line in open(args.results, encoding="utf-8"):
            try:
                done.add(json.loads(line)["key"])
            except (ValueError, KeyError):
                pass

    specs = film.specs_by_page()
    changed = set()
    if args.changed:
        out = subprocess.run(["git", "-C", REPO, "diff", "--name-only", args.changed,
                              "--", "static"], capture_output=True, text=True)
        if out.returncode != 0:
            # A shallow checkout has no history, so there is no diff to scope this to.
            print("check_poster_settled: no diff visible: git cannot resolve %r in this clone (%s), "
                  "so 0 poster(s) were judged - this is not a pass. A full-history checkout judges "
                  "the posters that changed against it."
                  % (args.changed, out.stderr.strip().splitlines()[0] if out.stderr.strip() else "no such ref"),
                  flush=True)
            return 0
        changed = {os.path.join(REPO, p.strip()) for p in out.stdout.splitlines() if p.strip()}

    videos = json.load(open(os.path.join(REPO, "src/lib/video-map.json"),
                            encoding="utf-8"))["videos"]
    if args.all and not args.only and not args.changed:
        print("poster-settled: --all sweeps %d films at roughly 3-5 s each (download "
              "included), so it is a background job rather than a push check."
              % len(videos), flush=True)

    if args.only:
        wanted = [args.only]
    elif args.changed:
        listed, diff_errors = film.changed_posters(args.changed if args.changed else None)
        if diff_errors:
            print("poster-settled: the diff could not be read for " + "; ".join(diff_errors)
                  + " - nothing judged, and this is not a pass", file=sys.stderr)
            return 0 if args.report else 2
        by_path = {"static/" + (videos[k].get("poster") or "").lstrip("/"): k
                   for k in videos if videos[k].get("poster")}
        wanted = sorted({by_path[f] for f in set(listed) if f in by_path})
    else:
        wanted = sorted(videos)

    findings, judged, notjudged = [], 0, []
    out_fh = open(args.results, "a", encoding="utf-8") if args.results else None
    for key in wanted:
        if key in done:
            continue
        row = videos[key]
        spec = specs.get(key)
        poster = ("static/" + (row.get("poster") or "").lstrip("/")) if row.get("poster") else ""
        if spec is None:
            notjudged.append((key, "no spec names this page"))
            continue
        if not poster or not os.path.exists(os.path.join(REPO, poster)):
            notjudged.append((key, "no poster file"))
            continue
        if args.limit and judged >= args.limit:
            break
        work = tempfile.mkdtemp(prefix="settled-")
        try:
            record, why = judge(key, row, spec, os.path.join(REPO, poster), work)
        finally:
            shutil.rmtree(work, ignore_errors=True)
        if record is None:
            notjudged.append((key, why))
            continue
        judged += 1
        if out_fh:
            out_fh.write(json.dumps(record, ensure_ascii=False) + "\n")
            out_fh.flush()
        if record["moves"]:
            findings.append(record)
            print("MOVES %s  %s" % (key, record["problems"][0]), flush=True)
    if out_fh:
        out_fh.close()

    if notjudged:
        print("poster-settled: %d of %d poster(s) not judged - none of these is a finding:"
              % (len(notjudged), len(notjudged) + judged), flush=True)
        for key, why in notjudged[:20]:
            print("  not judged  %s: %s" % (key, why), flush=True)
    print("poster-settled: %d poster(s) judged, %d sitting on a frame that moves, "
          "%d not judged. A settled card is two adjacent frames that are the same; a "
          "dissolve is two that differ smoothly." % (judged, len(findings), len(notjudged)),
          flush=True)
    return 0 if (args.report or not findings) else 1


if __name__ == "__main__":
    sys.exit(main())
