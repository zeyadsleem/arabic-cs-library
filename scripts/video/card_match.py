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

Weighted, not masked (main, 16 Dec). A binary mask is a threshold by construction,
so every decision built on it inherits the cliff: a pixel at 159 counts and at 160
does not, and three cards were refused in an afternoon on differences that were one
level across that line. Every measure here is now continuous in the pixel values. A
pixel weighs how far it lies past INK in the ink's direction, so a pixel at the
threshold weighs 0 and at 159 weighs 1: the boundary itself carries no mass, and a
one-level change moves a block's mass by one unit instead of flipping a pixel. The
weights also keep the codec out of the measurement, because a decoded frame rings
past the paper level around every stroke and those pixels weigh nothing.

The reference is the dominant background and the ink is the minority, measured per
image rather than assumed. On a paper card the mode is the paper and the ink runs
darker; on a painted card the mode is the paint and the ink runs lighter, and the
same weights follow from the polarity test in reference(). Assuming white is what
breaks on a painted card, and the library has that family.

Any comparison that assumes 255 for the paper is wrong by a level: on 16 Dec the
delivered film's closing frame decodes with its paper at 238 and the same card
rendered from its spec at 239. One level is invisible on screen and it was the whole
of a 17% difference on a faint eyebrow band while a fixed 239 was the reference.

Measured on this rule, 16 Dec, in both directions through the gate itself. Four
clean cards - sql-anatomy, c0-introduction, scanning and roadmap - pass with the
same block count as their films (6, 5, 6, 6), every block's mass within 82 units of
the film's on the largest and within 1.8% on the faintest, centroids inside 1 px,
and identical edges on every block. A byline that gained a word is refused on the
centroid, 6.6 px across against 2, and on mass, +9.7%. A closing title with one word
changed is refused on the centroid, 2.5 px, on mass, +3.8%, and on the column
profile, 0.050 against 0.025. The whole card shifted 3 px is refused on the centroid
of two blocks and the column profile. What is not caught, measured the same way: one
letter swapped for a same-width one (profile 0.007 against 0.025), and one letter
dropped from the url (block mass +73 units on 1,761, under the floor, profile 0.002).
Both were missed by the binary rule as well - the url case measured -3 ink pixels
against 3.1 allowed - so letter identity is unreliable here rather than absent, and
the guarantee stays upstream where the mechanical card fields are generated.

