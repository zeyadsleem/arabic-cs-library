"""Measure the closing card's headline glyph band on a delivered or rendered frame.

The band is the height in pixels of the ink of the big title line: the tallest run
of rows in the upper part of the frame that carry dark pixels. It is the number
main's pass measured by hand on 15 Dec, and this module reproduces those numbers
rather than inventing a second way of measuring: on the served pgexercises closing
frames it returns 101 (joins), 95 (aggregates), 94 (updates), 101 (recursive's
card before -v4) and 94 (date), which are the values in
video/pgexercises-title-px-measured.tsv.

The band differs by string - a line with a descender or a taller letter measures
more - so the band is not a constant and a spec's `title_px` is. Two frames are
comparable only when they carry the same string, which is why the gate that uses
this compares a spec's own re-render against the film that spec describes.

Calibration, 15 Dec, against main's pass: rendering each pgexercises closing card
from its spec at a given title_px reproduces the pass's numbers on seven of eight
measurements -

    recursive  80 -> 84   96 -> 101      joins       96 -> 101
    date       88 -> 86   96 -> 94       aggregates  96 -> 94

where the pass recorded 101, 95, 94, 101, 94 for the served frames and 86, 84, 86
for the specs at 88, 80, 88. The one disagreement is aggregates, 94 here against
95 there, and it is the frame edge of one glyph: the pass measured the delivered
film and this measured a fresh render of the same string. So a comparison between
a spec and its film allows 2 px, which is wide enough for that edge and far too
narrow for the faults this exists to catch - 88 against 94, and 80 against 101.

Usage:
    python3 scripts/video/headline_band.py frame.png [frame.mp4 ...]

Needs only ffmpeg: no PIL, no numpy, the same dependency the rest of the pipeline
has.
"""

from __future__ import annotations

import subprocess
import sys

import theme

WIDTH, HEIGHT = theme.STAGE_W, theme.STAGE_H   # the theme declares the stage
DARK = 100          # a pixel this dark or darker is ink
MIN_RUN = 3         # rows carrying more than this many ink pixels are ink rows
UPPER = 0.65        # the headline sits in the upper part; below that are byline and note
LEFT = 0.30         # the card's text is right-aligned, so the left third is empty


def frame_gray(path, seek=None):
    """One frame as raw 8-bit gray bytes, 1920x1080.

    `seek` is seconds from the end and is passed to ffmpeg as a negative -sseof,
    which is the only form it accepts: -sseof 2 aborts with "must be negative".
    """
    cmd = ["ffmpeg", "-v", "error"]
    if seek is not None:
        cmd += ["-sseof", str(-abs(seek))]
    cmd += ["-i", path]
    if seek is not None:
        cmd += ["-frames:v", "1"]
    cmd += ["-vf", f"scale={WIDTH}:{HEIGHT}", "-f", "rawvideo", "-pix_fmt", "gray", "-"]
    out = subprocess.run(cmd, capture_output=True, check=True).stdout
    if len(out) < WIDTH * HEIGHT:
        raise SystemExit(f"{path}: ffmpeg returned {len(out)} bytes, wanted {WIDTH*HEIGHT}")
    return out[:WIDTH * HEIGHT]


def band(rows):
    """The tallest run of ink rows, as (top, bottom, height)."""
    runs = []
    for y in rows:
        if runs and y == runs[-1][1] + 1:
            runs[-1][1] = y
        else:
            runs.append([y, y])
    if not runs:
        return None
    top, bottom = max(runs, key=lambda r: r[1] - r[0])
    return top, bottom, bottom - top + 1


def headline_band(gray):
    """The headline's glyph band in pixels, or None when the frame carries no ink."""
    x0 = int(WIDTH * LEFT)
    rows = []
    for y in range(int(HEIGHT * 0.10), int(HEIGHT * UPPER)):
        base = y * WIDTH
        dark = sum(1 for x in range(x0, WIDTH) if gray[base + x] < DARK)
        if dark > MIN_RUN:
            rows.append(y)
    return band(rows)


def main(argv):
    if not argv:
        raise SystemExit(__doc__)
    for path in argv:
        seek = 2 if path.lower().endswith((".mp4", ".mov", ".mkv")) else None
        b = headline_band(frame_gray(path, seek=seek))
        print(f"{path}\t{b[2] if b else 'none'}\t{b[0] if b else '-'}..{b[1] if b else '-'}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
