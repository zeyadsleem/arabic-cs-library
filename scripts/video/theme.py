# -*- coding: utf-8 -*-
"""Shared look: design tokens, running head, page shell."""

import html as _html
import json
import os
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


# The fallback when the two halves cannot fit side by side even at the floor: the
# book name takes a second line inside its own column and the band grows by one
# line, pushing the rule and the card zone down with it. The chapter head is
# untouched. Every number here is the head's own: 40px is one line at the floor's
# line-height, and the four offsets move the rule, the zone, the section body and
# the rail by the same amount so nothing the card draws moves relative to the head.
HEAD_WRAP_CSS = """
.head{align-items:flex-start}
.head .l{white-space:normal;flex:1 1 auto;min-width:0;line-height:1.45}
.head .gloss{white-space:nowrap}
.head .gloss-atom{white-space:nowrap}
.hrule{top:%(rule)dpx}.zone{top:%(zone)dpx}.cbody{top:%(body)dpx}.rail{top:%(rail)dpx}
"""


def _paren_atoms(text):
    """Every parenthetical pair in the book name, in order."""
    return re.findall(r"\([^()]*\)", text or "")


def _wrap_breaks(left, atoms=False):
    """Every parenthetical pair is one unbreakable atom; breaks fall between atoms.

    A book name is Latin text with Arabic parentheticals. The first cut treated only
    the trailing pair as the gloss, so a name carrying two pairs split the first one
    across a line - the same defect the rule exists to prevent, one pair further in.
    Every pair is an atom now, and the only break points are the ones between atoms.
    """
    parts = re.findall(r"\([^()]*\)|[^()]+", left or "")
    out = []
    for part in parts:
        text = part.strip()
        if not text:
            continue
        if text.startswith("(") and text.endswith(")"):
            out.append('<span class="gloss-atom">%s</span>' % _html.escape(text, quote=False))
        else:
            out.append(_html.escape(text, quote=False))
    return "<wbr>".join(out)


HEAD_TMPL = """<div class="head"><div class="l">{left}</div><div>{right}</div></div>
<div class="hrule"></div>"""

DEFAULT_HEAD_LEFT = "Structure and Interpretation of Computer Programs (بنية وتفسير برامج الحاسوب)"
DEFAULT_HEAD_RIGHT = "Section by section (فصلًا فصلًا)"

HEAD = HEAD_TMPL.format(left=DEFAULT_HEAD_LEFT, right=DEFAULT_HEAD_RIGHT)



# A card makes no chapter claim (main, 21 Dec 2026). The byline rule took the ordinal out of the
# byline; this takes it out of the running head, at the source, so every card built from now on
# comes out without one. The head keeps everything else it carries: a claim followed by a title
# keeps the title, and a head that was nothing but a claim empties and leaves the book name on
# the other side of the band rather than taking the header with it.
CHAPTER_CLAIM = re.compile(r"^(?:Chapter|Lecture|Part|Section|\u0627\u0644\u0641\u0635\u0644|\u0627\u0644\u0645\u062d\u0627\u0636\u0631\u0629|\u0627\u0644\u0642\u0633\u0645|\u0627\u0644\u062c\u0632\u0621)(?![\u0621-\u064A])")
# A bracket that opens with a positional label carries two things: the label and its number,
# and the name that follows. Only the first is a claim. The earlier form removed the whole
# bracket, which on a page titled "Lecture 2: Strings, ... (المحاضرة 2: النصوص، والإدخال/الإخراج،
# والتفرّع)" deleted the translation and left an English-only head on an Arabic card. The
# label and its number go; everything after the colon stays.
ARABIC_CLAIM_PAREN = re.compile(
    r"\s*\(\s*(?:\u0627\u0644\u0641\u0635\u0644|\u0627\u0644\u0645\u062d\u0627\u0636\u0631\u0629|"
    r"\u0627\u0644\u0642\u0633\u0645|\u0627\u0644\u062c\u0632\u0621)\s+[^):]*:\s*")
# A bracket that is only the claim has no name to keep.
ARABIC_CLAIM_ONLY = re.compile(
    r"\s*\(\s*(?:\u0627\u0644\u0641\u0635\u0644|\u0627\u0644\u0645\u062d\u0627\u0636\u0631\u0629|"
    r"\u0627\u0644\u0642\u0633\u0645|\u0627\u0644\u062c\u0632\u0621)\s+[^)]*\)\s*")


