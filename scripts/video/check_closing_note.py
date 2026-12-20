# -*- coding: utf-8 -*-
"""Fail a closing note that breaks where a credit may not break.

Two delivered cards showed the same fault from opposite ends: one ended its first note line
with a lone "4.0", the last three characters of a licence URI; another ended a line with the
separator that introduces "الترجمة العربية". Neither is a fit problem - the longest note in
the library has 300px of clear space under it - they are breaks with no rule about where a
break may fall.

The composer keeps each segment nowrap, so a URI or a word-run cannot be split. This check
measures what the composer cannot decide: where the break landed.

Run from the repo root:
    python3 -m scripts.video.check_closing_note video/specs/effective-go/concurrency.json
    python3 -m scripts.video.check_closing_note video/specs/mit-6100l        # a directory

Exit status: 1 when a note is broken badly, 0 otherwise. Needs Chrome, because the verdict is
about the rendered card and not about the string.
"""
from __future__ import annotations

import argparse
import glob
import json
import re
import os
import sys
import tempfile

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.join(REPO, "scripts"))

from PIL import Image  # noqa: E402

from video import check_spec_against_film as csf  # noqa: E402
from video import render  # noqa: E402

SHORT_TAIL = 0.20      # a last line under a fifth of the box is an orphan
LONE = 40              # a line narrower than this is a separator on its own
EDGE_DOT = 9           # a separator glyph is a dot this wide, isolated by spaces
EDGE_GAP = 8           # and it sits this far from the next ink on its line
GLYPH_GAP = 3          # a gap wider than this ends a run of ink
PITCH = 26             # the most vertical gap between two lines of one note


def edge_separator(png, band):
    """Which end of a note line the separator sits on: "start", "end" or None.

    A separator is a dot: a run of ink under EDGE_DOT wide, separated from the rest of the
    line by a word space. At the start or the end of a line it is the fault the rule names -
    "a separator never ends a line and never begins one" - and it is invisible to a width
    test, because the line it sits on is otherwise fine. RTL: the line starts at its right.
    """
    im = Image.open(png).convert("L")
    y0, y1, x0, x1 = band
    px = im.load()
    runs, run = [], None
    for x in range(x0, x1 + 1):
        ink = any(px[x, y] < 150 for y in range(y0, y1 + 1))
        if ink:
            run = [x, x] if run is None else [run[0], x]
        else:
            if run:
                runs.append(tuple(run))
            run = None
    if run:
        runs.append(tuple(run))
    if len(runs) < 2:
        return None

    def is_dot(run):
        # A word has ascenders or a descender; a separator is a few pixels tall and sits
        # near the middle of the line. Width alone flagged the last short Arabic word on a
        # one-line card as a separator, which is why the height test is here.
        rows = [y for y in range(y0, y1 + 1)
                if any(px[x, y] < 150 for x in range(run[0], run[1] + 1))]
        if not rows:
            return False
        return (run[1] - run[0] < EDGE_DOT and rows[-1] - rows[0] <= 6
                and y0 + (y1 - y0) * 0.25 <= rows[0] <= y0 + (y1 - y0) * 0.75)

    first, second, last, before = runs[0], runs[1], runs[-1], runs[-2]
    if is_dot(last) and last[0] - before[1] >= EDGE_GAP:
        return "end"
    if is_dot(first) and second[0] - first[1] >= EDGE_GAP:
        return "start"
    return None


URI_RE = re.compile(r"[A-Za-z0-9][A-Za-z0-9.-]*\.[A-Za-z]{2,}(?:/[^\s\u00b7]*)?")


def note_uri(note):
    """The last URI in a closing note, or None."""
    found = None
    for match in URI_RE.finditer(note or ""):
        found = match.group(0)
    return found


URI_PROBE = """<script>
(function(){
  var uri = %s;
  var ISO = /[\u2066\u2067\u2068\u2069]/g;
  var out = {"atom": false, "nowrap": false, "fits": false, "w": 0, "box": 0};
  var all = document.querySelectorAll("*");
  for (var i = 0; i < all.length; i++) {
    var el = all[i];
    if (el.children.length !== 0) { continue; }
    var text = (el.textContent || "").replace(ISO, "").trim();
    if (text !== uri) { continue; }
    out.atom = true;
    out.nowrap = getComputedStyle(el).whiteSpace === "nowrap";
    var w = el.getBoundingClientRect().width;
    var box = el.parentElement ? el.parentElement.clientWidth : 0;
    out.w = Math.round(w);
    out.box = box;
    out.fits = box > 0 && w <= box + 0.5;
    break;
  }
  document.documentElement.setAttribute("data-uriprobe", JSON.stringify(out));
})();
</script>"""


def uri_atom(html_path, uri):
    """Whether the URI is drawn as one nowrap atom that fits its own box.

    Two conditions make a split impossible, and both are read at render time: the element
    that holds the URI computes to white-space: nowrap, and its laid-out width is no wider
    than its containing block. A nowrap run narrower than its box has nowhere to break.

    This replaces three detectors that all failed on the v4 frame that draws the URI in two
    pieces: a split leaves no reliable trace in the pixels - no hyphen at the edge, one line
    box, and a reference width in a coordinate space the check does not control - so the
    check asserts the precondition instead of looking for the symptom.
    """
    if not uri:
        return None
    html = open(html_path, encoding="utf-8").read()
    page = html.replace("</body>", URI_PROBE % json.dumps(uri) + "</body>")
    tmp = html_path + ".uriprobe.html"
    open(tmp, "w", encoding="utf-8").write(page)
    res = render._chrome(["--dump-dom", "--virtual-time-budget=4000",
                          "--window-size=%d,%d" % render.STAGE, "file://" + tmp])
    match = re.search(r'data-uriprobe="([^"]*)"', res.stdout)
    if not match:
        return None
    raw = match.group(1).replace("&quot;", '"').replace("&amp;", "&")
    try:
        return json.loads(raw)
    except ValueError:
        return None


