# -*- coding: utf-8 -*-
"""Find scene boundaries, fades and suspiciously long scenes in a delivered clip.

Read-only: it decodes the clip's own frames and prints a report. It writes nothing.

    python3 scripts/video/find_merged_scenes.py clip.mp4 [clip.mp4 ...]

Why it exists: a scene list has to come from the clip, and the obvious test (a big
whole-frame change means a new card) misses real boundaries. See
video/finding-merged-scenes.md for the method and the three cases that shaped it.
"""
import subprocess
import sys

import numpy as np

W, H = 192, 108
TITLE_BAND = 0.45   # top 45% of rows: header line, kicker, title
CUT = 0.9           # a candidate boundary: max(whole, title band) reaches this
TITLE_MIN = 1.0     # ...and the title band itself moves at least this much
MERGE = 0.6         # candidates closer than this (seconds) are one candidate
EDGE = 1.0          # ignore candidates this close to either end
FADE_LO, FADE_HI = 0.12, 0.90   # per-frame move that is a ramp, not a cut
FADE_RUN = 0.6      # a ramp this long (seconds) is a fade worth reporting
LONG = 1.6          # a scene this many times the clip's median length gets sampled


def duration(mp4):
    return float(subprocess.run(
        ['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
         '-of', 'csv=p=0', mp4], capture_output=True, text=True, check=True).stdout.strip())


def series(mp4, fps=10):
    """(duration, whole-frame move, title-band move) per frame pair, 192x108 gray."""
    raw = subprocess.run(
        ['ffmpeg', '-v', 'error', '-i', mp4, '-vf',
         'fps=%d,scale=%d:%d,format=gray' % (fps, W, H), '-f', 'rawvideo', '-'],
        capture_output=True, check=True).stdout
    f = np.frombuffer(raw, dtype=np.uint8).reshape(-1, H * W).astype(np.int16)
    d = np.abs(np.diff(f, axis=0))
    return duration(mp4), d.mean(axis=1), d[:, :int(H * W * TITLE_BAND)].mean(axis=1)


def boundaries(mp4, fps=10):
    """Scene boundaries from the clip's own cuts, gated on the title band."""
    dur, whole, band = series(mp4, fps)
    gate = np.maximum(whole, band)
    step = int(round(fps * MERGE))
    clusters = []
    for i in range(len(gate)):
        if gate[i] < CUT:
            continue
        if clusters and i - clusters[-1][-1] <= step:
            clusters[-1].append(i)
        else:
            clusters.append([i])
    bounds = [0.0]
    for c in clusters:
        t = (c[0] + 1) / float(fps)
        if not (EDGE < t < dur - EDGE):
            continue
        if max(band[i] for i in c) < TITLE_MIN:
            continue        # the title held still: this is a reveal, not a new card
        bounds.append(round(t, 2))
    bounds.append(round(dur, 3))
    return bounds


def fades(mp4, bounds, fps=5):
    """Sustained low-amplitude runs: a cut is a spike, a crossfade is a ramp."""
    dur, whole, band = series(mp4, fps)
    gate = np.maximum(whole, band)
    runs, i = [], 0
    while i < len(gate):
        if not (FADE_LO <= gate[i] < FADE_HI):
            i += 1
            continue
        j = i
        while j < len(gate) and FADE_LO <= gate[j] < FADE_HI:
            j += 1
        if (j - i) / float(fps) >= FADE_RUN:
            runs.append({'start': round(i / float(fps), 2), 'end': round(j / float(fps), 2),
                         'total': round(float(gate[i:j].sum()), 2),
                         'peak': round(float(gate[i:j].max()), 2),
                         'at_boundary': any(i / float(fps) - 0.3 <= b <= j / float(fps) + 0.3
                                            for b in bounds)})
        i = j
    return runs


def long_scenes(bounds):
    segs = [round(bounds[i + 1] - bounds[i], 3) for i in range(len(bounds) - 1)]
    med = float(np.median(segs))
    return segs, [(n + 1, s, round(s / med, 2))
                  for n, s in enumerate(segs) if s >= LONG * med]


def report(mp4):
    bounds = boundaries(mp4)
    segs, longs = long_scenes(bounds)
    print('== %s' % mp4)
    print('   duration %.2f s, %d scenes, segments %s'
          % (bounds[-1], len(segs), [round(s, 2) for s in segs]))
    for s, e, tot, mx, at in [(r['start'], r['end'], r['total'], r['peak'], r['at_boundary'])
                              for r in fades(mp4, bounds)]:
        print('   fade %6.2f-%6.2f s total=%.2f peak=%.2f  %s'
              % (s, e, tot, mx, 'AT A BOUNDARY' if at else 'INSIDE A SCENE, sample it'))
    for n, s, ratio in longs:
        print('   long scene p%02d %.2f s (%.2fx the median): sample 1/4, 1/2, 3/4 in'
              % (n, s, ratio))
    return bounds


if __name__ == '__main__':
    for path in sys.argv[1:]:
        report(path)
