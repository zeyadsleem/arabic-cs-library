# -*- coding: utf-8 -*-
"""Fail a caption cue that sits entirely over silence - scheduled, not on the push path.

mit-6100l lecture-03--notes shipped a closing cue at 156.63 to 157.905 over digital silence:
the builder decoded the audio to 16 kHz, read RMS in 0.1s windows, and every sample from
155.00 was exactly zero. The cue was not late by accident - the caption stage laid each
scene's sentences out across the scene's length, which is the clip plus the scene's hold, so
a short closing line inside a long hold lands at the far end of the hold.

The clamp could not see it: the clamp moves a cue's END, and that cue's start was already
past the speech. What sees it is the general form - a cue whose interval touches no speech
at all. That needs no knowledge of which scene is which, no scene durations and no clamp
arithmetic; it is a cue and the audio.

Run from the repo root:
    python3 -m scripts.video.check_cue_silence --film film.mp4 --vtt film.vtt
    python3 -m scripts.video.check_cue_silence --book mit-6100l     # served films
    python3 -m scripts.video.check_cue_silence --changed=HEAD^      # what a push touched
    python3 -m scripts.video.check_cue_silence --served --book ostep # the served sweep

Exit status: 1 when a cue sits entirely over silence, 0 otherwise.

--changed is the work-in-front-of-you form, and --served is the sweep. Neither belongs
on a push: the unqualified run walks the 92 pending-media captions, and the sweep walks
the 699 served ones, and every film not already held is fetched from the archive before
it can be judged. Measured on 21 Dec: about 7s of decode per film, and 8-38s to fetch
one. That is 13-60 minutes for hello-algo's 95 captions in a single push, which is how
the first book to publish would fail its own deploy on a check added for its benefit.
So a push measures the code widths it touched and nothing else; this runs on a schedule
over the served library, where a reader's captions are the ones worth checking.
"""
from __future__ import annotations

import argparse
import glob
import json
import os
import re
import subprocess
import sys

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.join(REPO, "scripts"))

# A cue that touches less speech than this is over silence for practical purposes: the
# boundary lands on a word, and a word is longer than 50ms.
TOUCH = 0.05

# How far either way a last cue may end from the voice. Positive is a cue drawn over
# silence; negative is speech with no caption under it, which is the closing narration on
# twelve films in the 92-VTT sample. Both are the same fault seen from two sides.
# How far past the voice a last cue may end. Measured, not guessed: three correct films
# (go-tour/basics, missing-semester/qa, ostep/vm-api) read 1.37 to 1.72s after the voice
# stops, and mit-6100l lecture-03--notes read 3.155s. A 1.0s threshold flagged all three
# correct films, and a gate that fails correct work is switched off within a week; 2.5s
# sits in the gap between the populations.
OVERRUN = 2.5


def speech_intervals(path, noise="-40dB", minimum=0.10):
    """[(start, end)] of the audio that is not silence."""
    res = subprocess.run(["ffmpeg", "-v", "info", "-i", path,
                          "-af", "silencedetect=noise=%s:d=%s" % (noise, minimum),
                          "-f", "null", "-"], capture_output=True, text=True)
    starts = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", res.stderr)]
    ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", res.stderr)]
    dur = re.search(r"Duration: (\d+):(\d+):([\d.]+)", res.stderr)
    total = (int(dur.group(1)) * 3600 + int(dur.group(2)) * 60 + float(dur.group(3))) if dur else None
    silent, i = [], 0
    for s in starts:
        e = ends[i] if i < len(ends) else total
        if e is not None:
            silent.append((s, e))
        i += 1
    out, cursor = [], 0.0
    for s, e in silent:
        if s > cursor:
            out.append((cursor, s))
        cursor = max(cursor, e)
    if total is not None and cursor < total:
        out.append((cursor, total))
    # A sliver is not speech. When the last silence does not reach the file's final sample
    # the construction above appends (cursor, total) - on ocaml ch21 a 91.6267 to 91.63
    # interval of three thousandths - and judge() then took that sliver as the voice end, so
    # the whole trailing silence was counted as speech and the gate reported the last cue at
    # -3.012s when the truth was +0.146s. The same construction at the head of the file would
    # produce the mirror bug, so both ends are filtered.
    SLIVER = 0.25
    while out and out[0][1] - out[0][0] < SLIVER:
        out.pop(0)
    while out and out[-1][1] - out[-1][0] < SLIVER:
        out.pop()
    return out


def stamp(text):
    parts = text.split(":")
    nums = [float(p) for p in parts]
    return nums[0] * 3600 + nums[1] * 60 + nums[2] if len(nums) == 3 else nums[0] * 60 + nums[1]


def cues(path):
    body = open(path, encoding="utf-8", errors="replace").read()
    out = []
    for line in re.findall(r"([\d:.]+)\s*-->\s*([\d:.]+)([^\n]*)", body):
        out.append((stamp(line[0]), stamp(line[1])))
    return out


def judge(film, vtt):
    """(cues that touch no speech, seconds the last cue runs past the voice).

    Two tests, because they answer different questions and one proxy answered neither.
    "Film duration minus last cue end" measures the closing card's hold - fifteen aosabook
    films read a uniform 2.78 to 2.99 s on it, which is a card still on screen with nothing
    spoken under it, and is correct. The number that discriminates is the last cue's end
    minus where the voice stops: 0.18 to 0.28 s on those films, and 3.155 s on
    mit-6100l lecture-03--notes, whose last cue sits over audio that is digital zero.
    """
    spoken = speech_intervals(film)
    bad = []
    for index, (start, end) in enumerate(cues(vtt), 1):
        touch = 0.0
        for s, e in spoken:
            touch += max(0.0, min(end, e) - max(start, s))
        if touch < TOUCH:
            bad.append((index, start, end, touch))
    all_cues = cues(vtt)
    voice_end = max((e for _s, e in spoken), default=0.0)
    overrun = (all_cues[-1][1] - voice_end) if all_cues else 0.0
    return bad, len(all_cues), overrun


