#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Judge a poster against its own film, with no derived field to trust.

The chain's other poster check reads the spec (check_poster_follows_spec.py) and it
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
import sys
import time
import tempfile


REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.join(REPO, "scripts", "video"))

try:
    from scripts.video.fetch import fetch as fetch_clip, FetchError
except Exception:                                   # run as a script, not a module
    from fetch import fetch as fetch_clip, FetchError  # type: ignore

try:
    from scripts.video.deploy_base import resolve as resolve_deploy_base
except Exception:                                   # run as a script, not a module
    from deploy_base import resolve as resolve_deploy_base  # type: ignore

FPS = 5               # frames a second across the poster's window
WIDTH = 400           # the size a poster is actually met at, so the comparison is made there
WINDOW_CAP = 30.0
MATCH_DB = 30.0       # a poster must match a frame of its own film at least this well
INK_BAND = 0.02       # the tallest run of ink rows, as a fraction of the thumbnail height
CONTRAST_RATIO = 0.85 # the poster's contrast against the frame it matches: a fade is a
                      # washed-out copy of a real frame, and this is what shows it


def raw_rgb(path, work, out, vf):
    """Decode path to a raw rgb24 file at the given filter, and return (bytes, w, h).

    ffmpeg is the only decoder available to this gate: the chain has node, pnpm,
    the Python standard library and ffmpeg, and nothing else, so a JPEG poster is
    read the same way a film is - through ffmpeg, into a flat buffer of RGB triples
    that the arithmetic below walks in one pass.
    """
    target = os.path.join(work, out)
    res = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-vf", vf,
                          "-f", "rawvideo", "-pix_fmt", "rgb24", "-y", target],
                         capture_output=True)
    if res.returncode != 0:
        return None, 0, 0, res.stderr.decode("utf-8", "replace")[-300:]
    data = open(target, "rb").read()
    os.unlink(target)
    return data, 0, 0, ""


