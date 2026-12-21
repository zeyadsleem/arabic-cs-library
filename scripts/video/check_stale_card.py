#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Fail a film whose closing scene shows two cards.

The rule: one card is on screen from the closing boundary to the end.

A film cut with replace_closing.py can keep the old closing card for a few
seconds before the new one, and the old card sits in the middle of the closing
scene where a check that reads the last frame and the last cue cannot see it.
That is what happened to crafting-interpreters/the-lox-language on 21 December:
the verifier compared the last frame and the last cue, both of which were the
new card, and the film named two destinations in sequence.

This check has no boundary, no dip and no spec anchor of its own: it asks
closing_card.measure() where the final card starts, which is the same function
replace_closing.py takes its cut from, so a cut and its verification cannot
disagree. What it adds is the question that function's answer raises - is the
plateau before the final card a closing card that was replaced, or the scene
before the closing one?

  python3 scripts/video/check_stale_card.py FILM.mp4 ...
  python3 scripts/video/check_stale_card.py --selftest

Exit status: 0 when every film is one card, 1 when any film has a stale window,
2 when a film could not be judged. A film whose closing card cannot be located
is unjudged, not clean: a film nobody could locate the card in has not been
checked. The VERDICT line is printed here rather than left to the caller's
`echo $?`, because a pipe swallows that and three runs today reported a verdict
nobody saw.
"""
from __future__ import annotations

import argparse
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import closing_card  # noqa: E402

CALIBRATION = [
    # path, (low, high) seconds, what it is
    ("/tmp/lox/lox-ship.mp4", (2.0, 3.5), "crafting-interpreters/the-lox-language v3: a real window"),
    ("/tmp/cmd/cmd-v3.mp4", (2.0, 3.5), "game-programming-patterns/command v3: a real window"),
    ("/tmp/ci1/scanning-v3.mp4", (0.0, 0.0), "crafting-interpreters/scanning v3: clean"),
    ("/tmp/au/ch01-v3.mp4", (0.0, 0.0), "algorithms-unplugged ch01 v3: clean"),
    ("/tmp/build-good/kinney--openclaw--acpx-runtime-plugin.mp4", (0.0, 0.0), "kinney openclaw: clean"),
    ("/tmp/bz/beazley-v3.mp4", (0.0, 0.0), "use-the-index-luke/beazley v3: clean"),
    ("/tmp/gf/gofaq-v4.mp4", (0.0, 0.0), "go-faq v4: a scene before the closing card, clean"),
    ("/tmp/md/model-data-v2.mp4", (0.0, 0.0), "database-foundations model-data v2: clean"),
    ("/tmp/os/ostep-v4.mp4", (0.0, 0.0), "ostep v4: clean"),
]


def report(path):
    """(seconds, note, start). seconds None means the film could not be judged."""
    return closing_card.stale_window(path)


def selftest(exists=os.path.exists, judge=report):
    """Every calibration case has to RUN to count, and a skip is not a pass.

    The first version scored `len(CALIBRATION) - bad`, so a case whose film was not on
    the box counted as a pass. On a box holding none of the nine films it printed
    "9 of 9 cases behaved as expected" and exited 0 having compared nothing, and this is
    the tool a builder's "no stale card" verdict comes from: a green that means nine
    skips is worse than no gate at all.

    So the count is of cases that ran. No case able to run is a failure, whatever the
    reason, because a selftest that compared nothing has not tested anything.
    """
    ran = skipped = bad = 0
    for path, (lo, hi), what in CALIBRATION:
        if not exists(path):
            print("SKIP  %s: %s is not here" % (what, path))
            skipped += 1
            continue
        ran += 1
        seconds, note, start = judge(path)
        if seconds is None:
            print("FAIL  %s: could not judge - %s" % (what, note))
            bad += 1
            continue
        ok = lo <= seconds <= hi
        print("%s  %s: %.2fs - %s [closing card starts %.2fs]"
              % ("pass" if ok else "FAIL", what, seconds, note, start))
        if not ok:
            bad += 1
    print("\n%d of %d case(s) ran, %d skipped, %d failed"
          % (ran, len(CALIBRATION), skipped, bad))
    if ran == 0:
        print("VERDICT: selftest FAILED - no case could run, so nothing was compared")
        return 1
    print("VERDICT: %s" % ("selftest passed" if not bad else "selftest FAILED"))
    return 1 if bad else 0


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("films", nargs="*")
    ap.add_argument("--selftest", action="store_true")
    args = ap.parse_args(argv)
    if args.selftest:
        return selftest()
    if not args.films:
        ap.error("give films or --selftest")
    worst = windows = unjudged = 0
    for path in args.films:
        seconds, note, start = report(path)
        print("%s\t%s\t%s\tclosing card starts %s"
              % (seconds if seconds is not None else "unjudged", path, note,
                 "%.2fs" % start if start is not None else "unknown"))
        if seconds is None:
            worst = max(worst, 2)
            unjudged += 1
        elif seconds > 0:
            worst = max(worst, 1)
            windows += 1
    print("\nVERDICT: %d film(s), %d with a stale card, %d unjudged, %d clean"
          % (len(args.films), windows, unjudged, len(args.films) - windows - unjudged))
    return worst


if __name__ == "__main__":
    sys.exit(main())
