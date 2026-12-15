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
and call it a match at a mean absolute difference of 2.0 or below.

The peak rule, and why it needed an area condition (main, 15 Dec 08:32). A card
fails when the mean is over 2.0, or when a pixel differs by more than 8 AND more
than 0.05% of the frame (60 of the 120,000 pixels) is over 8. A peak on its own
cannot separate a moved letter from a moved edge, and the area can: the
missing-word case measured a worst pixel of 124, six times the tolerance, while a
re-render of the same card through a different Chrome and font stack measured 10
on four pixels of one glyph edge. Both are over 8; only one of them is a card
that no longer says what the film says. Measured on real cases, in both
directions:

  pgexercises/updates, the eyebrow re-cut: worst 250 on 6,544 pixels, fails.
  pgexercises/date, the card at title_px 88: worst 242 on 6,096 pixels, fails.
  pgexercises/basic, a note that lost its deed URI: mean 1.02, worst 75 on
    289 pixels, fails - and the mean alone passes it, which is why the peak
    keeps a rule of its own.
  kinney/ai-development-setup, the same card re-rendered: mean 0.93, worst 10
    on 4 pixels, matches.

The first three were reproduced from the specs those fixes replaced (the
pgexercises pair from 2de49e9e1d4^, the deed URI by stripping it from basic's
current note) against the films the rows serve today, so the numbers are
measured here and not carried over from a note.

What the four pixels are, measured rather than guessed. The eyebrow band starts on
the same row in the film and in the re-render - 97/97 on kinney, 95/95 on the mcs
card, 98/98 and 95/95 on two cards that agree - so it is not an offset. The four
pixels are one vertical column, one pixel wide and four rows tall (rows 120-123 at
x=404 on kinney, x=340 on the mcs card): a single stroke edge of a single glyph in
the eyebrow, whose sub-pixel position falls the other way in today's render than it
did in the film's. The band's mean difference is the same on cards that pass
(pgexercises/basic measures 0.88 there with a worst of 2); only the peak separates
them. That is a toolchain fact rather than a card fact, and it will land on a
different card the next time the eyebrow's text changes.

The cost of the area condition, stated because it is real and accepted (main, 15
Dec 08:56): a difference confined to one small mark - a comma, a hamza, a diacritic
- is now four or five pixels, the same measurement as a straddled edge, and it can
pass. A changed word or a changed letter still fails loudly (worst 75 to 250 on
hundreds or thousands of pixels), and the text-level gates compare the words against
the destination page, so the gap is narrow. It is not zero: this rule cannot see a
single small mark change, and the next person reading a green result should know it.

The mean rule is unchanged and is the one that caught the missing deed URI at
1.03: a lost word moves the whole frame a little, and a moved edge moves four
pixels a lot.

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
FRAME_PIXELS = W * (H - CROP_BOTTOM)
PIXEL_AREA_MATCH = 0.0005          # 0.05% of the frame: 60 of the 120,000 pixels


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
    """(mean absolute difference, largest single pixel difference, pixels over PIXEL_MATCH)."""
    if len(a) != len(b):
        raise ValueError("frames differ in size")
    total = 0
    worst = 0
    over = 0
    for x, y in zip(a, b):
        d = x - y if x > y else y - x
        total += d
        if d > worst:
            worst = d
        if d > PIXEL_MATCH:
            over += 1
    return total / len(a), worst, over


def is_match(mad, worst, over):
    """Whether a card still says what the film says: see the module docstring.

    The mean decides first, because a lost word moves the whole frame a little. The
    peak decides only when enough of the frame is over the tolerance for it to be a
    shape rather than an edge.
    """
    if mad > MAD_MATCH:
        return False
    if worst <= PIXEL_MATCH:
        return True
    return over <= PIXEL_AREA_MATCH * FRAME_PIXELS

