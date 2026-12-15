"""Compare a closing card rendered from its spec against the frame the film serves.

Every other gate reads the artefact and certifies it, or reads the spec and
certifies it. This one compares the two, which is the only way to see a spec that
can no longer rebuild its own film: an empty byline slot, a note that lost the deed
URI, a headline rendered 10 px small. On 15 Dec the tree held all three and every
gate was green, because the gates were reading the record and the record was
accurate.

The method is the one video/reconstructing-a-spec.md already uses for a rebuilt
card, not a second one invented here: downscale both images to 480x270, crop the
bottom 20 px (the delivered clip carries a progress bar there), compare grayscale,
and call it a match at a mean absolute difference of 2.0 or below with no pixel
differing by more than 8. The thresholds were measured on real rebuilds, not chosen.

Needs only ffmpeg.
"""

from __future__ import annotations

import copy
import json
import os
import subprocess

W, H = 480, 270
CROP_BOTTOM = 20
MAD_MATCH = 2.0
PIXEL_MATCH = 8


def _gray(path, seek=None):
    cmd = ["ffmpeg", "-v", "error"]
    if seek is not None:
        cmd += ["-sseof", str(-abs(seek))]
    cmd += ["-i", path]
    if seek is not None:
        cmd += ["-frames:v", "1"]
    cmd += ["-vf", f"scale={W}:{H},crop={W}:{H - CROP_BOTTOM}:0:0",
            "-f", "rawvideo", "-pix_fmt", "gray", "-"]
    out = subprocess.run(cmd, capture_output=True, check=True).stdout
    want = W * (H - CROP_BOTTOM)
    if len(out) < want:
        raise RuntimeError(f"{path}: ffmpeg returned {len(out)} bytes, wanted {want}")
    return out[:want]


def film_card(path, seek=1.0):
    """The closing frame a served film ends on."""
    return _gray(path, seek=seek)


def rendered_card(png):
    """A rendered card image as the same shape as a film frame."""
    return _gray(png)


def compare(a, b):
    """(mean absolute difference, largest single pixel difference)."""
    if len(a) != len(b):
        raise ValueError("frames differ in size")
    total = 0
    worst = 0
    for x, y in zip(a, b):
        d = x - y if x > y else y - x
        total += d
        if d > worst:
            worst = d
    return total / len(a), worst


def is_match(mad, worst):
    return mad <= MAD_MATCH and worst <= PIXEL_MATCH
