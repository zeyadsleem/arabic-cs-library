#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every module the video test step names must actually run tests.

On 20 December, scripts/video/test_rtl_licence_uri.py was listed in check:video-tests and
contributed nothing: it was written pytest-style, module-level `def test_*` functions, and
check:video-tests runs `python3 -m unittest`, which discovers TestCase classes and nothing
else. The suite reported "Ran 428 tests ... OK" before and after three tests were added to
that file, so the tests existed, the module was wired, and nothing executed them. A green
suite that tests nothing is worse than a red one, because it answers a question nobody asked.

So: for each module named in check:video-tests, run it alone and read its own count. A module
that discovers zero tests fails the run, and so does a module whose run errors - a step that
cannot judge must say so out loud rather than report clean.

    python3 scripts/video/check_test_modules_run.py
    python3 scripts/video/check_test_modules_run.py --verbose
"""

from __future__ import annotations

import argparse
import json
import os
import re
import subprocess
import sys

PACKAGE = "package.json"
STEP = "check:video-tests"
RAN = re.compile(r"^Ran (\d+) test", re.M)


def modules():
    with open(PACKAGE, encoding="utf-8") as f:
        script = json.load(f)["scripts"][STEP]
    found = []
    for token in script.split():
        if token.startswith("scripts.video.test_") or token.startswith("scripts.video.tests."):
            found.append(token)
    return found


def run(module):
    env = dict(os.environ)
    env["PYTHONPATH"] = os.pathsep.join(filter(None, ["scripts/video", env.get("PYTHONPATH", "")]))
    proc = subprocess.run([sys.executable, "-m", "unittest", module],
                          capture_output=True, text=True, env=env)
    match = RAN.search(proc.stderr + proc.stdout)
    return (int(match.group(1)) if match else None), proc


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--verbose", action="store_true")
    args = ap.parse_args()

    mods = modules()
    if not mods:
        print("test modules: %s names no module - this run judged nothing" % STEP, file=sys.stderr)
        return 1

    empty, broken, total = [], [], 0
    for module in mods:
        count, proc = run(module)
        if count is None:
            broken.append((module, (proc.stderr or proc.stdout).strip().splitlines()[-1:] or ["no output"]))
            continue
        total += count
        if count == 0:
            empty.append(module)
        if args.verbose:
            print("  %-58s %3d test(s)" % (module, count))

    for module, tail in broken:
        print("BROKEN %s: the run gave no count - %s" % (module, tail[0]), file=sys.stderr)
    for module in empty:
        print("EMPTY  %s discovers 0 tests, so it is listed and executes nothing" % module,
              file=sys.stderr)

    print("test modules: %d module(s), %d test(s) discovered across them, %d empty, %d broken"
          % (len(mods), total, len(empty), len(broken)))
    if empty or broken:
        print("A module named in %s that runs nothing is a step that reports clean without "
              "judging. Wrap its tests in a unittest.TestCase, or take it off the list." % STEP,
              file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
