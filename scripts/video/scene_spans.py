# -*- coding: utf-8 -*-
"""Where a delivered film's scenes actually start, and the refusal when the count
disagrees with the spec.

A spec's scene durations are a plan. The film is the record. Everything that has
to line up with what plays - a caption track, a corrected duration, a retime -
needs the film's own boundaries, and the film will not give them up cheaply:
the cards cross-fade through the paper colour, so there is no dark frame to
find and the transitions are invisible to a scene-cut detector.

What does move is the picture, and the title band moves most: a new card changes
its title, a reveal inside a card does not. So the measurement is the mean luma
difference between consecutive frames, whole frame and title band, both computed
by ffmpeg's own filters and read back as numbers - no third-party package, which
is the chain's rule and not a preference.

The refusal is the point. A detector that returns the number of scenes the spec
expects is not measuring, it is agreeing, and a caption track built on an agreed
count puts the text over the wrong cards. So a film whose measured scene count
differs from its spec's is not silently mapped onto the spec: it is named, and
the caller is told to stop.

The count says where to look; the cards say what is missing. A plateau count of 5
against a spec of 7 is either a scene that was never rendered or two cards that
merged, and this number cannot tell them apart. Anyone who reads the count as a
diagnosis will pull a film that merged two cards and keep one that lost its
summary - so the count opens the question and the cards answer it.

What this cannot do, said out loud because it is the case that will bite: when
the counts agree and the spans are wrong, this reports the spans it measured and
cannot tell that the spec disagrees. `count_problems` is silent there by design,
and the durations that come out are the film's, not the spec's.
"""

from __future__ import annotations

import os
import re
import subprocess
import sys

CUT = 0.9          # a candidate boundary: whole frame or title band reaches this
TITLE_MIN = 1.0    # ...and the title band itself moves at least this much
MERGE = 0.4        # seconds; consecutive candidates inside this are one boundary
EDGE = 0.25        # seconds; a boundary this close to either end is the ends


def _yavg_series(path, fps, crop=None):
    """Mean luma difference between consecutive frames, from ffmpeg's filters."""
    chain = ["fps=%d" % fps, "scale=192:108"]
    if crop:
        chain.append(crop)
    chain += ["tblend=all_mode=difference", "signalstats",
              "metadata=print:key=lavfi.signalstats.YAVG"]
    proc = subprocess.run(["ffmpeg", "-v", "info", "-i", path, "-vf", ",".join(chain),
                           "-f", "null", "-"], capture_output=True, text=True)
    return [float(m) for m in re.findall(r"lavfi\.signalstats\.YAVG=([0-9.]+)", proc.stderr)]


def duration(path):
    proc = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                           "-of", "default=nw=1:nk=1", path], capture_output=True, text=True)
    try:
        return float(proc.stdout.strip())
    except ValueError:
        raise SystemExit("could not read the duration of %s" % path)


def boundaries(path, fps=10):
    """Scene start times, first 0.0 and last the film's own duration."""
    dur = duration(path)
    whole = _yavg_series(path, fps)
    band = _yavg_series(path, fps, crop="crop=192:48:0:0")
    n = min(len(whole), len(band))
    gate = [max(whole[i], band[i]) for i in range(n)]
    step = max(1, int(round(fps * MERGE)))
    clusters = []
    for i, value in enumerate(gate):
        if value < CUT:
            continue
        if clusters and i - clusters[-1][-1] <= step:
            clusters[-1].append(i)
        else:
            clusters.append([i])
    out = [0.0]
    for c in clusters:
        t = (c[0] + 1) / float(fps)
        if not (EDGE < t < dur - EDGE):
            continue
        if max(band[i] for i in c) < TITLE_MIN:
            continue        # the title held still: a reveal inside a card, not a new one
        out.append(round(t, 2))
    out.append(round(dur, 3))
    return out


def spans(path):
    """[(start, end)] per measured scene."""
    b = boundaries(path)
    return [(b[i], b[i + 1]) for i in range(len(b) - 1)]


def count_problems(measured, spec):
    """The refusal: the film's scene count against the spec's, and nothing else."""
    want = len((spec.get("scenes") or []))
    got = len(measured)
    if want == got:
        return []
    return ["the film has %d scene(s) and the spec declares %d. The text cannot be "
            "mapped onto a count that disagrees, so nothing is produced. Rebuild the "
            "film from the spec, or correct the spec from the film - but decide which, "
            "because a track built by guessing would put the words over the wrong cards."
            % (got, want)]


def main(argv=None):
    import argparse
    ap = argparse.ArgumentParser(description="Measured scene spans for a film.")
    ap.add_argument("film")
    ap.add_argument("--spec", help="a spec JSON to compare the count against")
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args(argv)
    b = boundaries(args.film)
    rows = [{"start": b[i], "end": b[i + 1], "duration": round(b[i + 1] - b[i], 3)}
            for i in range(len(b) - 1)]
    problems = []
    if args.spec:
        import json
        with open(args.spec, encoding="utf-8") as fh:
            problems = count_problems(rows, json.load(fh))
    if args.json:
        import json
        print(json.dumps({"film": args.film, "spans": rows, "problems": problems},
                         ensure_ascii=False, indent=1))
    else:
        print("%s: %d scene(s)" % (args.film, len(rows)))
        for r in rows:
            print("   %7.2f - %7.2f  (%.2fs)" % (r["start"], r["end"], r["duration"]))
        for p in problems:
            print("PROBLEM: " + p)
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
