"""Compare a closing card rendered from its spec against the frame the film serves.

Every other gate reads the artefact and certifies it, or reads the spec and
certifies it. This one compares the two, which is the only way to see a spec that
can no longer rebuild its own film: an empty byline slot, a note that lost the deed
URI, a headline rendered 10 px small. On 15 Dec the tree held all three and every
gate was green, because the gates were reading the record and the record was
accurate.

Both images are downscaled to 480x270 and the bottom 20 px is cropped, because the
delivered clip carries a progress bar there.

Structure decides, pixels report (main, 16 Dec). A raw pixel difference cannot
separate a card that says something else from the same card read back through a
decoder, and on model-drawio it did not: the render and the film's last frame put
the headline on rows 347-668 of 1080, edge for edge, and still measured a mean
absolute difference of 1.11 with 715 pixels over 8, because the film is a decoded
frame and the render is not. A rule that fails there measures the codec, not the
card. So the pass/fail criterion is the card's structure:

  - The text blocks must agree. A text block is a run of rows carrying ink; the
    render and the film must have the same number of them.
  - Every block's ink centroid must sit within CENTROID_PX, in both axes, or
    within the shift one ink pixel can make in that block, whichever is larger.
  - Every block's ink mass must be within MASS_TOL of the film's, or within one
    ink pixel, whichever is larger.
  - The ink profile must still agree, at PROFILE_MAD and PROFILE_PEAK.

The per-edge box check rested on a threshold and was replaced by these on 16 Dec:
the scanning card (crafting-interpreters/scanning) is the same image as its film
within 3 levels everywhere, and was still refused because the leftmost ink pixel
of one row is 159 in the film and 160 in the render - one level across INK - which
moved that block's left edge from 131 to 161. A check that flips on one level
measures the threshold, not the card. The edges are still measured and printed.

The one-pixel floor on mass and centroid is measured, not chosen: as first ruled
at a flat 2% and 2 px, the gate refused both clean cards. A block of 43 ink pixels
cannot hold 2%, because one pixel is 2.3%, and one pixel at the far edge of an
8-pixel block moves its centroid 3.8 px. A fixed tolerance cannot serve blocks
that range from 8 ink pixels to hundreds, so each allowance is the larger of the
flat one and what a single pixel can do.

The mean absolute difference, the worst pixel and the count over the peak are still
reported, because when something is wrong they say what kind of wrong it is: a lost
word moves the whole frame a little, a straddled edge moves a few pixels a lot.
They no longer decide.

Measured on this rule, 16 Dec, in both directions through the gate itself: a spec
whose closing headline had one word replaced was refused, one whose byline gained a
word was refused, one whose url lost a letter was refused, and the same spec
unedited passed. The numbers are in the commit that changed the rule.

Where a letter-level difference is caught, and where it is not (main, 16 Dec). A
same-width letter swapped inside a line leaves the block's edges where they were and
moves the profile less than the codec does - measured at 480x270, and again at
960x540, where it moved a block edge 2 px, inside the tolerance, and the profile
less than a re-encode does. Letter identity is unreliable here rather than absent, and 16 Dec
measured both sides of that: a word changed in a closing title (عند to على) is caught,
on the column profile at 0.052 against PROFILE_PEAK 0.05, while one letter swapped in
the same title (المعجمي to المعجمى) is not, at 0.012. So a swap is caught when the two
glyphs carry enough ink difference in a dense line and missed when they do not. The guarantee is upstream, by a
rule the tree already holds: the mechanical card fields are generated from one source
rather than typed per card - the byline locator, the part and section numbers, the
book's own name, the headline from the destination's manifest title - so a same-width
swap in a card cannot happen without the same swap in the page, which the text-level
gates judge. This gate is the second line, not the guarantee.

What the pixel numbers still say about real cases (15 Dec, kept as report-line
history): pgexercises/updates, the eyebrow re-cut, worst 250 on 6,544 pixels;
pgexercises/date, the card at title_px 88, worst 242 on 6,096 pixels;
pgexercises/basic, a note that lost its deed URI, mean 1.02, worst 75 on 289
pixels - and the mean alone passes it, which is why the mean is still printed.
kinney/ai-development-setup, the same card re-rendered, mean 0.93, worst 10 on 4
pixels. The four pixels there were one stroke edge of one glyph in the eyebrow,
whose sub-pixel position fell the other way in today's render than in the film's.

Needs only ffmpeg.
"""

from __future__ import annotations

import subprocess

W, H = 480, 270
CROP_BOTTOM = 20
INK = 160                          # a pixel darker than this is ink
BAND_MIN = 8                       # ink pixels a row needs before it is part of a text block.
                                   # Not arbitrary: a fixed-position element near row 200 carries 3
                                   # ink pixels in a delivered film and none in a static render, and
                                   # 8 keeps it out of the block count without touching a text line,
                                   # whose thinnest row carries 20. Raising it would start dropping
                                   # real text; lowering it would count that element as a block.
BAND_GAP = 3                       # rows closer than this belong to the same block
BOX_PX = 2                         # report line: a block's edges may sit this far apart, per edge
CENTROID_PX = 2                    # a block's ink centroid may sit this far off, per axis,
                                   # or as far as one ink pixel can move it, whichever is larger