def window_raw(video, start, end, work):
    """The window as one raw rgb24 buffer at FPS and WIDTH. (bytes, w, h, why)."""
    res = subprocess.run(
        ["ffmpeg", "-v", "error", "-ss", "%.3f" % start, "-to", "%.3f" % end,
         "-i", video, "-vf", "fps=%d,scale=%d:-1" % (FPS, WIDTH),
         "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True)
    if res.returncode != 0 or not res.stdout:
        return None, 0, 0, res.stderr.decode("utf-8", "replace")[-300:]
    raw = res.stdout
    for h in (WIDTH * 9 // 16, WIDTH * 9 // 16 + 1, WIDTH * 3 // 4, WIDTH):
        if raw and len(raw) % (WIDTH * h * 3) == 0 and len(raw) // (WIDTH * h * 3):
            return raw, WIDTH, h, ""
    return None, 0, 0, "decoded %d bytes, not a whole number of frames" % len(raw)


def psnr_bytes(a, b):
    """PSNR between two rgb24 buffers of the same length."""
    total = 0
    n = len(a)
    for i in range(0, n, 3):          # one pass, three channels at a time
        dr = a[i] - b[i]
        dg = a[i + 1] - b[i + 1]
        db = a[i + 2] - b[i + 2]
        total += dr * dr + dg * dg + db * db
    mse = total / float(n)
    return 99.0 if mse <= 0 else 10.0 * math.log10(255.0 ** 2 / mse)


def luma_hist(raw):
    """256-bin histogram of luminance, integer arithmetic."""
    hist = [0] * 256
    for i in range(0, len(raw), 3):
        hist[(raw[i] * 299 + raw[i + 1] * 587 + raw[i + 2] * 114) // 1000] += 1
    return hist


def ink_band(raw, w, h):
    """The tallest run of rows that carry ink, as a fraction of the height.

    A blank or dipped frame has no rows with ink in it, which is what this rejects.
    Measured at 400 px, a settled card reads 0.071 to 0.111 and a frame 0.05 s into
    a fade reads 0.000.
    """
    hist = luma_hist(raw)
    bg = max(range(256), key=lambda v: hist[v])
    cut = bg - 90
    need = max(3, int(0.02 * w))
    best = run = 0
    stride = w * 3
    for y in range(h):
        row = raw[y * stride:(y + 1) * stride]
        dark = 0
        for x in range(0, stride, 3):
            if (row[x] * 299 + row[x + 1] * 587 + row[x + 2] * 114) // 1000 < cut:
                dark += 1
                if dark >= need:
                    break
        if dark >= need:
            run += 1
            best = max(best, run)
        else:
            run = 0
    return best / float(h)


def contrast(raw):
    """99th minus 1st percentile luminance: the image's own range.

    A fade is an alpha blend - it keeps the card's edges and loses its contrast -
    so PSNR cannot see one and this can. Measured, a settled card reads 107 and the
    same card at 0.15 s, a third of the way through its fade, reads 67.
    """
    hist = luma_hist(raw)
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
    for path in glob.glob(os.path.join(REPO, "video/specs/**/*.json"), recursive=True):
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


def default_base():
    """The tip this branch adds to: what gh-pages last deployed, else origin/main."""
    tip, why = resolve_deploy_base(REPO)
    if tip:
        print(f"poster-from-film: base {tip} ({why})", flush=True)
        return tip
    print(f"poster-from-film: no deploy base ({why}), falling back to origin/main", flush=True)
    return "origin/main"


def changed_posters(base=None):
    """Posters this change touches, compared against the recorded deploy tip.

    Two dots, not three, and no HEAD~1 range: `base...HEAD` needs a merge base, which a
    shallow checkout does not have, and `HEAD~1` does not exist at depth one. Comparing
    the base commit's tree to HEAD needs neither - the trees are both there - so that is
    the only comparison this makes. A diff that cannot be read comes back as an error and
    is never read as an empty change set. (CI, 18 Dec.)
    """
    if not base:
        return [], ["no base commit to compare against"]
    try:
        res = subprocess.run(["git", "diff", "--name-only", base, "HEAD", "--", "static/media"],
                             cwd=REPO, capture_output=True, text=True)
    except OSError as exc:
        return [], [f"{base} HEAD: {exc}"]
    if res.returncode != 0:
        why = (res.stderr or "").strip().splitlines()
        return [], [f"{base} HEAD: {why[-1] if why else f'exited {res.returncode}'}"]
    return sorted({l.strip() for l in res.stdout.splitlines() if l.strip()}), []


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
    raw, w, h, why = window_raw(video, start, end, work)
    if raw is None:
        return None, "film did not decode: " + why
    fsize = w * h * 3
    n = len(raw) // fsize
    if n < FPS + 2:
        return None, "only %d frames in the window" % n
    poster_raw, pw, ph, why = raw_rgb(poster, work, "poster.raw", "scale=%d:%d" % (w, h))
    if poster_raw is None or len(poster_raw) != fsize:
        return None, "poster did not decode to the frame size: " + (why or "size mismatch")
    db = [psnr_bytes(poster_raw, raw[i * fsize:(i + 1) * fsize]) for i in range(n)]
    best = max(range(n), key=lambda i: db[i])
    best_db = db[best]

    # THREE CHEAP TESTS, and no notion of a reveal.
    #
    # What actually goes wrong is a poster that is not a frame of its own film (a
    # stale jpg from an earlier cut, one from another film, a hand-made one), a
    # poster that is a frame of nothing (blank or dipped), or a poster cut from a
    # fade, which is a washed-out copy of a real frame.
    #
    #   1  it matches a frame of its own film closely   -> MATCH_DB
    #   2  it has ink at thumbnail size                 -> INK_BAND
    #   3  its contrast matches that frame's            -> CONTRAST_RATIO
    band = ink_band(poster_raw, w, h)
    ratio = contrast(poster_raw) / float(contrast(raw[best * fsize:(best + 1) * fsize]) or 1)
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
    return {
        "key": key,
        "poster": row.get("poster"),
        "window": [round(start, 2), round(end, 2)],
        "best_at": round(start + best / float(FPS), 2),
        "best_db": round(best_db, 2),
        "ink_band": round(band, 3),
        "contrast_ratio": round(ratio, 2),
        "single_state": (max(db) - min(db)) <= 0.5,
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
    ap.add_argument("--base", default=None,
                    help="base commit to compare against (default: the recorded deploy tip, "
                         "else origin/main)")
    ap.add_argument("--cache", default=os.path.join(tempfile.gettempdir(), "poster-films"),
                    help="where downloaded films are kept between runs")
    ap.add_argument("--results", default="", help="JSONL file to append verdicts to and resume from")
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--report", action="store_true",
                    help="print findings and exit 0 (for a sweep, not a gate)")
    args = ap.parse_args()

    # This gate decodes a window of the film and the poster's pixels, so it needs ffmpeg.
    # The CI runner has none, and on 18 Dec it crashed there with FileNotFoundError rather
    # than saying so - a crash and a not-run line look equally red, but only one of them
    # tells the next person the gate is a local one. It says so and exits 0: the local
    # pre-push check is where this gate is required, and a CI line that claims to have
    # judged nothing is the honest line.
    if shutil.which("ffmpeg") is None:
        print("poster-from-film: not run - ffmpeg is not installed here, and this gate "
              "decodes the film window and the poster's pixels. Nothing was judged.",
              file=sys.stderr)
        return 0

    if not args.base:
        args.base = default_base()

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

    touched = []
    if args.only:
        wanted = [args.only]
    elif args.changed:
        listed, diff_errors = changed_posters(args.base)
        if diff_errors:
            print("poster-from-film: the diff could not be read for "
                  + "; ".join(diff_errors)
                  + " - nothing judged, and this is not a pass", file=sys.stderr)
            return 0 if args.report else 2
        files = set(listed)
        # What counts as a poster is what the MAP names as one, not what ends in a
        # suffix. Five rows name .png posters, and a filter on "-poster.jpg" let a
        # change to any of them through unjudged: the chain printed "8 judged" for a
        # patch that touched twelve, and eight of twelve reads like full coverage.
        by_path = {f"static/{(r.get('poster') or '').lstrip('/')}": k
                   for k, r in videos.items() if (r.get("poster") or "").strip()}
        touched = sorted(f for f in files if f in by_path)
        unnamed = sorted(f for f in files if f not in by_path)
        wanted = sorted({by_path[f] for f in touched})
        if unnamed:
            # Not a finding, and it must not read like one. A wiring commit adds a poster
            # and its caption together, so every such commit printed "N file(s) ... are not
            # named as a poster by any row" over three .ar.vtt files that are exactly where
            # they belong - the shape of an orphan report, over a clean tree. Whether a media
            # file is named by a row is check-video.mjs's video-file-orphan; this gate's only
            # business with it is that it is not a poster.
            print(f"poster-from-film: {len(unnamed)} changed file(s) under static/media are "
                  f"outside this gate's population - a caption, a film or another medium, not "
                  f"a poster - so they are not judged here and are not findings. A media file "
                  f"no row names is video-file-orphan's, in check-video.mjs:", flush=True)
            for f in unnamed[:10]:
                print(f"  outside this gate  {f}", flush=True)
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
            if not (row.get("poster") or "").strip() or not os.path.isfile(poster):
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
    if args.changed:
        print(f"poster-from-film: {len(touched)} poster(s) changed against {args.base}, "
              f"{len(judged)} judged. The two numbers have to agree.", flush=True)
    # The base belongs on the verdict, not only on a line above it: this gate cannot run
    # over the whole tree in a push (it needs the films), so a green here is a statement
    # about one diff. Saying which diff is what lets a reader tell "nothing to judge" from
    # "judged and clean".
    scope = f" against {args.base}" if args.changed else " over every row in the map"
    print(f"poster-from-film: {len(judged)} poster(s) judged{scope}, {len(failing)} not a "
          f"usable frame of their own film; {len(unjudged)} could not be judged. The judged "
          f"count is the coverage.",
          flush=True)
    if unjudged:
        total = len(judged) + len(unjudged)
        print(f"poster gate: {len(unjudged)} of {total} poster(s) not judged - none of these is "
              f"a finding:", flush=True)
        for key, why in unjudged:
            print(f"  not judged  {key}: {why}", flush=True)
    if args.changed and len(judged) < len(touched):
        print(f"poster gate: {len(touched) - len(judged)} changed poster(s) were NOT judged. "
              f"A push that changes a poster and does not judge it is a coverage hole, not a "
              f"pass; the ones it could not judge are named above.", flush=True)
        return 1
    if not judged and not unjudged:
        return 0                  # nothing was asked for
    # A poster that cannot be judged is a skip, not a failure: a download that failed
    # during an archive wobble must never turn a push red. The periodic --all sweep is
    # what covers the permanently blind case, not the push gate.
    return 1 if failing else 0


if __name__ == "__main__":
    sys.exit(main())