def note_bands(png):
    """The note's line bands, bottom of the card only: (y0, y1, x0, x1) per line."""
    im = Image.open(png).convert("L")
    w, h = im.size
    px = im.load()
    bands, cur = [], None
    for y in range(int(h * 0.55), int(h * 0.98)):
        xs = [x for x in range(0, w, 2) if px[x, y] < 150]
        if len(xs) > 1:
            cur = [y, y, min(xs), max(xs)] if cur is None else [cur[0], y, min(cur[2], min(xs)), max(cur[3], max(xs))]
        else:
            if cur and cur[1] - cur[0] >= 3:
                bands.append(tuple(cur))
            cur = None
    if cur:
        bands.append(tuple(cur))
    # The note is the bottom group of lines, grouped by line pitch rather than by
    # "everything under the last tall band". The earlier rule swept up a stray 5px
    # fragment 45px above the note - the dot of the URL line above it - and reported
    # it as a line holding only a separator, on three cards whose notes were one clean
    # line. A group is the lowest line plus every line above it within one line pitch
    # (a 20px note on a 1.5 line-height has a 30px pitch and an 18px band, so its lines
    # sit about 12px apart; the gap up to the line above the note is nearer 45px).
    lines = [b for b in bands if b[1] - b[0] <= 26]
    if not lines:
        return [], w
    note = [lines[-1]]
    for band in reversed(lines[:-1]):
        gap = note[0][0] - band[1]
        if gap > PITCH:
            break
        note.insert(0, band)
    return note, w


def verdict(png):
    """(ok, why, detail) for one rendered closing card.

    The floor is plain width, with no exemption. An exemption for a lone licence URI was
    written and then removed: the block fix made that shape unreachable - the licence has
    its own line box, so the credit's length cannot push the URI off it - and a branch with
    no case behind it is a place a gate can silently pass something that was never tested.
    If a card ever does put a URI on its own line, the floor fails it, someone looks at one
    card, and a false positive costs a glance; a silent pass costs a broken licence URL.
    """
    bands, w = note_bands(png)
    if not bands:
        return True, "", {}
    last = bands[-1]
    width = last[3] - last[2]
    detail = {"lines": len(bands), "last_px": width, "last_ratio": round(width / w, 3)}
    if len(bands) > 4:
        return False, "note takes %d lines; the card holds four" % len(bands), detail
    for b in bands:
        if b[3] - b[2] < LONE:
            return False, "a line holds only a separator (%dpx wide)" % (b[3] - b[2]), detail
    # The fourth test, and the one that would have caught both crops: a separator may
    # neither end nor begin a line. A width test cannot see it - the line it sits on is
    # otherwise the right length - and the two faults are the same fault from two sides.
    for b in bands:
        edge = edge_separator(png, b)
        if edge:
            return False, ("a line %s on a separator"
                           % ("ends" if edge == "end" else "begins")), detail
    if len(bands) > 1 and width / w < SHORT_TAIL:
        return False, ("the last line is %dpx, %.0f%% of the box - an orphan tail"
                       % (width, 100 * width / w)), detail
    return True, "", detail


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("paths", nargs="+", help="spec files or directories")
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args(argv)

    paths = []
    for p in args.paths:
        if os.path.isdir(p):
            paths.extend(sorted(glob.glob(os.path.join(p, "**/*.json"), recursive=True)))
        else:
            paths.append(p)

    bad, checked = [], 0
    for path in paths:
        work = tempfile.mkdtemp(prefix="note-")
        try:
            r = csf.render_closing(path, work)
        except Exception as exc:                     # a card that cannot render is reported
            bad.append({"spec": path, "why": "cannot render: %r" % (exc,)})
            continue
        if not r:
            continue
        checked += 1
        ok, why, detail = verdict(r["pngs"][-1])
        try:
            spec = json.load(open(path, encoding="utf-8"))
            note = next((sc.get("note") for sc in spec.get("scenes") or []
                         if sc.get("template") == "closing"), None)
            uri = note_uri(note or "")
        except (OSError, ValueError):
            uri = None
        if uri:
            html = os.path.join(work, "card-A.html")
            probe = uri_atom(html, uri) if os.path.exists(html) else None
            detail["uri"] = probe
            if probe is None:
                ok, why = False, "the licence URI could not be measured on the rendered card"
            elif not probe.get("atom"):
                ok, why = False, ("the licence URI is not its own atom - no element holds it "
                                  "alone - so a break inside it cannot be ruled out")
            elif not probe.get("nowrap"):
                ok, why = False, ("the licence URI does not compute to nowrap, so the browser "
                                  "may break it: a reader who copies it gets a 404")
            elif not probe.get("fits"):
                ok, why = False, ("the licence URI is %dpx wide in a %dpx box, so it has to "
                                  "break: a reader who copies it gets a 404"
                                  % (probe.get("w", 0), probe.get("box", 0)))
        if not ok:
            bad.append({"spec": path, "why": why, **detail})
    for b in bad:
        print("BAD  %s  %s" % (b["spec"], b["why"]), flush=True)
    print("closing-note: %d card(s) rendered, %d broken; a note may not split a URI, begin or "
          "end a line on a separator, or leave a last line under %d%% of the box" % (checked, len(bad),
                                                                      int(SHORT_TAIL * 100)),
          flush=True)
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
