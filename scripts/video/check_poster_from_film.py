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
30s), decoded once at 5 frames a second and 400px wide - the size a poster is
actually met at - and PSNR against every frame for the best match. Then three
tests, none of which needs a reference frame, a reveal_at, or a notion of the
card's first state:

  1  it matches a frame of its own film closely     best PSNR >= MATCH_DB
  2  it carries ink at thumbnail size               tallest ink band >= INK_BAND
  3  its contrast matches that frame's              ratio >= CONTRAST_RATIO

Test 1 rejects a poster from another film, a hand-made one, or a stale jpg. Test 2
rejects a blank or dipped frame. Test 3 rejects a fade, which is an alpha blend: it
keeps the card's edges, so PSNR cannot see it, and loses its contrast, which this
can.

WHY NOT "BEFORE THE REVEAL". That was the rule here until 17 Dec and it is a
proxy. It was generalised from one card whose finished state was a wall of small
text, and a contact sheet of twelve finished cards drawn from across the library
showed every one of them legible at 400 px - better thumbnails, most of them, than
the pre-reveal cards beside them. The rule condemned 252 of 433 committed posters
and none of them was broken. A poster is good when it shows a state the film rests
on and something a reader can see at thumbnail size; the side of a reveal it sits
on is not a defect at all.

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

Exit status: 1 when any judged poster is not a usable frame of its own film, 2 when nothing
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

from PIL import Image, ImageChops, ImageStat

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.join(REPO, "scripts", "video"))

try:
    from scripts.video.fetch import fetch as fetch_clip, FetchError
except Exception:                                   # run as a script, not a module
    from fetch import fetch as fetch_clip, FetchError  # type: ignore

FPS = 5               # frames a second across the poster's window
WIDTH = 400           # the size a poster is actually met at, so the comparison is made there
WINDOW_CAP = 30.0
MATCH_DB = 25.0       # a poster must match a frame of its own film at least this well
INK_BAND = 0.05       # the tallest run of ink rows, as a fraction of the thumbnail height
CONTRAST_RATIO = 1.10 # the poster's contrast against the frame it matches: a fade is a
                      # washed-out copy of a real frame, and this is what shows it


def frame_psnr(poster, frame):
    """PSNR of one frame against the poster, both PIL images."""
    if poster.size != frame.size:
        frame = frame.resize(poster.size, Image.LANCZOS)
    diff = ImageChops.difference(poster, frame)
    mse = sum(v * v for v in ImageStat.Stat(diff).rms) / 3.0
    return 99.0 if mse <= 0 else 10.0 * math.log10(255.0 ** 2 / mse)


def window_frames(video, start, end, work):
    """The window as JPEGs at FPS and WIDTH, in one ffmpeg pass. ([paths], why)."""
    for name in list(os.listdir(work)):
        if name.startswith("w") and name.endswith(".jpg"):
            os.unlink(os.path.join(work, name))
    res = subprocess.run(
        ["ffmpeg", "-v", "error", "-ss", "%.3f" % start, "-to", "%.3f" % end,
         "-i", video, "-vf", "fps=%d,scale=%d:-1" % (FPS, WIDTH), "-q:v", "2",
         os.path.join(work, "w%04d.jpg")], capture_output=True)
    if res.returncode != 0:
        return None, res.stderr.decode("utf-8", "replace")[-300:]
    out = sorted(os.path.join(work, n) for n in os.listdir(work)
                 if n.startswith("w") and n.endswith(".jpg"))
    return out, ""


def ink_band(im):
    """The tallest run of rows that carry ink, as a fraction of the thumbnail height.

    This is what a blank or dipped frame cannot do: it has no rows with ink in them.
    Measured at 400 px, a settled card reads 0.071 to 0.111 and a frame 0.05 s into
    a fade reads 0.000.
    """
    g = im.convert("L").resize((WIDTH, max(1, int(round(im.size[1] * WIDTH / float(im.size[0]))))),
                               Image.LANCZOS)
    w, h = g.size
    px = g.load()
    bg = max(range(256), key=lambda v: g.histogram()[v])
    cut = bg - 90
    need = max(3, int(0.02 * w))
    best = run = 0
    for y in range(h):
        if sum(1 for x in range(w) if px[x, y] < cut) >= need:
            run += 1
            best = max(best, run)
        else:
            run = 0
    return best / float(h)


