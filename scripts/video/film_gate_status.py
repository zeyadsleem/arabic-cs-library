#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Say, on every chain run, whether the film-level gates have looked at anything.

The chain runs spec-level gates. The film-level set - render, media, audio, voice, cuts,
poster, captions - lives in build.py and runs only when a film is built, which CI never
does. A green chain therefore says nothing about the films, and the dangerous reading is
that it does: silence and a pass are the same output.

So this prints one line either way. With no films in the tree it says the gates did not run
and names them. With films in the tree it runs the voice gate over each one and prints the
real verdicts, because a line that could only ever say "not run" would become wallpaper the
first time someone vendored a film.

Not a failing check for the absence: it is not a defect that CI does not build films. A
mismatch it actually measures is a failure, because that is a fact about a film.
"""
import glob
import json
import os
import sys

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.join(REPO, "scripts", "video"))

import voice  # noqa: E402

FILM_GATES = ("render", "media", "audio", "voice", "cuts", "poster", "captions")
FILM_DIRS = ("static/media", "video/films")


def films():
    found = []
    for d in FILM_DIRS:
        found.extend(glob.glob(os.path.join(REPO, d, "**", "*.mp4"), recursive=True))
    return sorted(found)


def spec_for(film):
    """The spec whose id the film's name carries, or None."""
    stem = os.path.basename(film)[:-4]
    # Recursive: one nested spec exists (postgres-internals/pgsql*.json is the only book at
    # specs/<book>/<file>, the rest are flat), and a one-level glob would report a film whose
    # spec is nested as a film with no spec at all.
    for path in glob.glob(os.path.join(REPO, "video", "specs", "**", "*.json"), recursive=True):
        if os.path.basename(path)[:-5] in stem:
            return json.load(open(path, encoding="utf-8"))
    return None


def main():
    present = films()
    if not present:
        print("film gates: not run in CI (%s run only when a film is built), so a green chain "
              "says nothing about the films" % ", ".join(FILM_GATES), flush=True)
        return 0
    problems = []
    checked = 0
    for film in present:
        spec = spec_for(film)
        if spec is None:
            print("film gates: %s has no spec in the tree, so its voice was not judged"
                  % os.path.basename(film), flush=True)
            continue
        checked += 1
        for p in voice.gate(film, spec):
            problems.append("%s: %s" % (os.path.basename(film), p))
    for p in problems:
        print("  " + p, flush=True)
    print("film gates: %d film(s) present, voice judged %d, %d problem(s)"
          % (len(present), checked, len(problems)), flush=True)
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