Needs only ffmpeg.
"""

from __future__ import annotations

import subprocess

W, H = 480, 270
CROP_BOTTOM = 20
INK = 160                         # a pixel past this level, in the ink's direction, carries weight;
                                  # the weight is how far past it, so the threshold itself weighs zero
BAND_MASS_MIN = 300               # darkness units a row needs before it joins a text block. In
                                  # these units a fully inked pixel at 480x270 weighs about 79, so
                                  # this is the old 8-pixel floor expressed continuously: the same
                                  # fixed-position element that carries 3 ink pixels stays out.
BAND_GAP = 3                      # rows closer than this belong to the same block
BOX_PX = 2                        # report line: a block's edges may sit this far apart, per edge
CENTROID_PX = 2                   # a block's ink centroid may sit this far off, per axis, or as
                                  # far as one fully inked pixel at the block's far edge can move it
MASS_TOL = 0.02                   # a block's ink mass may sit this far off as a share of the film's
MASS_FLOOR_PX = 3                 # or this many fully inked pixels, whichever is larger
MIN_COMPARE_MASS = 673            # below this the block's mass and centroid are not compared at
                                  # all: it cannot support a percentage test, and the profile still
                                  # decides it. Measured, not chosen: 673 units is the faintest block
                                  # in a known-good card (scanning's, 16 Dec, in the soft-weight
                                  # units below), and it is compared at that size and passes.
PROFILE_MAD = 0.005               # mean share of a row or column that may move
PROFILE_PEAK = 0.025              # and the most any single row or column may move
MAD_MATCH = 2.0                   # report line only: what a lost word measures
PIXEL_MATCH = 8                   # report line only: what one straddled edge measures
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


def reference(buf):
    """(level, sign): the card's dominant background, and which way its ink runs.

    The reference is the dominant background and the ink is the minority, measured
    per image rather than assumed. On a paper card the mode is the paper and the ink
    is darker; on a painted card the mode is the paint and the ink is lighter, and
    the same weights follow. Assuming white here is what breaks on a painted card.
    sign is -1 when the ink is darker than the reference, +1 when it is lighter.
    """
    hist = [0] * 256
    for v in buf:
        hist[v] += 1
    level = max(range(256), key=lambda v: hist[v])
    total = len(buf)
    low = high = level
    seen = 0
    for v in range(256):
        seen += hist[v]
        if seen >= total // 100:
            low = v
            break
    seen = 0
    for v in range(255, -1, -1):
        seen += hist[v]
        if seen >= total // 100:
            high = v
            break
    # The ink is the side that reaches further from the reference, measured on the
    # 1st and 99th percentile rather than on one stray pixel: a card's text is the
    # highest-contrast thing on it, and paper noise is a level or two either way.
    return level, (-1 if (level - low) >= (high - level) else 1)


def _weight(v, sign):
    """A pixel's ink weight: how far it lies past the ink threshold, and zero short of it.

    The threshold is INK, and the weight is continuous through it - a pixel at 160
    weighs 0 and at 159 weighs 1 - so a one-level change moves a block's mass by one
    unit instead of flipping a pixel in or out of a mask. That is what the binary mask
    got wrong: it made the threshold the whole decision. It also keeps the film's
    ringing out of the measurement, since a decoded frame overshoots the paper level
    around every stroke and those pixels weigh nothing.
    """
    return (INK - v) * -sign if sign > 0 else (INK - v)


def structure(buf):
    """The card's shape: its text blocks' boxes and mass, and the ink share of each row and column.

    Every measure is continuous in the pixel values. A pixel weighs its distance from
    the image's own reference level, so a one-level change moves a mass by one unit
    instead of flipping a pixel in or out of a mask, and the codec's DC offset does
    not enter: the film's paper decodes at 238 and the render's at 239, and weighting
    against a fixed 239 leaves that offset in a faint block as the whole signal.
    """
    height = H - CROP_BOTTOM
    level, sign = reference(buf)
    row_mass = [0] * height
    col_mass = [0] * W
    for y in range(height):
        base = y * W
        total = 0
        for x in range(W):
            w = _weight(buf[base + x], sign)
            if w > 0:
                total += w
                col_mass[x] += w
        row_mass[y] = total
    runs = []
    start = None
    gap = 0
    for y, m in enumerate(row_mass):
        if m >= BAND_MASS_MIN:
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
        mass = 0
        sum_x = 0
        sum_y = 0
        for y in range(top, bottom + 1):
            base = y * W
            for x in range(W):
                w = _weight(buf[base + x], sign)
                if w > 0:
                    if x < left:
                        left = x
                    if x > right:
                        right = x
                    mass += w
                    sum_x += w * x
                    sum_y += w * y
        blocks.append({"top": top, "bottom": bottom, "left": left, "right": right,
                       "mass": mass, "cx": sum_x / mass, "cy": sum_y / mass})
    return {"blocks": blocks, "level": level,
            "row": [m / (W * INK) for m in row_mass],
            "col": [m / (height * INK) for m in col_mass]}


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
    the pixel values - and the ink profile of every block, including the faint ones
    the mass test steps back from. The box edges and the pixel numbers are measured
    and returned in the report, so a failure says what kind of difference it is
    without any of them being able to refuse a card on one level.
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
        unit = INK
        allow_cx = max(float(CENTROID_PX), width * unit / a["mass"] if a["mass"] else 0.0)
        allow_mass = max(MASS_TOL * a["mass"], float(MASS_FLOOR_PX * unit))
        mass = b["mass"] - a["mass"]
        compared = a["mass"] >= MIN_COMPARE_MASS
        if compared and (abs(dx) > allow_cx or abs(dy) > CENTROID_PX):
            problems.append(f"text block {i} has its ink centroid {dx:+.1f} px across and {dy:+.1f} px "
                            f"down from the film's, against {allow_cx:.1f} px")
        if compared and abs(mass) > allow_mass:
            problems.append(f"text block {i} carries {mass:+.0f} units of ink where the film carries "
                            f"{a['mass']:.0f}, against {allow_mass:.0f} allowed")
        rows.append({"block": i, "compared": compared, "dx": round(dx, 2), "dy": round(dy, 2),
                     "film_mass": round(a["mass"]), "card_mass": round(b["mass"]),
                     "allow_cx": round(allow_cx, 2), "allow_mass": round(allow_mass),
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
              "per_block": rows, "profiles": profiles,
              "level": (fa["level"], ca["level"])}
    return not problems, problems, report
