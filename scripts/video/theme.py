# -*- coding: utf-8 -*-
"""Shared look: design tokens, running head, page shell."""

import json
import os
import re
import re

# scripts/video/theme.py -> the repository root, two levels up.
REPO_ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

CSS = """
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1920px;height:1080px;overflow:hidden}
body{background:#f5efe3;color:#171a1f;font-family:"IBM Plex Sans Arabic",sans-serif;
     -webkit-font-smoothing:antialiased}
.stage{position:relative;width:1920px;height:1080px}
.head{position:absolute;top:56px;right:96px;left:96px;display:flex;justify-content:space-between;
      align-items:baseline;font-size:23px;font-weight:500;color:#5f646d;
      font-family:"IBM Plex Mono","IBM Plex Sans Arabic",sans-serif;gap:38px}
/* A long left head used to eat the space between the two halves: on ocaml ch27 the largest
   gap in the line was 20px and the halves sat jammed together, where ch26 has a 38px gutter.
   The gutter is now a floor: the left half shrinks and clips rather than crossing it. */
.head .l{min-width:0;white-space:nowrap}
.head > div:last-child{flex:0 0 auto;white-space:nowrap}
.title-en{font-family:"IBM Plex Mono","IBM Plex Sans Arabic",sans-serif;font-weight:500;
      color:#5f646d;direction:ltr;white-space:nowrap;text-align:right}
.hrule{position:absolute;top:106px;right:96px;left:96px;height:1px;background:#d8cbb4;opacity:.85}
.zone{position:absolute;top:176px;right:96px;left:96px;height:800px;display:flex;
      flex-direction:column;justify-content:center}
.eyebrow{font-size:26px;font-weight:600;color:#14524a;letter-spacing:.01em}
.eyebrow.rubric{color:#a6201e}
.eyebrow.brass{color:#8a6a1f}
h1{font-family:"IBM Plex Sans Arabic";font-weight:600;line-height:1.28}
.en{font-family:"IBM Plex Mono";font-weight:400;direction:ltr;color:#5f646d}
.naskh{font-family:"Noto Naskh Arabic";font-weight:400;color:#4c525c;line-height:1.7}
.mono{font-family:"IBM Plex Mono";direction:ltr}
.jade{color:#14524a}.rubric{color:#a6201e}.brass{color:#8a6a1f}
.stat .v{font-family:"IBM Plex Mono";color:#14524a;line-height:1.05;direction:ltr;text-align:right}
.stat .k{font-size:28px;color:#4c525c;margin-top:4px}
.row{display:flex}
.row .stat{flex:1;padding-right:36px;border-right:1px solid #d8cbb4}
.row .stat:first-child{border-right:none;padding-right:0}
.rail{position:absolute;left:96px;top:186px;width:392px}
.rail .label{font-size:20px;color:#5f646d;letter-spacing:.02em;margin-bottom:12px}
.rail .bar{position:absolute;right:-36px;top:50px;bottom:2px;width:1px;background:#d8cbb4}
.rail .item{position:relative;display:flex;gap:12px;align-items:baseline;padding:12px 0;opacity:.3}
.rail .item .n{font-family:"IBM Plex Mono";font-size:17px;color:#5f646d;width:22px;flex:none}
.rail .item .t{font-size:21px;font-weight:500;line-height:1.45}
.rail .item.on{opacity:1}
.rail .item.on .n{color:#a6201e;font-weight:500}
.rail .item.on .t{color:#171a1f;font-weight:600}
.rail .item.on .dot{position:absolute;right:-40px;top:50%;margin-top:-4px;width:8px;height:8px;
      background:#a6201e;border-radius:50%}
.cbody{position:absolute;right:96px;top:196px;width:1120px}
.cbody .kicker{display:flex;align-items:center;gap:18px;margin-bottom:14px}
.cbody .kicker .line{flex:1;height:1px;background:#d8cbb4}
.cbody h1{margin-bottom:34px;white-space:nowrap}
.items .it{display:flex;gap:18px;align-items:baseline;border-top:1px solid #d8cbb4}
.items .it:last-child{border-bottom:1px solid #d8cbb4}
.items .it .n{font-family:"IBM Plex Mono";font-size:17px;color:#8a6a1f;width:36px;flex:none}
.items .it .t{font-weight:500;color:#171a1f;line-height:1.4}
.code{background:#ece2d0;border:1px solid #d8cbb4;border-radius:8px;padding:22px 26px}
.code pre{font-family:"IBM Plex Mono";font-size:25px;line-height:1.58;color:#171a1f;white-space:pre;
      direction:ltr;text-align:left}
.cap{font-family:"IBM Plex Sans Arabic";font-size:19px;color:#8a6a1f;margin-top:34px;margin-bottom:10px}
"""

