#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Check a book's specs against the clips that exist, and say where they disagree.

A spec's scene duration is an output of the build: the first scene is its clip plus the
film's lead, a middle scene is its clip, and the closing scene is its clip plus the
closing tail. The build retimes the spec on disk when it runs, but that write-back only
reaches the branch if someone commits it - and when it does not, the branch carries a
number that no film ever played, invisible to every gate because the gates read the spec
and the artefact separately.

So this compares the two directly. The film is the truth in every disagreement: a clip is
what a viewer hears, and a spec that disagrees with its audio gets the audio's numbers.

    python3 scripts/video/check_spec_durations.py kinney react-performance
    python3 scripts/video/check_spec_durations.py kinney react-performance --fix

Exit 1 when any scene is off by more than the threshold, so it can gate a build.

This is a builder-side tool, not a chain step: its evidence is the clips, which live where the
films are built. Run it there. Run it anywhere else and it will say it found no clips and exit
non-zero, because a check that compared nothing has not passed - silence is a claim, and this
one may only be silent when it actually looked.

Where it looks: /tmp/clips/<batch>-raw/, one directory per film named kinney__<film>, holding
the raw per-scene wavs the build consumes. For this book that is /tmp/clips/rp-raw; the other
books' batches have the same shape under their own prefix (ha-raw, luke-raw). There is no
/tmp/clips/kinney-raw on any box - a reader who looks for one finds nothing and concludes the
check is broken.

The default searches every /tmp/clips/*-raw directory rather than requiring one named path, so a
new book works without an edit. What it searches is the fact; what it expects is nothing.
"""
import argparse
import glob
import json
import os
import subprocess
import sys

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
CLIPS = "/tmp/clips/%s-raw/kinney__%s"
LEAD = 0.45
CLOSING = 3.00
THRESHOLD = 0.1


def clip_seconds(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                          "-of", "csv=p=0", path], capture_output=True, text=True)
    return float(out.stdout.strip())


def expected(spec, index, clip):
    if index == 0:
        return clip + LEAD
    if index == len(spec["scenes"]) - 1:
        return clip + CLOSING
    return clip


def clip_dir(clips_roots, book, film):
    for root in clips_roots:
        candidate = os.path.join(root, "%s__%s" % (book, film))
        if os.path.isdir(candidate):
            return candidate
    return None


def rows(book, prefix, clips_roots, skipped=None):
    for path in sorted(glob.glob(os.path.join(REPO, "video", "specs", book, prefix + "*.json"))):
        film = os.path.basename(path)[:-5]
        spec = json.load(open(path, encoding="utf-8"))
        clips = clip_dir(clips_roots, book, film)
        if clips is None:
            if skipped is not None:
                skipped.append(film)
            continue
        for index, scene in enumerate(spec["scenes"]):
            wav = os.path.join(clips, scene["id"] + ".wav")
            if not os.path.exists(wav):
                continue
            want = expected(spec, index, clip_seconds(wav))
            yield path, spec, scene, want, want - float(scene["duration"])


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("book")
    ap.add_argument("prefix")
    ap.add_argument("--clips", default=None)
    ap.add_argument("--fix", action="store_true", help="write the measured durations back")
    ap.add_argument("--threshold", type=float, default=THRESHOLD)
    args = ap.parse_args()
    if args.clips:
        clips_roots = [args.clips]
    else:
        clips_roots = sorted(glob.glob("/tmp/clips/*-raw"))

    films, off, scenes = set(), set(), 0
    skipped = []
    worst = (0.0, None, None)
    for path, spec, scene, want, gap in rows(args.book, args.prefix, clips_roots, skipped):
        films.add(path)
        if abs(gap) > args.threshold:
            off.add(path)
            scenes += 1
            print("%-52s %s  declared %7.3f  clip says %7.3f  gap %+6.2f"
                  % (os.path.basename(path)[:-5], scene["id"][-3:],
                     float(scene["duration"]), want, gap))
            if abs(gap) > worst[0]:
                worst = (abs(gap), path, scene["id"][-3:])
        if args.fix:
            text = open(path, encoding="utf-8").read()
            old = '"duration": %s' % json.dumps(scene["duration"])
            new = '"duration": %.3f' % round(want, 3)
            if old in text:
                open(path, "w", encoding="utf-8").write(text.replace(old, new, 1))
                spec["scenes"][spec["scenes"].index(scene)]["duration"] = round(want, 3)

    if not films:
        # Zero films compared is not zero films wrong. Say what was looked for and refuse.
        print("no clips found for %s/%s - searched %s, and compared nothing. "
              "This is not a pass." % (args.book, args.prefix,
                                       ", ".join(clips_roots) if clips_roots else
                                       "no clips directory at all (/tmp/clips/*-raw does not exist)"))
        if skipped:
            print("  %d spec(s) had no clips directory: %s" % (len(skipped), ", ".join(sorted(skipped)[:5])))
        return 2
    print("\n%d films compared, %d with a scene off by more than %.2fs, %d scenes off"
          % (len(films), len(off), args.threshold, scenes))
    if skipped:
        print("%d film(s) skipped, no clips directory: %s%s"
              % (len(skipped), ", ".join(sorted(skipped)[:5]),
                 " and %d more" % (len(skipped) - 5) if len(skipped) > 5 else ""))
    if worst[1]:
        print("worst: %.2fs  %s %s" % (worst[0], os.path.basename(worst[1])[:-5], worst[2]))
    return 1 if scenes else 0


if __name__ == "__main__":
    sys.exit(main())
