#!/usr/bin/env python3
"""Read the licence line off a delivered closing-card frame.

Two lessons are baked into this file because both cost a wrong answer once.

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
"""
import argparse
import json
import os
import re
import subprocess
import sys

# The grey credit line under the closing card's byline, as fractions of frame
# height. The line's baseline is at about 0.71; 0.680 catches the top of the
# glyphs and 0.748 the descenders. Do not raise the lower bound past 0.70
# without re-reading a frame that is known to print a marker.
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
# text band found from the frame itself, and that path is not in this file yet; adding
# it changes what a checker reads, so it is left open rather than written here.
CREDIT_BAND_Y = (0.680, 0.748)
# Upscale before OCR: the line is set small and light, and tesseract needs about
# three times the frame's own size to hold the tail of the line.
SCALE = 3
# Everything lighter than this becomes white, which is what makes the grey line
# legible without also pulling in the card's paper texture.
BINARIZE_BELOW = 185

MARKER = re.compile(r'\((CC[^)]{0,40}|MIT[^)]{0,20}|BSD[^)]{0,30}|CC0[^)]{0,30})\)')

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))


def served_pages(repo=REPO, prefix='/book/'):
    """The served surface: every page the video map points at a file for."""
    with open(os.path.join(repo, 'src', 'lib', 'video-map.json'), encoding='utf-8') as fh:
        videos = json.load(fh)['videos']
    return {k: v for k, v in videos.items() if k.startswith(prefix)}


def last_frame(mp4, out_png, offset='-0.6'):
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-sseof', offset, '-i', mp4,
                    '-frames:v', '1', '-y', out_png], check=True, timeout=120)
    return out_png


def read_credit_line(png_path, tail=True):
    """Return (line, marker) for the credit line in a closing-card frame."""
    from PIL import Image
    im = Image.open(png_path).convert('L')
    W, H = im.size
    box = (0, int(H * CREDIT_BAND_Y[0]), W, int(H * CREDIT_BAND_Y[1]))

    def ocr(crop_box, scale):
        b = im.crop(crop_box).resize(((crop_box[2] - crop_box[0]) * scale,
                                      (crop_box[3] - crop_box[1]) * scale), Image.LANCZOS)
        b = b.point(lambda p: 0 if p < BINARIZE_BELOW else 255)
        tmp = png_path + '.ocr.png'
        b.save(tmp)
        try:
            out = subprocess.run(['tesseract', tmp, '-', '--psm', '7'],
                                 capture_output=True, text=True).stdout
        finally:
            os.remove(tmp)
        return ' '.join(out.split())

    line = ocr(box, SCALE)
    # The marker is the last thing on the line, so a long-line OCR drops it
    # first. Read the right-hand end on its own rather than trusting one pass.
    end = ocr((int(W * 0.45), box[1], W, box[3]), SCALE + 2) if tail else ''
    m = MARKER.search(line + ' ' + end)
    return line, (m.group(0) if m else None)


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument('frames', nargs='+', help='PNG frames to read')
    args = ap.parse_args()
    for png in args.frames:
        line, marker = read_credit_line(png)
        print(f'{os.path.basename(png)}\t{marker or "-"}\t{line[-160:]}')
    return 0


if __name__ == '__main__':
    sys.exit(main())