# The running head is one line, always, and both names stay on it: the probe
# scales both sides to fit the column down to 92% of the 23px above, and only
# below that floor does the text itself have to shorten. Every film in the
# series carries the same shape, so a chapter whose English name is long reads
# like its neighbours rather than taking a different head.
# The stage and the card zone are declared once, in the CSS below, and everything
# that needs a number from them reads it here. A gate that carried its own copy of
# 104 let the layout and the gate disagree while both looked right.
_STAGE = re.search(r"html,body\{width:(\d+)px;height:(\d+)px", CSS)
STAGE_W, STAGE_H = int(_STAGE.group(1)), int(_STAGE.group(2))
_ZONE = re.search(r"\.zone\{[^}]*?top:(\d+)px[^}]*?height:(\d+)px", CSS, re.S)
CARD_ZONE_TOP, CARD_ZONE_HEIGHT = int(_ZONE.group(1)), int(_ZONE.group(2))
# Nothing a card paints belongs below this row: the zone's own bottom edge.
CARD_ZONE_BOTTOM = CARD_ZONE_TOP + CARD_ZONE_HEIGHT
# The page's own paper. assemble.py fades segments in and out of this colour, so
# a theme change that did not reach it would leave assembled films on the old one
# with nothing to say so.
_PAPER = re.search(r"body\{background:#([0-9a-fA-F]{6})", CSS)
PAPER_HEX = _PAPER.group(1).lower()
PAPER_RGB = tuple(int(PAPER_HEX[i:i + 2], 16) for i in (0, 2, 4))
PAPER = "0x" + PAPER_HEX          # the form ffmpeg's color= takes


HEAD_TMPL = """<div class="head"><div class="l">{left}</div><div>{right}</div></div>
<div class="hrule"></div>"""

DEFAULT_HEAD_LEFT = "Structure and Interpretation of Computer Programs (بنية وتفسير برامج الحاسوب)"
DEFAULT_HEAD_RIGHT = "Section by section (فصلًا فصلًا)"

HEAD = HEAD_TMPL.format(left=DEFAULT_HEAD_LEFT, right=DEFAULT_HEAD_RIGHT)



def _require_latin(value, field):
    """A running head with no Latin in it is the bug seen on 1.3: the Arabic-only
    head ships silently because the Arabic renders fine."""
    import re
    if not re.search(r"[A-Za-z]", value or ""):
        raise ValueError(f"{field} has no English: {value!r}. Heads are "
                         f"'English (عربي)'; an Arabic-only head is not allowed.")
    return value


_FIT_CACHE = {}

HEAD_FIT_HTML = """<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8">
<style>%s</style></head><body><div class="stage"><div class="head">
<div class="l"><bdi dir="ltr">%s</bdi></div><div><bdi dir="ltr">%s</bdi></div></div></div>
<script>(function(){
  var head = document.querySelector(".head");
  var left = head.children[0].getBoundingClientRect().width;
  var right = head.children[1].getBoundingClientRect().width;
  document.documentElement.setAttribute("data-fit", JSON.stringify(
    {left: Math.round(left), right: Math.round(right), box: head.clientWidth}));
})();</script></body></html>"""


