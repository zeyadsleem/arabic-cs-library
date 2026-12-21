#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Fail a wave report whose films were not actually re-cut.

On 21 Dec 2026 a wave that existed to change a card gated the films instead of re-cutting them:
the queue skipped any film that already had an mp4, and the old film's card was correct under the
old rules, so the wave passed films it was supposed to replace. "23 of 23 re-cut" was a sentence
in a report with nothing behind it.

A report cannot prove its own claim. This reads the films and asks the artefact: for every film the
wave says it cut, the delivered mp4's mtime must be later than the wave's start, and so must the
mux record beside it (`work/mux-cards.sha256`, which is what the last mux actually encoded). A
film older than the wave start was not cut by it, whatever the report says.

    python3 scripts/video/check_wave_recut.py --start '2026-12-21T16:00:00' --films a.mp4 b.mp4
    python3 scripts/video/check_wave_recut.py --start ... --report wave.tsv --path-column film

A film that does not exist fails as loudly as an old one: a wave that reports a film it did not
produce is the same defect one step further along.
"""
import argparse
import csv
import datetime
import os
import sys


def parse_when(text):
    for fmt in ("%Y-%m-%dT%H:%M:%S", "%Y-%m-%d %H:%M:%S", "%Y-%m-%dT%H:%M", "%Y-%m-%d"):
        try:
            return datetime.datetime.strptime(text, fmt)
        except ValueError:
            continue
    raise SystemExit("cannot read %r as a time; use 2026-12-21T16:00:00" % text)


def mtime(path):
    return datetime.datetime.fromtimestamp(os.path.getmtime(path))


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--start", required=True, help="when the wave started, local time")
    ap.add_argument("--films", nargs="*", default=None, help="the films the wave cut")
    ap.add_argument("--report", default=None, help="a wave report to read film paths from")
    ap.add_argument("--path-column", default="film",
                    help="the report column holding the film path (default: film)")
    args = ap.parse_args(argv)

    start = parse_when(args.start)
    films = list(args.films or [])
    if args.report:
        with open(args.report, encoding="utf-8") as fh:
            lines = [l for l in fh if not l.startswith("#")]
        for rec in csv.DictReader(lines, delimiter="\t"):
            if rec.get(args.path_column):
                films.append(rec[args.path_column].strip())
    if not films:
        print("wave-recut: no films named, so nothing was checked and this is not a pass")
        return 1

    stale, missing, fresh, unstamped = [], [], 0, []
    for film in films:
        if not os.path.exists(film):
            missing.append(film)
            continue
        when = mtime(film)
        record = os.path.join(os.path.dirname(os.path.abspath(film)), "work",
                              "mux-cards.sha256")
        rec_when = mtime(record) if os.path.exists(record) else None
        if when < start:
            stale.append((film, when))
        elif rec_when is None:
            unstamped.append(film)
        elif rec_when < start:
            stale.append((film + " (mp4 is new, its mux record is not)", rec_when))
        else:
            fresh += 1
    print("wave-recut: %d film(s) named, %d re-cut after %s, %d older than the wave, %d with "
          "no mux record, %d missing" % (
              len(films), fresh, start.strftime("%Y-%m-%d %H:%M:%S"), len(stale),
              len(unstamped), len(missing)))
    for film, when in stale:
        print("  NOT RECUT %s last written %s, before the wave started"
              % (film, when.strftime("%Y-%m-%d %H:%M:%S")))
    for film in unstamped:
        print("  NO RECORD %s has no work/mux-cards.sha256, so what the last mux encoded "
              "cannot be shown" % film)
    for film in missing:
        print("  MISSING   %s was reported and does not exist" % film)
    return 1 if (stale or missing or unstamped) else 0


if __name__ == "__main__":
    sys.exit(main())
