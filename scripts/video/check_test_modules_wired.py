#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Fail when a test module in scripts/video is not named in `check:video-tests`.

A new test module defaults to unwired: it sits in the directory, it is committed, it runs
when someone happens to run the whole directory by hand, and the chain never touches it. On
21 Dec four modules arrived on main that way in one day - test_closing_card_present, two
neighbours of test_poster_retake, and the two stamp modules - each wired by the commit that
landed it, so nothing was broken. The pattern is the fault: a test that never runs is the
same defect as a guard that never fires, wearing a test's clothes.

Two properties matter, and both are about what this check would do if it were wrong rather
than about what it checks:

  It enumerates the filesystem. A check that reads the same list it validates proves nothing,
  so the population is `scripts/video/test_*.py` as it is on disk, and the list it compares
  against is the npm script's own command line.

  It fails loudly and counts out loud. It prints how many modules it found, how many the
  command names, and which ones are missing - so a run that finds zero modules is visible as
  a broken check rather than as a clean pass. That fault has happened twice on this project.

It also reports the reverse: a module named in the command with no file behind it, which is
a stale entry rather than a hole.
"""
import glob
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
PACKAGE = os.path.join(ROOT, "package.json")
SCRIPT = "check:video-tests"


def main():
    with open(PACKAGE, encoding="utf-8") as fh:
        command = (json.load(fh).get("scripts") or {}).get(SCRIPT) or ""
    if not command:
        print("test-modules-wired: package.json has no %r script, so there is nothing to "
              "check and every test module is unwired" % SCRIPT)
        return 1
    named = set(re.findall(r"scripts\.video\.(test_[A-Za-z0-9_]+)", command))
    on_disk = {os.path.basename(p)[:-3]
               for p in glob.glob(os.path.join(HERE, "test_*.py"))}
    unwired = sorted(on_disk - named)
    stale = sorted(named - on_disk)
    print("test-modules-wired: %d test module(s) on disk, %d named in %s, %d unwired, "
          "%d named with no file" % (len(on_disk), len(named & on_disk), SCRIPT,
                                     len(unwired), len(stale)))
    for name in unwired:
        print("  UNWIRED %s/scripts/video/%s.py is not named in %r: it is committed and the "
              "chain never runs it" % (os.path.basename(ROOT), name, SCRIPT))
    for name in stale:
        print("  STALE  %r names scripts.video.%s, which does not exist" % (SCRIPT, name))
    if not on_disk:
        print("  BROKEN no test_*.py found in %s at all - the population is empty, so this "
              "check is measuring nothing" % os.path.join(os.path.basename(ROOT),
                                                          "scripts", "video"))
        return 1
    return 1 if (unwired or stale) else 0


if __name__ == "__main__":
    sys.exit(main())