# A head can carry a position and nothing else - "Lecture 9 of 16". The label strip below
# keeps whatever follows the label as "the title", which on that head is the fragment "of 16":
# 403 kinney spec heads render as "of 16" that way, and 49 of them are published films waiting
# to be re-cut. The strip exists to remove a claim the card's own headline repeats; where the
# position is the whole head there is nothing to repeat it, so removing it deletes the only copy.
# This pattern is what makes the difference: a remainder that is a position is not a title, and
# a remainder that is nothing at all (a claim-only head) still empties as it always did.
POSITION_ONLY = re.compile(r"^(?:of\s+\d+|\d+)\s*$", re.IGNORECASE)


def without_chapter_number(text, keep_if_empty=False):
    """The same head with its chapter claim removed, and nothing else changed.

    A head that is a position and nothing else - "Lecture 9 of 16" - keeps the position: the
    claim is the head, so there is no title underneath it to keep instead, and a stripped
    "of 16" is a fragment rather than a head.

    `keep_if_empty` is for the surfaces where this string is the only English on the card. A
    closing card whose destination is the next part carries "Part 14" and nothing else, so
    stripping the claim leaves nothing to draw and the card prints a blank line; the caller
    says which surface it is on, and asks for the claim back rather than for a line to
    disappear.
    """
    t = (text or "").strip()
    if not t:
        return t
    original = t
    if "\u00b7" in t:
        first, rest = t.split("\u00b7", 1)
        if CHAPTER_CLAIM.match(first.strip()) and rest.strip():
            return rest.strip()
    # Strip the label inside a bracket first, so its translation survives; then any bracket
    # that was nothing but the claim.
    t = ARABIC_CLAIM_PAREN.sub(" (", t)
    stripped = ARABIC_CLAIM_ONLY.sub(" ", t).strip()
    if stripped != t:
        t = stripped
    m = re.match(r"^(?:Chapter|Lecture|Part|Section)\s+[^\s:\u00b7\u2014-]+[:\u00b7\u2014-]?\s*(.*)$", t)
    if m:
        rest = m.group(1).strip()
        if POSITION_ONLY.match(rest):
            return original
        t = rest
    if keep_if_empty and not t:
        return original
    return t


def _require_latin(value, field):
    """A running head with no Latin in it is the bug seen on 1.3: the Arabic-only
    head ships silently because the Arabic renders fine."""
    import re
    if value and not re.search(r"[A-Za-z]", value):
        raise ValueError(f"{field} has no English: {value!r}. Heads are "
                         f"'English (عربي)'; an Arabic-only head is not allowed.")
    return value


_FIT_CACHE = {}

# The fit page carries the same faces the card carries. Without the stylesheet the
# measurement runs in Chrome's fallback face, and a fallback face is narrower than
# IBM Plex Sans Arabic: on go-tasker part2 the same pair read 837+658 in the fallback
# and 971+787 in the delivered face, 134px apart on the left half alone, so the fit
# chose 23px for a row that could not hold it and the card clipped its own head.
HEAD_FIT_HTML = """<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8">
<link rel="stylesheet" href="file://%s"><style>%s</style></head><body><div class="stage"><div class="head">
<div class="l"><bdi dir="ltr">%s</bdi></div><div><bdi dir="ltr">%s</bdi></div></div></div>
<script>(async function(){
  // fonts.ready resolves as soon as no faces are pending, and a stylesheet that has
  // not been parsed yet has registered none: waiting on the link first, then asking
  // for the two faces at the head's size, is what makes the measurement a measurement
  // of the delivered face rather than of whichever font arrived first.
  var link = document.querySelector('link[rel=stylesheet]');
  if (link && !link.sheet) {
    await new Promise(function(r){ link.addEventListener('load', r); link.addEventListener('error', r); });
  }
  try { await document.fonts.load('500 23px "IBM Plex Sans Arabic"'); } catch (e) {}
  try { await document.fonts.load('500 23px "IBM Plex Mono"'); } catch (e) {}
  try { await document.fonts.ready; } catch (e) {}
  var head = document.querySelector(".head");
  // scrollWidth, not getBoundingClientRect: the left half is a flex item with
  // min-width:0, so the layout clamps its box to whatever space is left and the
  // bounding rect reports the clamp. The content it cannot fit is exactly what
  // scrollWidth measures, and on go-tasker part2 that was 971 in a 903 box while
  // the rect said 903 - a fit that "passed" on a card that clipped.
  var left = head.children[0].scrollWidth;
  var right = head.children[1].scrollWidth;
  var g = head.querySelector(".gloss");
  var glossW = g ? g.scrollWidth : 0;
  var colW = head.children[0].clientWidth;
  var lh = parseFloat(getComputedStyle(head.children[0]).lineHeight) || 0;
  var lines = lh > 0 ? Math.round(head.children[0].scrollHeight / lh) : 1;
  document.documentElement.setAttribute("data-fit", JSON.stringify(
    {left: Math.round(left), right: Math.round(right), box: head.clientWidth,
     lines: lines, lh: Math.round(lh), gloss: Math.round(glossW),
     col: Math.round(colW)}));
})();</script></body></html>"""