MASS_TOL = 0.02                    # a block's ink mass may sit this far off as a share of the
                                   # film's, or MASS_FLOOR_PX ink pixels, whichever is larger
MASS_FLOOR_PX = 3                  # measured, not chosen: on the two clean rebuilt films the
                                   # largest mass delta between a spec's render and its own film is
                                   # 3 ink pixels (102 to 105 on sql-anatomy block 1), all of them
                                   # pixels sitting on the INK threshold
PROFILE_MAD = 0.01                 # mean share of a row or column that may move
PROFILE_PEAK = 0.05                # and the most any single row or column may move
MAD_MATCH = 2.0                    # report line only: what a lost word measures
PIXEL_MATCH = 8                    # report line only: what one straddled edge measures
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
    """(mean absolute difference, largest single pixel difference, pixels over PIXEL_MATCH).

    Reported, not decided on: see the module docstring.
    """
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


def structure(buf):
    """The card's shape: its text blocks' boxes, and the ink share of each row and column."""
    height = H - CROP_BOTTOM
    row_ink = [0] * height
    col_ink = [0] * W
    for y in range(height):
        base = y * W
        for x in range(W):
            if buf[base + x] < INK:
                row_ink[y] += 1
                col_ink[x] += 1
    runs = []
    start = None
    gap = 0
    for y, n in enumerate(row_ink):
        if n >= BAND_MIN:
            if start is None:
                start = y
            gap = 0
        elif start is not None:
            gap += 1
            if gap > BAND_GAP:
                runs.append((start, y - gap))
                start = None
    if start is not None:
        runs.append((start, height - 1))
    blocks = []
    for top, bottom in runs:
        left, right = W, -1
        count = 0
        sum_x = 0
        sum_y = 0
        for y in range(top, bottom + 1):
            base = y * W
            for x in range(W):
                if buf[base + x] < INK:
                    if x < left:
                        left = x
                    if x > right:
                        right = x
                    count += 1
                    sum_x += x
                    sum_y += y
        blocks.append({"top": top, "bottom": bottom, "left": left, "right": right,
                       "count": count, "cx": sum_x / count, "cy": sum_y / count})
    return {"blocks": blocks,
            "row": [n / W for n in row_ink],
            "col": [n / height for n in col_ink]}


def _profile_gap(a, b):
    """(mean share that moved, the most any one row or column moved)."""
    if len(a) != len(b):
        raise ValueError("profiles differ in length")
    total = 0.0
    peak = 0.0
    for x, y in zip(a, b):
        d = x - y if x > y else y - x
        total += d
        if d > peak:
            peak = d
    return total / len(a), peak


def judge(film, card):
    """(ok, problems, report): whether a rendered card is the card the film carries.

    film and card are the byte buffers compare() takes. The decision is the block
    count, each block's ink centroid and each block's ink mass - all continuous in
    the pixel values. The box edges, the ink profiles and the pixel numbers are
    measured and returned in the report, so a failure says what kind of difference
    it is without any of them being able to refuse a card on one level.
    """
    fa, ca = structure(film), structure(card)
    problems = []
    if len(fa["blocks"]) != len(ca["blocks"]):
        problems.append(f"the spec's card has {len(ca['blocks'])} text block(s) where the film has "
                        f"{len(fa['blocks'])}")
    rows = []
    for i, (a, b) in enumerate(zip(fa["blocks"], ca["blocks"]), 1):
        dx = b["cx"] - a["cx"]
        dy = b["cy"] - a["cy"]
        width = a["right"] - a["left"] + 1
        allow_cx = max(float(CENTROID_PX), width / a["count"] if a["count"] else 0.0)
        if abs(dx) > allow_cx or abs(dy) > CENTROID_PX:
            problems.append(f"text block {i} has its ink centroid {dx:+.1f} px across and {dy:+.1f} px "
                            f"down from the film's, against {allow_cx:.1f} px")
        mass = b["count"] - a["count"]
        allow_mass = max(MASS_TOL * a["count"], float(MASS_FLOOR_PX))
        if abs(mass) > allow_mass:
            problems.append(f"text block {i} carries {b['count']} ink pixels where the film carries "
                            f"{a['count']}, {mass:+.0f} against {allow_mass:.1f} allowed")
        rows.append({"block": i, "dx": round(dx, 2), "dy": round(dy, 2),
                     "film_ink": a["count"], "card_ink": b["count"],
                     "allow_cx": round(allow_cx, 2), "allow_mass": round(allow_mass, 2),
                     "edges": {e: (a[e], b[e]) for e in ("top", "bottom", "left", "right")}})
    profiles = {}
    for name, key in (("rows", "row"), ("columns", "col")):
        mad, peak = _profile_gap(fa[key], ca[key])
        profiles[name] = {"mean": round(mad, 4), "worst": round(peak, 4)}
        if mad > PROFILE_MAD or peak > PROFILE_PEAK:
            problems.append(f"the ink profile across {name} does not match: mean {mad:.3f} against "
                            f"{PROFILE_MAD}, worst {peak:.3f} against {PROFILE_PEAK}")
    mad, worst, over = compare(film, card)
    report = {"mad": mad, "worst": worst, "over": over,
              "blocks": (len(fa["blocks"]), len(ca["blocks"])),
              "per_block": rows, "profiles": profiles}
    return not problems, problems, report
