#!/usr/bin/env python3
"""Read the licence line off a delivered closing-card frame.

Three lessons are baked into this file because each cost a wrong answer once.

THE POPULATION COMES FROM THE SERVED SURFACE. A count of closing cards is a
count of delivered files, and the files are the ones src/lib/video-map.json
names. A scan that walks video/specs/ instead reports on the specs, which carry
the corrected note and read clean, and it cannot see a served page that has no
spec at all - which is exactly where every false marker found so far has been.
Use served_pages() below, not a glob over the spec tree.

THE CREDIT LINE SITS AT ABOUT 0.71 OF FRAME HEIGHT. A crop starting at 0.72
grazes the top of the line: it still returns a plausible-looking frame and no
marker, so a reader who does not check a known positive reads "no marker" on a
card that has one. CREDIT_BAND_Y is the window that reads the line whole, and
it is deliberately generous at the top.

AND THE READER HAD THE SAME FAULT AS THE SCAN IT WAS WRITTEN TO CORRECT: the scan
counted a tree and called it the world, the reader looked at one band and called a
miss an absence, and both were a measurement answering a question it was not asked.
So this reader never reports a bare absence: it names the band that produced the
line, and a frame no band can read is an error, not a clean row.
"""
import argparse
import difflib
import json
import os
import re
import subprocess
import sys

from PIL import Image

# The grey credit line under the closing card's byline, as fractions of frame
# height. The line's baseline is at about 0.71; 0.680 catches the top of the
# glyphs and 0.748 the descenders. Do not raise the lower bound past 0.70
# without re-reading a frame that is known to print a marker.
#
# MEASURED, and it does not hold on every card. 0.680-0.748 reads the credit line on
# the older closing card (the "In summary" build that the eight marked ostep files
# belong to) and returns garbage on the newer forward "Next" card, where the credit
# sits at 0.795-0.825 and this band crops the page-url line above it. Read at main
# e279bb9d on 2026-12-14, last frame at -0.6 s:
#   vm-api    here        -> "...Remzi & Andrea Arpaci-Dusseau (CC BY)"   clean, marker
#   vm-api    0.795-0.825 -> "Tn"                                       nothing there
#   cpu-intro here        -> "~ : ) ) > Fig ee fal ne -"                  garbage
#   cpu-intro 0.795-0.825 -> "...Remzi and Andrea Arpaci-Dusseau"        clean, no marker
# cpu-intro read the same garbage at -2 s and -4 s, so it is the band and not a fade.
# So a "-" out of read_credit_line() is not evidence that a card carries no marker: it
# is this band missing the line, and a garbled read and a genuine absence look the same
# in the output. The scan's no-marker rows were counted only after re-reading with the
# text band found from the frame itself.
CREDIT_BAND_Y = (0.680, 0.748)
# The forward "Next" card of the newer build, where the credit line sits under the
# page-url line instead of above it. Read the same two frames the other way round:
# vm-api returns "Tn" here and cpu-intro returns its credit line whole.
FORWARD_CARD_CREDIT_BAND_Y = (0.795, 0.825)
# Neither fixed band is the whole story, and the reason is not two card generations.
# On 50 of the 62 served ostep pages the credit line sits a few thousandths BELOW
# CREDIT_BAND_Y's bottom edge: the band clips the line's lower half, the OCR keeps
# "Operating Systems: Three" and turns the authors and the marker into noise, and the
# fixed bands both come back with something that is not the line. Measured 2026-12-14
# at e279bb9d: the fixed band returned "Operating Systems: Three espe ; vectanamen
# pees" on dist-intro and the auto band below returned the line whole at 0.725-0.748.
# cpu-intro is the one served file whose line really does sit at 0.81, which is what
# FORWARD_CARD_CREDIT_BAND_Y is for. So: one band drawn a few pixels too high, one card
# that puts the line lower still, and a word-count test that called noise a line. Three
# faults in one reader, and they compounded, which is why it read clean and reported
# fifty cards as marker-less.
AUTO_WINDOW = (0.60, 0.92)
BANDS = (
    ('summary-card', CREDIT_BAND_Y),
    ('forward-card', FORWARD_CARD_CREDIT_BAND_Y),
)
# Upscale before OCR: the line is set small and light, and tesseract needs about
# three times the frame's own size to hold the tail of the line.
SCALE = 3
# The second pass, at a different scale. A read counts when the same line comes back
# twice, not when it comes back once convincingly: a real line reads the same at both
# scales, a crop of noise does not. This replaces an earlier word-count test that let
# "Operating Systems: Three . _ ceetentsea . \"scp" through as a clean read, which is
# how fifty clipped lines would have been reported as cards carrying no marker.
SECOND_SCALE = 5
# Everything lighter than this becomes white, which is what makes the grey line
# legible without also pulling in the card's paper texture.
BINARIZE_BELOW = 185
# A pixel row counts as text when this many sampled columns are dark in it.
ROW_DARK_COLUMNS = 8

MARKER = re.compile(r'\((CC[^)]{0,40}|MIT[^)]{0,20}|BSD[^)]{0,30}|CC0[^)]{0,30})\)')

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))


ARABIC = re.compile(r'[\u0600-\u06FF]')


def arabic_state(line, verified=False):
    """Whether this read verified the Arabic half of the credit line.

    It did not. This box's tesseract has no working Arabic model for this crop, so
    the Arabic glyphs come back as noise even when the Latin half reads perfectly.
    The state is reported next to the line rather than folded into it: a caller that
    wants to know whether the card states the translation has to read the frame
    itself, and a caller that only wants the licence and its marker can use this.
    A caller that has read the Arabic by eye or with a vision pass passes
    --arabic-verified; nothing else can turn this column green, because nothing else
    reads those glyphs.
    """
    return 'verified' if verified else 'unverified'


