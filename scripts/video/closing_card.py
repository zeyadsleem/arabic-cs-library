# -*- coding: utf-8 -*-
"""Where the closing card actually starts, measured from the film's own picture.

One measurement, used by the tool that cuts a closing card and by the check that
audits one, so a cut and its verification cannot disagree.

Why the picture and not the audio or the spec. Three books, three different
answers, all wrong:

  - the served audio's pauses: the closing narration has an internal pause, so
    the last pause before the tail silence is inside the card. On
    crafting-interpreters/the-lox-language that cut 3.07 s late and left the old
    card on screen, and the same shape was found independently on
    database-foundations model-conceptueel-oefeningen (197.226 against 192.25);
  - the spec's declared closing duration subtracted from the film: wrong in both
    directions. missing-semester's closing scene is 11.35 s on the film and
    10.04 s in the spec, which lands 1.26 s inside the card; hello-algo's specs
    disagree with their films in both directions and one runs past the film's
    own end;
  - a dip to paper: many closing cards do not begin with one. On
    crafting-interpreters appendix-ii two paper cards cross-fade at the real
    boundary and the frame never dips.

What is left is the card itself. A card is a plateau - a run of frames that do
not change from one to the next - and the closing card is the last plateau in
the film. A card still arriving is not a plateau, because its frames move, so an
entrance cannot be mistaken for a card.

The measure of "changed" is the fraction of pixels that differ by more than 12
levels at 320x180, the bottom two rows dropped (the progress bar moves every
frame and is not the card). On this tree, on one closing card rendered twice:

    head changed, nothing else (the crafting-interpreters case)   0.112 %
    the same card, two frames 5 s apart in a film                 0.000 %
    a different card: headline, url and head                      0.939 %

Mean absolute level cannot see the first case - it reads 0.044, under the noise
of a card that has not changed - which is why this counts changed pixels.
"""
from __future__ import annotations

import math
import subprocess

W, H = 320, 180
FPS = 4
TAIL = 45
CHANGED = 0.0003      # fraction of pixels differing by more than PIXEL: 0.03 %
HOLD = 3              # frames a plateau must hold to count as a card: 0.75 s
PIXEL = 12
LONGEST_STALE = 8.0   # a replaced closing card is short; a scene before it is not


def duration(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                          "-of", "default=nw=1:nk=1", path], capture_output=True, text=True)
    if out.returncode != 0:
        raise ValueError("ffprobe cannot read %s: %s" % (path, out.stderr.strip()[-300:]))
    return float(out.stdout.strip())


def frames(path, tail=TAIL):
    raw = subprocess.run(
        ["ffmpeg", "-v", "error", "-sseof", "-%d" % tail, "-i", path,
         "-vf", "fps=%d,scale=%d:%d,format=gray" % (FPS, W, H), "-f", "rawvideo", "-"],
        capture_output=True).stdout
    n = W * H
    return [raw[i:i + n] for i in range(0, len(raw) - n + 1, n)]


def changed(a, b):
    """Fraction of the card that differs by more than PIXEL levels."""
    n = W * (H - 2)
    return sum(1 for i in range(n) if abs(a[i] - b[i]) > PIXEL) / n


def plateaus(fr):
    """Runs of frames that do not change from one to the next, (first, last)."""
    edges = [i for i in range(len(fr) - 1) if changed(fr[i], fr[i + 1]) > CHANGED]
    bounds = [0] + [i + 1 for i in edges] + [len(fr)]
    return [(bounds[k], bounds[k + 1] - 1) for k in range(len(bounds) - 1)
            if bounds[k + 1] - bounds[k] >= HOLD]


def measure(path, tail=TAIL):
    """The closing card, as the film shows it.

    Returns a dict with:
      start      where the final card begins, in seconds, or None
      final      (first, last) frame of the final plateau
      earlier    [(first, last, seconds, is_stale)] plateaus before it that show a
                 different card; is_stale is True when the plateau is short enough
                 to be a closing card that was replaced rather than a whole scene
      note       one line saying what was measured
    """
    dur = duration(path)
    fr = frames(path, tail)
    out = {"duration": dur, "start": None, "final": None, "earlier": [], "note": ""}
    if len(fr) < 4 * FPS:
        out["note"] = "film too short to judge (%.2fs)" % dur
        return out
    t0 = dur - len(fr) / FPS
    ps = plateaus(fr)
    if not ps:
        out["note"] = "no settled card in the last %.0fs: the closing card could not be located" % min(tail, dur)
        return out
    fa, fb = ps[-1]
    out["final"] = (fa, fb)
    out["start"] = round(t0 + fa / FPS, 3)
    ref = fr[(fa + fb) // 2]
    for a, b in ps[:-1]:
        if changed(fr[(a + b) // 2], ref) > CHANGED:
            span = (b - a + 1) / FPS
            out["earlier"].append((a, b, round(span, 2), span < LONGEST_STALE))
    if not out["earlier"]:
        out["note"] = "one card from %.2fs to the end" % out["start"]
    else:
        a, b, span, stale = out["earlier"][-1]
        where = "%.2f-%.2fs" % (t0 + a / FPS, t0 + (b + 1) / FPS)
        if stale:
            out["note"] = ("a second card on screen %s for %.2fs, then the final card from %.2fs"
                           % (where, span, out["start"]))
        else:
            out["note"] = ("a different card at %s for %.2fs, but that is a scene before the "
                           "closing card, not a closing card replaced" % (where, span))
    return out


def closing_start(path, tail=TAIL):
    """The closing card's own start in seconds, or None when no card is found."""
    return measure(path, tail)["start"]


def stale_window(path, tail=TAIL):
    """(seconds, note, start) - seconds is 0.0 for one card, None when unjudged."""
    m = measure(path, tail)
    if m["start"] is None:
        return None, m["note"], None
    for a, b, span, stale in reversed(m["earlier"]):
        if stale:
            return span, m["note"], m["start"]
        return 0.0, m["note"], m["start"]
    return 0.0, m["note"], m["start"]