def fit_head(left, right, start=23, floor=17, gutter=38):
    """The largest head size, from start down to floor, at which both fields fit.

    A long left field used to eat the gutter, and the first fix let it clip instead - which
    deleted words off the frame a viewer reads first. Neither is acceptable, so the type steps
    down until the full string fits beside the right field with the gutter intact, and only a
    string that still does not fit at the floor is shortened, at its colon.

    The fit is measured in the browser that will draw it: a width worked out in Python is an
    estimate, and estimates are what put a 1933px h1 off the edge of a card. One probe per
    distinct pair of head strings, cached, so a book pays for its head once.
    """
    key = (left, right, start, floor, gutter)
    if key in _FIT_CACHE:
        return _FIT_CACHE[key]
    import render  # lazy: render imports this module
    import tempfile
    px = start
    while px >= floor:
        css = CSS.replace("font-size:23px", "font-size:%dpx" % px).replace("gap:38px", "gap:%dpx" % gutter)
        work = tempfile.mkdtemp(prefix="headfit-")
        path = os.path.join(work, "fit.html")
        with open(path, "w", encoding="utf-8") as fh:
            fh.write(HEAD_FIT_HTML % (css, left, right))
        res = render._chrome(["--dump-dom", "--virtual-time-budget=1500",
                              "--window-size=%d,%d" % (1920, 1080), "file://" + path])
        match = re.search(r'data-fit="([^"]*)"', res.stdout)
        if match:
            raw = match.group(1).replace("&quot;", '"')
            try:
                fit = json.loads(raw)
                if fit["left"] + fit["right"] + gutter <= fit["box"]:
                    _FIT_CACHE[key] = px
                    return px
            except ValueError:
                pass
        px -= 1
    _FIT_CACHE[key] = floor
    return floor


def page(body, state, extra="", head_right=DEFAULT_HEAD_RIGHT,
         head_left=DEFAULT_HEAD_LEFT, fonts_href=None):
    """The 1920x1080 stage. state "A" hides .late, state "B" shows it."""
    hide = ".late{visibility:hidden}" if state == "A" else ""
    _require_latin(head_left, "head_left")
    _require_latin(head_right, "head_right")
    # Each head field is Latin-first ("English (عربي)"), and in the page's RTL
    # paragraph a Latin sentence's own punctuation reorders to the wrong end of the
    # line: "What if P equals NP?" renders as "?What if P equals NP" (seen on the
    # render probe, 20 Dec 2026). The isolate makes each field its own left-to-right
    # run, so the mark stays with the sentence that asks the question, and the Arabic
    # parenthetical inside it stays its own right-to-left run.
    # The head steps its type down until both fields fit beside each other with the gutter
    # intact. Clipping was the first fix and it deleted the gloss off ch27's frame; a smaller
    # head keeps every word and is what a reader can still read.
    # A gloss that carries Arabic guillemets renders its closing paren outside them - the
    # bidi run reorders the two pairs and the tail reads \u00ab\u00bb)( - because the guillemets and
    # the bracket around them fall into one run. Each quoted run is isolated instead, so the
    # bracket stays outside the quote and the words are untouched: the fix that worked on the
    # closing note, applied to the head.
    head_left = re.sub(r"\u00ab([^\u00bb]*)", "\u2068\u00ab\\1", head_left) + ""
    head_left = re.sub(r"(\u00ab[^\u2069]*)\u00bb", "\\1\u00bb\u2069", head_left)
    head_right = re.sub(r"\u00ab([^\u00bb]*)", "\u2068\u00ab\\1", head_right)
    head_right = re.sub(r"(\u00ab[^\u2069]*)\u00bb", "\\1\u00bb\u2069", head_right)
    head_px = fit_head(head_left, head_right)
    extra = ".head{font-size:%dpx}" % head_px + (extra or "")
    head = HEAD_TMPL.format(left='<bdi dir="ltr">%s</bdi>' % head_left,
                            right='<bdi dir="ltr">%s</bdi>' % head_right)
    if fonts_href is None:
        import os
        # The self-hosted faces stay in video/ next to the specs they serve;
        # the code lives in scripts/video/. Resolve from the repo root, and let
        # VIDEO_FONTS_CSS override it for a caller that moved the tree.
        fonts_href = os.environ.get("VIDEO_FONTS_CSS") or os.path.join(
            REPO_ROOT, "video", "fonts.css")
    return f"""<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8">
<link rel="stylesheet" href="file://{fonts_href}"><style>{CSS}{extra}{hide}</style></head>
<body><div class="stage">{head}{body}</div></body></html>"""