class Unread(Exception):
    """No band found a text line. The frame is unread, which is not the same as clean."""


def served_pages(repo=REPO, prefix='/book/'):
    """The served surface: every page the video map points at a file for."""
    with open(os.path.join(repo, 'src', 'lib', 'video-map.json'), encoding='utf-8') as fh:
        videos = json.load(fh)['videos']
    return {k: v for k, v in videos.items() if k.startswith(prefix)}


def last_frame(mp4, out_png, offset='-0.05'):
    # The offset used to be -0.6 s, which is inside the last card on the older build
    # and can land on the transition into it on the newer one. The credit is printed
    # on the final forward card, so the read comes off the last frame: -0.05 s is one
    # frame back from the end at 30 fps and cannot be earlier in the film.
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-sseof', offset, '-i', mp4,
                    '-frames:v', '1', '-y', out_png], check=True, timeout=120)
    return out_png


def _ocr(im, box, scale):
    b = im.crop(box).resize(((box[2] - box[0]) * scale, (box[3] - box[1]) * scale), Image.LANCZOS)
    b = b.point(lambda p: 0 if p < BINARIZE_BELOW else 255)
    tmp = '/tmp/.read_closing_card.ocr.png'
    b.save(tmp)
    out = subprocess.run(['tesseract', tmp, '-', '--psm', '7'],
                         capture_output=True, text=True).stdout
    return ' '.join(out.split())


def _tail(text, n=2):
    words = [w for w in text.split() if len(w.strip('.,;:')) >= 3]
    return [w.lower() for w in words[-n:]]


def _normalise(text):
    return ' '.join(text.split()).lower()


def _similar(a, b, floor=0.82):
    """Two reads are the same line when they agree over the whole line, closely.

    Not equality: Arabic reshapes and reconnects under upscaling, so a card whose
    credit ends in Arabic reads the Latin half identically at 3x and 5x and the
    Arabic half differently, and the two reads are still of the same line. A crop
    of paper texture has no words in common at any scale, so a similarity floor
    separates the two cases where equality could not.
    """
    na, nb = _normalise(a), _normalise(b)
    if len(na) < 12 or len(nb) < 12:
        return False
    if abs(len(na) - len(nb)) > 0.35 * max(len(na), len(nb)):
        return False
    return difflib.SequenceMatcher(None, na, nb).ratio() >= floor


def _reads_the_same(a, b):
    """A real line reads the same at two scales; a crop of noise does not.

    The tail test stays first because it is exact and cheap where it applies. It is
    not enough on its own: it rejected good reads on every card whose credit line
    ends in Arabic - which is every card cut since the translation sentence moved
    to the end of the line - and reported UNREAD on a line it had read correctly.
    """
    ta, tb = _tail(a), _tail(b)
    if ta and ta == tb:
        return True
    return _similar(a, b)


def find_text_band(im, W, H, window=AUTO_WINDOW):
    """The lowest dense run of dark pixels in the window is the credit line."""
    lo, hi = window
    g = im.crop((0, int(H * lo), W, int(H * hi)))
    px = g.load()
    gw, gh = g.size
    runs, start = [], None
    for y in range(gh):
        dark = sum(1 for x in range(0, gw, 4) if px[x, y] < 170)
        if dark >= ROW_DARK_COLUMNS and start is None:
            start = y
        elif dark < ROW_DARK_COLUMNS and start is not None:
            runs.append((start, y)); start = None
    if start is not None:
        runs.append((start, gh))
    runs = [r for r in runs if 4 <= r[1] - r[0] <= 60]
    if not runs:
        return None
    y0, y1 = runs[-1]
    top = int(H * lo) + max(0, y0 - 6)
    bot = int(H * lo) + min(gh, y1 + 6)
    return (0, top, W, bot)


def read_credit_line(png_path, tail=True):
    """Return (line, marker, band) for the credit line in a closing-card frame.

    Tries each fixed band, then a band found from the frame itself, and returns the
    first read that holds up at two scales. Raises Unread when none does, because a
    frame this reader cannot read must not come back looking like a card with no
    marker.
    """
    im = Image.open(png_path).convert('L')
    W, H = im.size
    tried = []

    def attempt(name, box):
        tried.append(name)
        a = _ocr(im, box, SCALE)
        b = _ocr(im, box, SECOND_SCALE) if tail else a
        if _reads_the_same(a, b):
            m = MARKER.search(a + ' ' + b)
            return a, (m.group(0) if m else None), name
        return None

    for name, band in BANDS:
        got = attempt(name, (0, int(H * band[0]), W, int(H * band[1])))
        if got:
            return got
    box = find_text_band(im, W, H)
    if box is not None:
        got = attempt('auto', box)
        if got:
            return got
    raise Unread('no band read the same line at two scales (tried %s)' % ', '.join(tried))


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument('frames', nargs='+', help='PNG frames to read')
    ap.add_argument('--arabic-verified', action='store_true',
                    help='the Arabic half was read by a human or a vision pass, not by this tool')
    args = ap.parse_args()
    for png in args.frames:
        try:
            line, marker, band = read_credit_line(png)
        except Unread as exc:
            # Loud in the table, in the column the marker lives in, so a row that
            # could not be read cannot be counted as a card with no marker.
            print(f'{os.path.basename(png)}\tUNREAD\t-\tunread\t{exc}')
            continue
        print(f'{os.path.basename(png)}\t{marker or "-"}\t{band}\t{arabic_state(line, args.arabic_verified)}\t{line[-160:]}')
    return 0


if __name__ == '__main__':
    sys.exit(main())
