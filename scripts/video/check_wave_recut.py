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


ABSENT = {"", "no container timestamp", "none", "-", "n/a"}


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
    ap.add_argument("--start", default=None,
                    help="when the wave started; the report's wave_start header is preferred "
                         "and a difference is reported")
    ap.add_argument("--films", nargs="*", default=None, help="the films the wave cut")
    ap.add_argument("--report", default=None, help="a wave report to read film paths from")
    ap.add_argument("--path-column", default="film",
                    help="the report column holding the film path (the builders' ledgers use "
                         "film_path)")
    ap.add_argument("--encoded-column", default="encoded_at",
                    help="the report column holding the film's container creation time "
                         "(default: encoded_at)")
    args = ap.parse_args(argv)

    films = list(args.films or [])
    encoded = {}
    row_times = {}
    header = {}
    if args.report:
        with open(args.report, encoding="utf-8") as fh:
            lines = [l.rstrip("\n") for l in fh if not l.startswith("#")]
        if lines and ("wave_start=" in lines[0] or "wave_name=" in lines[0]):
            for token in lines[0].split():
                if "=" in token:
                    k, v = token.split("=", 1)
                    header[k] = v
            lines = lines[1:]
        reader = csv.DictReader(lines, delimiter="\t")
        columns = reader.fieldnames or []
        path_column = args.path_column
        if path_column not in columns:
            for candidate in ("path", "film_path", "film"):
                if candidate in columns:
                    path_column = candidate
                    break
        for rec in reader:
            path = (rec.get(path_column) or "").strip()
            if not path:
                continue
            films.append(path)
            when = (rec.get(args.encoded_column) or "").strip()
            # The builders write this string where the container has no creation_time,
            # which is every film muxed before 21 Dec 2026. It is an absence, not a time.
            if when and when.lower() not in ABSENT:
                encoded[path] = when
            for key in ("muxrecord", "film"):
                token = (rec.get(key) or "").strip()
                if "@" in token:
                    row_times.setdefault(path, {})[key] = token.split("@", 1)[1]
        if "wave_start" not in header and not args.start:
            print("wave-recut: the report carries no wave_start header and none was given, so "
                  "the wave has no start time and nothing can be judged. A start time supplied "
                  "by the person asking the question is a run that can be made to pass; put "
                  "wave_start=... on the report's first line.")
            return 1
    if header.get("wave_start"):
        start = parse_when(header["wave_start"])
        if args.start:
            given = parse_when(args.start)
            if given != start:
                print("wave-recut: the command line says the wave started %s and the report "
                      "says %s; the report is used and the difference is reported"
                      % (given, start))
    elif args.start:
        start = parse_when(args.start)
        print("wave-recut: no wave_start header, so the start time came from the command line "
              "(%s) - reported, not assumed" % start)
    else:
        print("wave-recut: no start time anywhere")
        return 1

    stale, missing, fresh, untimed, mismatched, unverified = [], [], 0, [], [], []
    used = {}
    for film in films:
        stamp = row_times.get(film) or {}
        when = source = None
        # Strongest first: the container's own creation_time, then the runner's record of
        # the mux it made, then the filesystem - and a row that only has the filesystem is
        # labelled a fallback so it cannot read as a run that read the report.
        if film in encoded:
            when, source = parse_when(encoded[film]), "encoded_at"
        for key, label in (("muxrecord", "report muxrecord"), ("film", "report film")):
            if when is None and stamp.get(key):
                when = parse_when("%sT%s" % (start.strftime("%Y-%m-%d"), stamp[key]))
                source = label
                if film not in encoded:
                    source += " (no container timestamp)"
                break
        if when is None and os.path.exists(film):
            when, source = mtime(film), "mtime (fallback, no container timestamp, no mux record)"
        if when is None:
            if not os.path.exists(film):
                missing.append(film)
            else:
                untimed.append((film, "no time in the report and no file to fall back to"))
            continue
        used[source] = used.get(source, 0) + 1
        record = os.path.join(os.path.dirname(os.path.abspath(film)), "work",
                              "mux-cards.sha256")
        rec_when = mtime(record) if os.path.exists(record) else None
        if source.startswith("mtime"):
            # Neither the container nor the runner recorded a time, so nothing here says
            # the film was cut in this wave. The file's own mtime is printed as what the
            # filesystem says, not as evidence, and the row is not a pass.
            unverified.append((film, when))
        elif when < start:
            stale.append((film + " (%s)" % source, when))
        elif rec_when is not None and rec_when < start:
            mismatched.append((film, when, source, rec_when))
        else:
            fresh += 1
        print("  %-58s %-16s %s" % (os.path.basename(film), source,
                                    when.strftime("%Y-%m-%d %H:%M:%S")))
    print("wave-recut: %d film(s) named%s, %d re-cut after %s, %d older than the wave, %d "
          "whose mp4 is newer than its mux record, %d with no usable time, %d missing, "
          "%d with no container timestamp and no mux record. "
          "Times from %s." % (
              len(films),
              (" for wave %r" % header["wave_name"]) if header.get("wave_name") else "",
              fresh, start.strftime("%Y-%m-%d %H:%M:%S"), len(stale),
              len(mismatched), len(untimed), len(missing), len(unverified),
              ", ".join("%s on %d" % (k, v) for k, v in sorted(used.items())) or "nothing"))
    for film, when in stale:
        print("  NOT RECUT %s last written %s, before the wave started"
              % (film, when.strftime("%Y-%m-%d %H:%M:%S")))
    for film, when, source, rec_when in mismatched:
        print("  NOT RECUT %s: its %s is %s but the mux record beside it is %s, so what the "
              "last mux encoded is older than the wave" % (
                  film, source, when.strftime("%Y-%m-%d %H:%M:%S"),
                  rec_when.strftime("%Y-%m-%d %H:%M:%S")))
    for film, when in unverified:
        print("  UNVERIFIED %s: no container timestamp and no mux record, so nothing in the "
              "report says it was cut in this wave; the file's mtime is %s, which is not "
              "evidence that it was" % (film, when.strftime("%Y-%m-%d %H:%M:%S")))
    for film, why in untimed:
        print("  NO TIME   %s: %s" % (film, why))
    for film in missing:
        print("  MISSING   %s was reported and does not exist" % film)
    return 1 if (stale or missing or untimed or mismatched or unverified) else 0


if __name__ == "__main__":
    sys.exit(main())