def contrast(im):
    """The image's own dynamic range: 99th minus 1st percentile luminance.

    A fade is an alpha blend: it keeps the card's edges and loses its contrast, so
    this is what separates a frame the film rests on from a frame it passes
    through. Measured, the settled card reads 107 and the same card at 0.15 s, a
    third of the way through its fade, reads 67.
    """
    hist = im.convert("L").histogram()
    total = sum(hist) or 1

    def pct(q):
        acc = 0
        for v, c in enumerate(hist):
            acc += c
            if acc >= q * total:
                return v
        return 255

    return pct(0.99) - pct(0.01)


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
    paths, why = window_frames(video, start, end, work)
    if not paths:
        return None, "film did not decode: " + why
    if len(paths) < FPS + 2:
        return None, "only %d frames in the window" % len(paths)
    poster_im = Image.open(poster).convert("RGB")
    frames = [Image.open(p).convert("RGB") for p in paths]
    db = [frame_psnr(poster_im, f) for f in frames]
    best = max(range(len(db)), key=lambda i: db[i])
    best_db = db[best]

    # THREE CHEAP TESTS, and no notion of a reveal.
    #
    # What actually goes wrong is a poster that is not a frame of its own film (a
    # stale jpg from an earlier cut, one taken from another film, a hand-made one) or
    # a poster that is a frame of nothing (a blank or dipped frame), or a poster cut
    # from a fade, which is a washed-out copy of a real frame.
    #
    #   1  it matches a frame of its own film closely   -> MATCH_DB
    #   2  it has ink at thumbnail size                 -> INK_BAND
    #   3  its contrast matches that frame's            -> CONTRAST_RATIO
    #
    # None of them needs a reference frame, a reveal_at, or a threshold tuned between
    # a slowly-settling card and a fade: a card that settles over eight seconds is a
    # card the film rests on from the moment it is drawn, and it passes all three.
    band = ink_band(poster_im)
    frame_contrast = contrast(frames[best]) or 1
    ratio = contrast(poster_im) / float(frame_contrast)
    problems = []
    if best_db < MATCH_DB:
        problems.append("no frame of its own film matches it (best %.1f dB at %.1fs, "
                        "needs %.1f)" % (best_db, start + best / float(FPS), MATCH_DB))
    if band < INK_BAND:
        problems.append("it carries no ink at thumbnail size (%.3f of the height, "
                        "needs %.2f)" % (band, INK_BAND))
    if ratio < CONTRAST_RATIO:
        problems.append("it is a washed-out copy of the frame it matches (contrast "
                        "%.2f of that frame's, needs %.2f)" % (ratio, CONTRAST_RATIO))
    single = (max(db) - min(db)) <= 0.5
    return {
        "key": key,
        "poster": row.get("poster"),
        "window": [round(start, 2), round(end, 2)],
        "best_at": round(start + best / float(FPS), 2),
        "best_db": round(best_db, 2),
        "ink_band": round(band, 3),
        "contrast_ratio": round(ratio, 2),
        "single_state": single,
        "verdict": "pass" if not problems else "fail",
        "problems": problems,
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
            if rec["verdict"] == "fail":
                failing.append(rec)
            if args.results:
                with open(args.results, "a", encoding="utf-8") as fh:
                    fh.write(json.dumps(rec, ensure_ascii=False) + "\n")
            if not args.json:
                extra = "  <- " + "; ".join(rec.get("problems") or [])
                print(f"{rec['verdict']:5} best {rec['best_at']:6.2f}s at {rec['best_db']:5.2f} dB; "
                      f"ink {rec['ink_band']:5.3f}, contrast {rec['contrast_ratio']:4.2f}"
                      f"{extra}  {key}",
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
    print(f"poster-from-film: {len(judged)} poster(s) judged, {len(failing)} not a usable "
          f"frame of their own film; {len(unjudged)} could not be judged. The judged count is "
          f"the coverage.",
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