def pair_for_vtt(path):
    """(film source, vtt path) for a caption file, from the map row that names its page.

    A caption's file name carries the book and the slug, and the row is keyed by the
    page's url path, so the two meet in the middle: `<book>--<slug>.ar*.vtt` is
    /book/<book>/<slug>/ with `--index` folded back into the slug it came from.
    """
    videos = json.load(open(os.path.join(REPO, "src/lib/video-map.json"), encoding="utf-8"))["videos"]
    book = os.path.basename(os.path.dirname(path))
    stem = os.path.basename(path).split(".ar")[0]
    slug = stem[len(book) + 2:] if stem.startswith(book + "--") else stem
    if slug.endswith("--index"):
        slug = slug[:-len("--index")] + "/index"
    row = videos.get("/book/%s/%s/" % (book, slug)) or {}
    if not row.get("src"):
        return None
    return (row["src"], path)


def changed_pairs(ref):
    """The captions this push touched, as pairs, and the ones it touched that we skip.

    Only the two caption directories are read: a vtt under video/pending-media is a film
    waiting to be published, and one under static/media is served. A deleted caption is
    skipped rather than judged - there is nothing to read - and a caption with no row is
    named, because a caption nothing points at is a defect a later gate would miss.
    """
    res = subprocess.run(["git", "diff", "--name-only", ref], cwd=REPO,
                         capture_output=True, text=True)
    if res.returncode != 0:
        raise SystemExit("git diff against %r failed: %s" % (ref, res.stderr.strip()[-400:]))
    pairs, skipped = [], []
    for line in res.stdout.splitlines():
        path = line.strip()
        if not path.endswith(".vtt"):
            continue
        if not (path.startswith("video/pending-media/") or path.startswith("static/media/")):
            continue
        if not os.path.exists(os.path.join(REPO, path)):
            continue
        pair = pair_for_vtt(path)
        if pair is None:
            skipped.append(path)
            continue
        pairs.append(pair)
    for path in skipped:
        print("SKIP    %s has no map row with a film, so nothing could be judged" % path)
    return pairs


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--film")
    ap.add_argument("--vtt")
    ap.add_argument("--book")
    ap.add_argument("--changed", metavar="REF",
                    help="judge only the captions that differ from this git ref")
    ap.add_argument("--served", action="store_true",
                    help="judge the captions the site serves, under static/media")
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args(argv)

    pairs = []
    if args.film and args.vtt:
        pairs.append((args.film, args.vtt))
    elif args.changed:
        pairs = changed_pairs(args.changed)
        if not pairs:
            print("cue-silence: no caption changed against %s; nothing to measure" % args.changed)
            return 0
    elif args.served:
        for path in sorted(glob.glob(os.path.join(REPO, "static/media/*/*.ar*.vtt"))):
            book = os.path.basename(os.path.dirname(path))
            if args.book and book != args.book:
                continue
            pair = pair_for_vtt(path)
            if pair is None:
                print("SKIP    %s has no map row with a film, so nothing could be judged"
                      % os.path.relpath(path, REPO))
                continue
            pairs.append(pair)
    else:
        videos = json.load(open(os.path.join(REPO, "src/lib/video-map.json"), encoding="utf-8"))["videos"]
        for path in sorted(glob.glob(os.path.join(REPO, "video/pending-media/*/*.ar*.vtt"))):
            book = os.path.basename(os.path.dirname(path))
            if args.book and book != args.book:
                continue
            pair = pair_for_vtt(path)
            if pair is None:
                continue
            pairs.append(pair)

    bad_all, checked = [], 0
    for film, vtt in pairs:
        local = film
        if film.startswith("http"):
            from video.check_spec_against_film import served_film
            local = served_film(film)
        bad, total, overrun = judge(local, vtt)
        if overrun < -OVERRUN:
            bad_all.append({"film": os.path.basename(film), "cue": total,
                            "start": 0.0, "end": round(overrun, 3), "speech_s": 0.0,
                            "why": "the voice runs %.2fs past the last cue - closing "
                                   "narration with no captions" % -overrun})
        if overrun > OVERRUN:
            bad_all.append({"film": os.path.basename(film), "cue": total,
                            "start": 0.0, "end": round(overrun, 3), "speech_s": 0.0,
                            "why": "the last cue ends %.2fs after the voice stops" % overrun})
        checked += 1
        for index, start, end, touch in bad:
            bad_all.append({"film": os.path.basename(film), "cue": index,
                            "start": round(start, 3), "end": round(end, 3),
                            "speech_s": round(touch, 3)})
    if args.json:
        print(json.dumps({"checked": checked, "cues_over_silence": bad_all}, ensure_ascii=False, indent=1))
    for b in bad_all:
        if b.get("why"):
            print("LATE    %s  %s" % (b["film"], b["why"]))
        else:
            print("SILENT  %s  cue %d at %.3f-%.3f touches %.3fs of speech - the cue is drawn "
                  "entirely over silence" % (b["film"], b["cue"], b["start"], b["end"], b["speech_s"]))
    print("cue-silence: %d film(s) checked, %d cue(s) over silence" % (checked, len(bad_all)))
    return 1 if bad_all else 0


if __name__ == "__main__":
    sys.exit(main())