def _fonts_href():
    """The stylesheet the card links, so the fit page measures the same faces."""
    return os.environ.get("VIDEO_FONTS_CSS") or os.path.join(REPO_ROOT, "video", "fonts.css")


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
    last = None
    while px >= floor:
        css = CSS.replace("font-size:23px", "font-size:%dpx" % px).replace("gap:38px", "gap:%dpx" % gutter)
        work = tempfile.mkdtemp(prefix="headfit-")
        path = os.path.join(work, "fit.html")
        with open(path, "w", encoding="utf-8") as fh:
            fh.write(HEAD_FIT_HTML % (_fonts_href(), css, left, right))
        res = render._chrome(["--dump-dom", "--virtual-time-budget=1500",
                              "--window-size=%d,%d" % (1920, 1080), "file://" + path])
        match = re.search(r'data-fit="([^"]*)"', res.stdout)
        if match:
            raw = match.group(1).replace("&quot;", '"')
            try:
                fit = json.loads(raw)
                if fit["left"] + fit["right"] + gutter <= fit["box"]:
                    _FIT_CACHE[key] = (px, True, 1, 0, 0, 0)
                    return (px, True, 1, 0, 0, 0)
                last = fit
            except ValueError:
                pass
        px -= 1
    lines = int((last or {}).get("lines") or 1)
    lh = int((last or {}).get("lh") or 0)
    gloss = int((last or {}).get("gloss") or 0)
    col = int((last or {}).get("col") or 0)
    _FIT_CACHE[key] = (floor, False, max(lines, 2), lh, gloss, col)
    return (floor, False, max(lines, 2), lh, gloss, col)


def page(body, state, extra="", head_right=DEFAULT_HEAD_RIGHT,
         head_left=DEFAULT_HEAD_LEFT, fonts_href=None):
    """The 1920x1080 stage. state "A" hides .late, state "B" shows it."""
    hide = ".late{visibility:hidden}" if state == "A" else ""
    head_left = without_chapter_number(head_left)
    head_right = without_chapter_number(head_right)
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
    head_px, head_fits, head_lines, head_lh, gloss_w, col_w = fit_head(head_left, head_right)
    extra = ".head{font-size:%dpx}" % head_px + (extra or "")
    if not head_fits:
        grow = (head_lines - 1) * (head_lh or round(head_px * 1.45))
        extra += HEAD_WRAP_CSS % {"rule": 106 + grow, "zone": 176 + grow,
                                  "body": 196 + grow, "rail": 186 + grow}
        if gloss_w and col_w and gloss_w > col_w:
            pairs = _paren_atoms(head_left)
            if len(pairs) <= 1:
                raise SystemExit(
                    "head: the book name's gloss measures %dpx and its column is %dpx "
                    "at %dpx type, and it is a single parenthetical that cannot be "
                    "broken. The chapter head leaves no room for it; shorten the head "
                    "or the gloss rather than squeezing either."
                    % (gloss_w, col_w, head_px))
            extra += ".head .gloss{white-space:normal}"
            head_left = _wrap_breaks(head_left, atoms=True)
        # The floor is where the type stops being readable. Below it the book name
        # wraps inside its own column and the band grows to hold the second line;
        # the chapter head keeps its set size, because it identifies the film and the
        # book name is context. No two head elements are ever drawn over each other.
        extra += HEAD_WRAP_CSS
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
