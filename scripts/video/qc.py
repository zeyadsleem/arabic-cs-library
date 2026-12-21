# -*- coding: utf-8 -*-
"""Gates. Each one corresponds to a defect the course videos must not ship.

- distorted or clipped text  -> font check + overflow probe, measured on the page
- garbled or clipping audio  -> loudness, true peak, silence, level
- bad cuts                   -> black frames only where a dip is intended
- wrong timing               -> duration match, and every scene start matches its card
- unreadable captions        -> cue order, length, speed, range
"""

from __future__ import annotations

import glob
import json
import os
import re
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import theme                     # noqa: E402
from collections import Counter

FPS_TOLERANCE = 0.05
SSIM_MIN = 0.90
LOUDNESS_TARGET = -16.0
LOUDNESS_TOLERANCE = 1.5
TRUE_PEAK_MAX = -2.0
SILENCE_MAX = 3.0
# The per-file size is reported, never enforced: quality leads, and the number
# we watch is the total. 10 MB is where a lesson is worth mentioning, not where
# it is refused.
PER_FILE_REPORT_BYTES = 10_000_000



def _run(cmd, **kw):
    return subprocess.run(cmd, capture_output=True, text=True, **kw)


def probe(path):
    res = _run(["ffprobe", "-v", "error", "-print_format", "json",
                "-show_format", "-show_streams", path])
    return json.loads(res.stdout or "{}")


def loudness(path):
    res = _run(["ffmpeg", "-v", "info", "-i", path, "-af",
                "loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"])
    tail = res.stderr[res.stderr.rfind("{"):res.stderr.rfind("}") + 1]
    try:
        return json.loads(tail)
    except json.JSONDecodeError:
        return {}


def max_volume(path):
    res = _run(["ffmpeg", "-v", "info", "-i", path, "-af", "volumedetect", "-f", "null", "-"])
    match = re.search(r"max_volume: (-?\d+(?:\.\d+)?) dB", res.stderr)
    return float(match.group(1)) if match else None


def silence_spans(path):
    res = _run(["ffmpeg", "-v", "info", "-i", path, "-af",
                "silencedetect=noise=-45dB:d=1.0", "-f", "null", "-"])
    starts = [float(x) for x in re.findall(r"silence_start: (-?\d+(?:\.\d+)?)", res.stderr)]
    ends = [float(x) for x in re.findall(r"silence_end: (-?\d+(?:\.\d+)?)", res.stderr)]
    return list(zip(starts, ends))


def black_spans(path):
    res = _run(["ffmpeg", "-v", "info", "-i", path, "-vf",
                "blackdetect=d=0.05:pix_th=0.10", "-f", "null", "-"])
    return [(float(a), float(b)) for a, b in
            re.findall(r"black_start:(\d+(?:\.\d+)?) black_end:(\d+(?:\.\d+)?)", res.stderr)]


def frame_ssim(video, at, expected_png, workdir):
    frame = os.path.join(workdir, "qc-frame.png")
    _run(["ffmpeg", "-y", "-v", "error", "-ss", f"{at:.3f}", "-i", video,
          "-frames:v", "1", frame])
    res = _run(["ffmpeg", "-v", "info", "-i", frame, "-i", expected_png,
                "-filter_complex", "[0:v]scale=1920:1080,format=rgb24[a];"
                                   "[1:v]scale=1920:1080,format=rgb24[b];[a][b]ssim",
                "-f", "null", "-"])
    match = re.search(r"All:(\d+\.\d+)", res.stderr)
    return float(match.group(1)) if match else 0.0


def poster_stddev(jpg, w=32, h=18):
    """Luma spread of a downscaled copy, in bytes. This ffmpeg build does not
    emit YSTD from signalstats, so the pixels are read directly: a flat or black
    frame lands near 0, a real card lands far above it."""
    res = subprocess.run(["ffmpeg", "-v", "error", "-i", jpg, "-vf",
                          f"format=gray,scale={w}:{h}", "-f", "rawvideo", "-"],
                         capture_output=True)
    data = res.stdout
    if not data:
        return 0.0
    mean = sum(data) / len(data)
    var = sum((b - mean) ** 2 for b in data) / len(data)
    return var ** 0.5


BOX_DRAWING = {chr(c) for c in range(0x2500, 0x2580)}   # light, heavy and double rules, plus the diagonals


DIGIT_RUN = re.compile(r"\d+")
# "3.11" is one number, not two: collapse a decimal before counting runs, so a
# version or a measurement in an item does not read as reordering.
DECIMAL = re.compile(r"\d+[.,]\d+")


# A comma or a full stop with no space around it keeps two digit runs in one
# number sequence ("3.11", "0,0", "٢.٢.١"), which the bidi algorithm keeps LTR.
# A space or an operator between them breaks that chain, and the pair then takes
# the paragraph direction and swaps.
# "+" and "-" between two numbers with no space are part of one number
# sequence too ("1,-1", "٢+٢"), which the bidi algorithm keeps together.
CS_ONLY = set(".,:\u060c\u066b\u066c+-")   # . , : ، ٫ ٬ + -
# A hyphen or dash between two digit runs is a range, and this Chromium reverses
# it inside an RTL paragraph: "10-20" renders as "20-10", "15-40" as "40-15".
# Measured on rendered pixels; the comma form ("299,792,458") stays in order.
RANGE_DASHES = {"-", "\u2013", "\u2014"}


def _flipping_numbers(text):
    """The pair that swaps, or None. Narrow on purpose: a rule that fires on any
    two numbers would flag 'Python 3.11' and 'gcd(18, 24) = 6', which render fine
    because the Latin letters around them start a run that esc_mixed isolates."""
    runs = [(m.start(), m.end()) for m in DIGIT_RUN.finditer(text)]
    for (s1, e1), (s2, e2) in zip(runs, runs[1:]):
        gap = text[e1:s2]
        if any(ch.isalpha() for ch in gap):
            continue        # a word between them keeps the runs in order
        if gap.strip() in RANGE_DASHES:
            # A range. Fails loudly rather than shipping a reversed number: write
            # it with a word between the numbers ("بين 200 و300") or a comma.
            return text[s1:e2]
        if gap and all(ch in CS_ONLY for ch in gap):
            continue        # one number sequence, not two numbers
        back = s1 - 1
        while back >= 0 and (text[back].isdigit() or not text[back].isalnum()):
            back -= 1
        if back >= 0 and text[back].isascii() and text[back].isalpha():
            continue        # inside a Latin run, which is isolated and safe
        return text[s1:s2]
    return None


LATIN_RUN = re.compile(r"[A-Za-z][A-Za-z0-9_'’-]*")
ARABIC_RUN = re.compile(r"[؀-ۿ]+")

# An Arabic letter with a Latin letter straight after it. The waw proclitic is
# the common case ("وhono/adapter"): its final form touches the token and reads
# as a Latin letter, so the item shows "hono/adapterg". A space is enough.
#
# The tatweel (U+0640) is excluded on purpose. "بـJavaScript" is the page's own
# convention: the tatweel is what keeps the ب connected when a Latin glyph
# follows, and a worker's poster carrying it reads correctly on the frame. Only a
# bare Arabic letter with nothing between it and the token loses its joining form.
GLUED_LATIN = re.compile(r"[\u0600-\u063F\u0641-\u06FF](?=[A-Za-z])")
TICK = "`"


def _latin_runs_swapping(text):
    """Two Latin runs with no Arabic between them swap places in an RTL
    paragraph: an item reading 'order by' renders 'by order'. esc_mixed isolates
    each run in bdi dir=ltr, but the order of the isolated runs still follows the
    paragraph, so nothing inside a run can save it."""
    runs = list(LATIN_RUN.finditer(text))
    if len(runs) < 2:
        return None
    for a, b in zip(runs, runs[1:]):
        gap = text[a.end():b.start()]
        # A space alone means two words. Punctuation with no space ("p(n)",
        # "x/g", "f(x)") means one expression, which renders in order.
        if gap.strip() or not gap:
            continue
        if not ARABIC_RUN.search(gap):
            return text[a.start():b.end()]
    return None


def _range_swapping(text):
    """A digit-dash-digit range, which reverses inside an RTL paragraph."""
    for m in re.finditer(r"\d+\s*[-\u2013\u2014]\s*\d+", text):
        return m.group(0)
    return None


def _is_arabic(ch):
    return "\u0600" <= ch <= "\u06FF"


def gate_text(spec):
    """Defects that are visible in the spec's own text, before any pixels.

    Three shapes reached real specs and were caught by eye, not by the gates:

    - IBM Plex Mono has no box-drawing glyphs, so a tree drawn with \u251c\u2500
      renders as "|" and "=" and reads as a typo. Draw the tree with indentation.
    - An item where an Arabic letter touches a Latin token ("\u0648safeParse",
      and the same glue anywhere in the sentence, not only at the start) draws
      the waw's final form against the token, so "hono/adapter" reads
      "hono/adapterg".
    - A backtick in an item is not markdown: the card prints the tick.
    - A "?" in a bilingual running head reorders to the wrong end of the line.
    """
    problems = []
    for scene in spec.get("scenes", []):
        sid = scene.get("id", "?")
        for line in str(scene.get("code") or "").splitlines():
            bad = sorted({ch for ch in line if ch in BOX_DRAWING})
            if bad:
                problems.append(
                    f"{sid}: code card uses box-drawing {''.join(bad)!r} in "
                    f"{line.strip()!r}; IBM Plex Mono has no glyph for it and "
                    f"renders | and = instead. Draw the tree with indentation, "
                    f"or spell the branch out in words.")
        # A card's title goes through esc_mixed too, so it can carry the same
        # defects: "x داخل وx خارج" shipped on a lecture-08 headline because this
        # loop only looked at items. Titles are checked with the same rules.
        fields = ([("title", scene.get("title"))] if scene.get("title") else [])
        fields += [("item", i) for i in (scene.get("items") or [])]
        for kind, value in fields:
            text = str(value).strip()
            glue = GLUED_LATIN.search(text)
            if glue:
                i = glue.start()
                problems.append(
                    f"{sid}: {kind} {text!r} glues Arabic {text[i]!r} to Latin "
                    f"{text[i + 1]!r}; the Arabic letter touches the token and "
                    f"reads as part of it, so 'hono/adapter' shows as "
                    f"'hono/adapterg'. Put a space between them.")
            if TICK in text:
                problems.append(
                    f"{sid}: {kind} {text!r} has a backtick; card text is not "
                    f"markdown, so the tick prints. Write the token without "
                    f"backticks.")
            if kind != "item":
                # The glue and the backtick are context-free: they look wrong
                # wherever they sit. The reordering rules below are not. A title
                # that ends in two Latin words renders in order, because the
                # Latin runs are adjacent at the end of the line and bidi treats
                # them as one run: "مقدمة إلى TanStack Form" was measured on
                # rendered pixels and reads correctly, so firing on it would be a
                # false positive that costs a rebuild.
                continue
            # Two more shapes the worker found by eye on rendered frames, both of
            # them bidi reordering that no pixel check can see.
            if any(ch in text for ch in "<>"):
                problems.append(
                    f"{sid}: {kind} {text!r} has an angle bracket outside a code card; "
                    f"bidi leaves it in the RTL paragraph, so the item reorders to "
                    f"'clause> WHERE table> FROM'. Put the snippet in the card's code "
                    f"block, or write it in words.")
            swapping = _latin_runs_swapping(text)
            if swapping:
                problems.append(
                    f"{sid}: {kind} {text!r} runs two Latin phrases with no Arabic "
                    f"between them ({swapping!r}); the paragraph direction orders "
                    f"them, so 'order by' reads 'by order'. Put an Arabic word "
                    f"between them, or make the item one phrase.")
            flipped = _flipping_numbers(text)
            if flipped:
                if re.search(r"\d\s*[-\u2013\u2014]\s*\d", flipped):
                    problems.append(
                        f"{sid}: {kind} {text!r} has a number range ({flipped!r}); this "
                        f"Chromium reverses it in an RTL paragraph, so '10-20' reads "
                        f"'20-10'. Put a word between the numbers ('بين 10 و20'), or "
                        f"write it with a comma ('10، 20').")
                else:
                    problems.append(
                        f"{sid}: {kind} {text!r} has numbers separated only by punctuation "
                        f"({flipped!r}); digits are not isolated in an Arabic run, so the "
                        f"pair swaps, '51 / 2' reading '2 / 51'. Put a word between them, "
                        f"or move the arithmetic into the code block.")
        # Only items and a section card's title go through esc_mixed, which is
        # what wraps each Latin token in its own bdi and lets two adjacent ones
        # swap. title_en, kicker_en, the running head, notes and code captions
        # are plain-escaped and read in order, so scanning them would fire on
        # every English label in the library.
        if scene.get("template") == "section":
            swapping = _latin_runs_swapping(str(scene.get("title") or ""))
            if swapping:
                problems.append(
                    f"{sid}: section title {scene.get('title')!r} runs two Latin "
                    f"phrases with no Arabic between them ({swapping!r}); the card "
                    f"renders them in paragraph order, so 'order by' reads "
                    f"'by order'. Put an Arabic word between them, or use one "
                    f"phrase.")
    # A '?' in a running head used to be refused outright, because in the page's RTL
    # paragraph a Latin sentence's own mark reordered to the wrong end of the line:
    # "What if P equals NP?" rendered as "?What if P equals NP". The fix is in the
    # renderer, not the text - each head field is now its own left-to-right isolate
    # (theme.page) - so the mark stays with the sentence that asks the question and a
    # title keeps the punctuation its source has (main, 20 Dec 2026).

    return problems


def gate_closing_bilingual(spec):
    """A closing card must carry its English title when its siblings do.

    The closing template rendered the eyebrow in both languages (التالي · Next)
    but had no line for title_en at all, so every closing card in the library
    read Arabic-only while the takeaway and section cards above it carried the
    English. The template now draws the line; this gate makes sure the spec
    supplies it, so the card cannot go back to a missing line.

    A lesson with no English anywhere is left alone: an Arabic-only course is a
    choice, a half-bilingual card is a defect.
    """
    scenes = spec.get("scenes") or []
    bilingual = any((scene.get("title_en") or "").strip() for scene in scenes)
    if not bilingual:
        return []
    problems = []
    for scene in scenes:
        if scene.get("template") != "closing":
            continue
        if (scene.get("title_en") or "").strip():
            continue
        if scene.get("single_line"):
            # main, 14 Dec: the spec describes the artifact. A served card that
            # prints one line sets single_line and an empty title_en, and this
            # rule does not apply to it. Without the flag the rule stands, so a
            # card that really lost its English line still fails.
            continue
        problems.append(
            f"{scene.get('id', '?')}: closing card {scene.get('title')!r} has no "
            f"title_en while the lesson's other cards carry one, so the last card "
            f"reads Arabic-only. Add the English for the line the card prints.")
    return problems


CLOSING_CARD_REBUILDS = "video/closing-card-rebuilds.tsv"


def load_closing_rebuilds(path=CLOSING_CARD_REBUILDS):
    """The card-side rebuild queue: {(spec path, scene id): reason}.

    gate_closing_bilingual reports one thing that is really two. When a spec disagrees
    with the card that was delivered, the spec is wrong and the fix belongs in the spec.
    When the delivered card lacks a line the current template draws, the spec is right
    and the card is old, and that is a rebuild rather than a defect in the tree - so it
    is queued here and reported, not failed. A gate that goes red for something already
    decided is the gate somebody switches off. (main, 14 Dec 15:52)
    """
    rows, bad = {}, []
    try:
        with open(path, encoding="utf-8") as f:
            text = f.read().split("\n")
    except OSError:
        return rows, bad
    for n, row in enumerate(text, 1):
        if not row.strip() or row.lstrip().startswith("#"):
            continue
        cols = row.split("\t")
        if len(cols) < 3 or not cols[2].strip():
            bad.append(f"{path}:{n}: a row needs a spec path, a scene id and a reason")
            continue
        rows[(cols[0].strip(), cols[1].strip())] = cols[2].strip()
    return rows, bad


def gate_closing_bilingual_split(spec, spec_path=None, rebuilds=None):
    """(spec defects, queued card rebuilds) from the bilingual closing-card gate."""
    problems = gate_closing_bilingual(spec)
    if rebuilds is None:
        return problems, []
    defects, queued = [], []
    for problem in problems:
        scene = problem.split(":", 1)[0].strip()
        reason = rebuilds.get((spec_path, scene))
        if reason:
            queued.append(f"{scene}: closing card queued for rebuild ({reason})")
        else:
            defects.append(problem)
    return defects, queued


def _closing_line_key(text):
    """The comparison key for a closing card's two lines.

    Surrounding space, runs of internal space and case are the ways a near-copy
    sneaks past an exact match, so all three are normalised away before the two
    lines are compared.
    """
    return " ".join((text or "").split()).casefold()


_ARABIC_LETTER = re.compile("[\u0621-\u064a]")


def printed_arabic_half(title):
    """The Arabic half of a page's own printed title, or "" when it has none."""
    _latin, arabic = split_page_title(title or "")
    return (arabic or "").strip()

# Punctuation inside a name is not the name: a page printing "التوسّع - بناء القشرة"
# and a card printing "التوسّع: بناء القشرة" say the same thing, and a page printing
# "ما الخلفية، وكيف يصل إليها الطلب" is not a different page from a card that drops
# the comma. Folded to space before the page comparison, so this check fails on words
# and never on punctuation.
_NAME_PUNCT = re.compile("[\u060c\u061b\u061f:\-\",()\[\]\u2013\u2014\u00b7.,]+")

# The ordinal a page prints in front of its own name. It is the page's own chrome, not
# part of the name a card carries: ostep titles read "الفصل 30: المتغيّرات الشرطية" and
# the card handing forward to it prints المتغيّرات الشرطية. Dropped before the page
# comparison, so a correct card is not failed for leaving out a chapter number.
_PAGE_ORDINAL = re.compile(
    "^\s*(?:الفصل|المحاضرة|الدرس|الجزء|القسم|الوحدة|الباب)\s*[\d\u0660-\u0669]+\s*[:\uff1a.\u060c,\-]?\s*")


def _fold_name(text):
    """A name with its punctuation folded away, for comparing two printings of it."""
    t = _closing_line_key(str(text or "").replace("`", ""))
    return " ".join(_NAME_PUNCT.sub(" ", t).split())


def _page_name_forms(page_title):
    """Every form of the page's own printed Arabic that a card may legitimately print.

    The whole printed half, the Arabic name inside a bracket that repeats the Latin
    first, and either of those with the page's own leading ordinal dropped.
    """
    half = printed_arabic_half(page_title)
    if not half and _has_arabic(page_title or ""):
        # A page whose title is Arabic with no Latin half in front of it prints Arabic
        # of its own just as plainly as one written "Latin (Arabic)". split_page_title
        # only reads the bracketed half, so without this such a page was treated as
        # having no Arabic and its card was judged by the row's label instead.
        half = (page_title or "").strip()
    if not half:
        return [], ""
    forms = [half]
    name = arabic_name_in_half(half)
    if name:
        forms.append(name)
    m = _PAGE_ORDINAL.match(half)
    if m:
        rest = half[m.end():].strip()
        if rest:
            forms.append(rest)
            inner = arabic_name_in_half(rest)
            if inner:
                forms.append(inner)
    return forms, half


# The words a label may open with as chrome. A closed list on purpose: an open-ended
# strip will eventually eat a real word, and a gate that goes green on a card it did not
# really match is worse than one that is noisy.
LABEL_CHROME_WORDS = ("الفيديو", "المحاضرة", "الحلقة", "الفصل", "الجزء", "الباب")


def label_parts(label):
    return [p.strip() for p in " ".join((label or "").split()).split("·")]


def label_name(label):
    """A video label without its ordinal chrome: "الفيديو الرابع · المجموعات" -> "المجموعات".

    A label is chrome plus name, and the chrome is what the byline carries. A closing
    card's title is a headline, so it prints the name and never the ordinal - main ruled
    on 14 Dec that forcing a title to be label-form would flatten the cards into the
    bylines. The chrome can run to more than one segment: mathematics-for-cs labels read
    "الفصل الأول · الجزء الثاني · المقولات", where both leading segments are chrome.

    Only the words in LABEL_CHROME_WORDS count as chrome. A title that legitimately
    begins with one of them keeps it, because the strip never reaches a segment that is
    the name.
    """
    parts = label_parts(label)
    while len(parts) > 1 and parts[0].split(" ")[0] in LABEL_CHROME_WORDS:
        parts.pop(0)
    return " · ".join(p for p in parts if p).strip()


def label_chrome_unknown(label):
    """The first word of a label that opens with a single word that is not known chrome.

    "الدرس الأول · المجموعات" is the case: if الدرس is chrome the list needs it, and if it
    is part of the name the card should print it. Either way a person has to look, so the
    gate says the word rather than guessing which it is.
    """
    parts = label_parts(label)
    if len(parts) < 2:
        return ""
    first = parts[0].split(" ")[0]
    if first in LABEL_CHROME_WORDS:
        return ""
    if len(parts[0].split(" ")) > 2:
        return ""
    return first


_ARABIC_ANYWHERE = re.compile("[\u0621-\u064a]")


def arabic_name_in_half(half):
    """The Arabic NAME inside a printed half, with the Latin run in front of it dropped.

    Part of the library prints the destination's name twice inside its own bracket:
    "Visual Studio Code (Visual Studio Code: محرّر الشيفرة)", where the bracket repeats
    the Latin name and then gives the Arabic one. A card naming that page prints the
    Arabic name, not the whole bracket, and main ruled on 14 Dec that the name is what
    it must print.

    So a printed half that opens with a Latin run has two acceptable Arabic lines: the
    whole half, and the name after the Latin run. A half that opens with Arabic has one,
    because there is no Latin run to drop.
    """
    text = (half or "").strip()
    m = _ARABIC_ANYWHERE.search(text)
    if not m or m.start() == 0:
        return ""
    name = text[m.start():].strip()
    return name if name and name != text else ""


def _is_contiguous_run(card, haystack):
    """Whether the card's text is a contiguous run of whole words inside haystack.

    Main's rule of 14 Dec: a closing card may print a contiguous run of its
    destination's own name, not only the whole string, because a shorter name is
    what the destination's own card would print. A run is whole words in order
    with nothing skipped in the middle: the shorter name is a run of the longer
    one, and a line that skips the words between is a run of nothing.
    """
    needle = _closing_line_key(card).split()
    hay = _closing_line_key(haystack).split()
    if not needle or not hay or len(needle) > len(hay):
        return False
    for i in range(len(hay) - len(needle) + 1):
        if hay[i:i + len(needle)] == needle:
            return True
    return False


def _shorter_string_rivals(card, book_names):
    """The other pages in the same book whose own name carries this shorter string.

    A shortening is only safe while it points at one page. The moment a second page
    in the same book carries the same string, the card has two possible
    destinations and the gate fails rather than guessing which one the reader will
    land on.
    """
    return [name for name in (book_names or []) if name and _is_contiguous_run(card, name)]


_GLUED_WAW = re.compile(r"\u0648(?=[A-Za-z`])")

# Cards accepted because their destination's own name cannot be reproduced
# verbatim: (card Arabic line, destination's printed title).
LEAD_TWO_SHAPES = []

# Cards whose destination prints no Arabic to judge them by: (card Arabic line,
# destination's printed title, the row's label). Report-only, so the number stays
# visible instead of the gate silently passing what it cannot read.
LEAD_NO_PAGE_ARABIC = []


def _needs_two_shapes(title):
    """True when the destination's own name cannot be printed verbatim by a card.

    Two shapes make a name impossible to reproduce under the text gates: a waw glued
    straight to a Latin token, and a code identifier in backticks. One gate refuses a
    waw set against a Latin token; another asks the card to carry the destination's
    name word for word. Where the destination itself has that shape, no card can
    satisfy both, so the exactness rule stands aside for these pages and the case is
    reported as a lead instead of a failure.
    """
    t = str(title or "")
    return "`" in t or bool(_GLUED_WAW.search(t))


def _latin_run_of(card_latin, title):
    """True when the card's Latin line is a contiguous token run of the title's Latin."""
    def toks(t):
        return [w.lower() for w in re.findall(r"[A-Za-z][A-Za-z0-9._-]*", str(t or ""))]
    needle, hay = toks(card_latin), toks(title)
    if not needle or not hay or len(needle) > len(hay):
        return False
    for i in range(len(hay) - len(needle) + 1):
        if hay[i:i + len(needle)] == needle:
            return True
    return False


def _closing_distinct_case(card_title, card_title_en, page_title, label=None,
                            book_names=None, book="", single_line=False):
    """Whether one card passes, from its two lines and its destination's own name.

    Main's rule of 14 Dec 2026, and the one this gate runs on: the destination PAGE is
    the card's only source of truth. The card makes a claim about a page, so it is
    judged against that page's own printed Arabic - the whole half, the Arabic name
    inside its bracket, either of those with the page's leading ordinal dropped, or a
    contiguous run of one of them. The row's video label has no authority over the
    card: where a label disagrees with its page, the label is the artefact at fault and
    is failed under its own check name (gate_label_defects), never the card.

    The row's label is not read at all. main, 20 Dec 2026: "A card is owned by the
    page. A label is owned by the page." A card whose destination prints no Arabic -
    an off-site url, a page missing from disk, or a Latin-only title - is therefore
    reported as a lead instead of judged against the label, because a label used as a
    card's authority is one artefact standing in for another's owner.

    A destination that prints no Arabic at all has no name to carry, so the card prints
    that name in both lines, which is the one case where the two lines may match.
    """
    latin, arabic = (card_title_en or "").strip(), (card_title or "").strip()
    if not arabic:
        return True, ""
    if not latin and not single_line:
        return True, ""
    printed = (page_title or "").strip()
    half = printed_arabic_half(printed)
    label = (label or "").strip()

    # A name that carries a code identifier in backticks names the same page as one
    # that does not: the backticks are markup, not part of the name.
    def _k(t):
        return _closing_line_key(str(t or "").replace("`", ""))

    # The page first: a card that prints its destination's own Arabic passes whatever
    # its row's label says, because the page is the authority.
    forms, _half = _page_name_forms(printed)
    if forms:
        folded = _fold_name(arabic)
        if any(folded == _fold_name(f) for f in forms):
            if not single_line and _k(latin) == _k(arabic) and _has_arabic(half):
                return False, (
                    f"prints the same text in both lines ({arabic!r}) and its destination page "
                    f"prints Arabic of its own")
            return True, ""
        for f in forms:
            if _is_contiguous_run(arabic, f):
                rivals = _shorter_string_rivals(arabic, book_names)
                if rivals:
                    shown = ", ".join(repr(r) for r in sorted(rivals)[:3])
                    return False, (
                        f"prints {arabic!r}, which is a contiguous run of its destination page's "
                        f"own name, but {len(rivals)} other page(s) in {book or 'this book'} carry "
                        f"that same string ({shown}), so the shortening is ambiguous within the book")
                if not single_line and _k(latin) == _k(arabic) and _has_arabic(half):
                    return False, (
                        f"prints the same text in both lines ({arabic!r}) and its destination page "
                        f"prints Arabic of its own")
                return True, ""
        if _needs_two_shapes(printed) and _latin_run_of(latin, printed):
            LEAD_TWO_SHAPES.append((arabic, printed))
            return True, ""
        return False, (
            f"prints {arabic!r} where its destination page prints {half!r}; the Arabic line "
            f"carries the page's own Arabic, whole or as a contiguous run of it")

    # No page-side Arabic to judge the card by: an off-site url, a destination missing
    # from disk, or a page whose title prints Latin only. The row's video label is not a
    # substitute authority (main, 20 Dec 2026), so the card is reported as a lead.
    LEAD_NO_PAGE_ARABIC.append((arabic, printed, label))
    return True, ""


# Four cards whose verdict is known by hand. The checker refuses to run until all
# four come back right: a rule that lives only in a note is enforced nowhere, and
# this one has cost four round trips in a day.
_CLOSING_DISTINCT_FIXTURES = [
    # a label exists: the label is the authority
    ("DevOps - متقدّم", "DevOps", "DevOps - Advanced (DevOps - متقدّم)", "DevOps - متقدّم", True,
     "the destination's video label, verbatim"),
    # main's ruling of 14 Dec 2026: the page is the authority, so a card printing the
    # page's own name passes even where the row's label reads differently. The label is
    # failed under its own check name instead (gate_label_defects).
    ("DevOps - متقدّم", "DevOps", "DevOps - Advanced (DevOps - متقدّم)", "DevOps", True,
     "a label exists and the card prints the page's name, which is now the authority"),
    # no label: the page's printed Arabic is the fallback
    ("DevOps - متقدّم", "DevOps", "DevOps - Advanced (DevOps - متقدّم)", None, True,
     "no label, so the page's printed half is the fallback"),
    ("DevOps", "DevOps", "DevOps - Advanced (DevOps - متقدّم)", None, False,
     "no label, and the Arabic line merely repeats the Latin"),
    ("محرّر الشيفرة", "Visual Studio Code",
     "Visual Studio Code (Visual Studio Code: محرّر الشيفرة)", None, True,
     "no label, the Arabic NAME inside the bracket"),
    ("محرّر", "Visual Studio Code",
     "Visual Studio Code (Visual Studio Code: محرّر الشيفرة)", None, True,
     "no label, a contiguous run of the page's own name is a legal shortening"),
    ("محرّر", "Visual Studio Code",
     "Visual Studio Code (Visual Studio Code: محرّر الشيفرة)", None, False,
     "a page-side shortening that two pages of the book could answer fails as ambiguous",
     ["محرّر الشيفرة", "محرّر النصوص"]),
    ("من السؤال إلى البيانات", "From the question to the data", "", "الفيديو الرابع · من السؤال إلى البيانات", True,
     "a label's ordinal is chrome and the title prints the name"),
    ("الحلقة المفقودة", "The missing loop", "", "الفيديو الثالث · الحلقة المفقودة", True,
     "a title that legitimately begins with a chrome word keeps it"),
    # main's rule of 20 Dec 2026: the page owns the card and the page owns the label,
    # so a label that disagrees with a page printing Arabic cannot rescue a card that
    # names something else. The label is failed by gate_label_defects instead.
    ("تصميم REST", "REST design",
     "تصميم الواجهة: لماذا يبدأ كل شيء من هنا",
     "الفيديو الحادي عشر · تصميم REST", False,
     "a label that disagrees with a page printing Arabic does not rescue the card"),
    ("المجموعات", "Sets", "", "الدرس الأول · المجموعات", True,
     "a destination that prints no Arabic is a lead, not a label judgement"),
    ("API", "API", "API", None, True, "no label, a destination that prints no Arabic at all"),
    ("التشغيل الآلي", "DevOps", "DevOps - Advanced (DevOps - متقدّم)", None, False,
     "no label, Arabic line invented"),
    # main's rule of 14 Dec: a contiguous run of the destination's own name is a
    # legal shortening, and only while it points at one page in the book
    ("\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064a \u0628\u0644\u063a\u0629 Python",
     "AI Fundamentals with Python",
     "AI Fundamentals with Python (\u0623\u0633\u0627\u0633\u064a\u0627\u062a \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064a \u0628\u0644\u063a\u0629 Python)",
     "\u0627\u0644\u0641\u064a\u062f\u064a\u0648 \u0627\u0644\u0633\u0627\u0628\u0639 \u00b7 \u0623\u0633\u0627\u0633\u064a\u0627\u062a \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064a \u0628\u0644\u063a\u0629 Python",
     True, "a contiguous run of the destination's label, unambiguous in its book", []),
    ("\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064a \u0628\u0644\u063a\u0629 Python",
     "AI Fundamentals with Python",
     "AI Fundamentals with Python (\u0623\u0633\u0627\u0633\u064a\u0627\u062a \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064a \u0628\u0644\u063a\u0629 Python)",
     "\u0627\u0644\u0641\u064a\u062f\u064a\u0648 \u0627\u0644\u0633\u0627\u0628\u0639 \u00b7 \u0623\u0633\u0627\u0633\u064a\u0627\u062a \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064a \u0628\u0644\u063a\u0629 Python",
     False, "the same shorter string on another page of the book fails as ambiguous",
     ["\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064a \u0628\u0644\u063a\u0629 Python"]),
    ("\u0627\u0644\u062a\u0639\u0644\u0651\u0645 \u0627\u0644\u0639\u0645\u064a\u0642", "AI Fundamentals with Python",
     "AI Fundamentals with Python (\u0623\u0633\u0627\u0633\u064a\u0627\u062a \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064a \u0628\u0644\u063a\u0629 Python)",
     "\u0627\u0644\u0641\u064a\u062f\u064a\u0648 \u0627\u0644\u0633\u0627\u0628\u0639 \u00b7 \u0623\u0633\u0627\u0633\u064a\u0627\u062a \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064a \u0628\u0644\u063a\u0629 Python",
     False, "words skipped in the middle are not a contiguous run", []),
    # a one-line card (main, 14 Dec): no Latin line, so the both-lines rule is
    # exempt, and the Arabic line is still judged against the destination's label
    ("\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064a \u0628\u0644\u063a\u0629 Python", "",
     "AI Fundamentals with Python (\u0623\u0633\u0627\u0633\u064a\u0627\u062a \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064a \u0628\u0644\u063a\u0629 Python)",
     "\u0627\u0644\u0641\u064a\u062f\u064a\u0648 \u0627\u0644\u0633\u0627\u0628\u0639 \u00b7 \u0623\u0633\u0627\u0633\u064a\u0627\u062a \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064a \u0628\u0644\u063a\u0629 Python",
     True, "a one-line card still passes on a legal shortening", [], True),
    ("\u0627\u0644\u062a\u0639\u0644\u0651\u0645 \u0627\u0644\u0639\u0645\u064a\u0642", "",
     "AI Fundamentals with Python (\u0623\u0633\u0627\u0633\u064a\u0627\u062a \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064a \u0628\u0644\u063a\u0629 Python)",
     "\u0627\u0644\u0641\u064a\u062f\u064a\u0648 \u0627\u0644\u0633\u0627\u0628\u0639 \u00b7 \u0623\u0633\u0627\u0633\u064a\u0627\u062a \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064a \u0628\u0644\u063a\u0629 Python",
     False, "a one-line card is still judged, so an unrelated name fails", [], True),
]


_SELF_TEST_ANNOUNCED = []


def _closing_distinct_self_test():
    # The gate is called once per spec, so the fixtures are announced once per run
    # rather than once per spec; the check itself still runs every call.
    announce = not _SELF_TEST_ANNOUNCED
    _SELF_TEST_ANNOUNCED.append(True)
    bad = []
    for fixture in _CLOSING_DISTINCT_FIXTURES:
        card, latin, page, label, want, what = fixture[:6]
        book_names = fixture[6] if len(fixture) > 6 else None
        single_line = fixture[7] if len(fixture) > 7 else False
        got, why = _closing_distinct_case(card, latin, page, label,
                                         book_names=book_names, book="kinney",
                                         single_line=single_line)
        verdict = "pass" if want else "fail"
        if got != want:
            bad.append(f"{what}: wanted {verdict}, got {'pass' if got else 'fail'}")
        elif announce:
            print(f"fixture ok   {verdict:4s}  {what}", file=sys.stderr)
    if bad:
        raise SystemExit(
            "gate_closing_distinct refuses to run: its own fixtures disagree with it."
            + "".join(chr(10) + "  " + b for b in bad))
    return True


CLOSING_KNOWN_FAILURES = "video/closing-card-known-failures.tsv"
# Every listed failure this run actually saw. check_spec prints it, so the number
# main watches moves (155, then 150) instead of the gate only saying "pass".
CLOSING_KNOWN_SEEN = []


def load_closing_known(path=CLOSING_KNOWN_FAILURES):
    """The recorded backlog: {(spec path, scene id): reason}.

    A gate that fails on a third of the library is a gate somebody switches off, so
    this one ships with the cards it fails on today written down by path and scene,
    green on the current tree and firing on anything that is not on the list. The
    list is the backlog and it shrinks: a row whose card now passes is reported as
    stale, so the fix and the row come out in the same commit. A row is added only
    with a reason on it, so a new defect cannot be laundered in by appending a path.
    """
    known, bad = {}, []
    try:
        rows = open(path, encoding="utf-8").read().split("\n")
    except OSError:
        return known, bad
    for n, row in enumerate(rows, 1):
        if not row.strip() or row.lstrip().startswith("#"):
            continue
        cols = row.split("\t")
        if len(cols) < 3:
            bad.append(f"{path}:{n}: a row needs at least path, scene and a reason")
            continue
        spec_path, scene_id, reason = cols[0].strip(), cols[1].strip(), cols[-1].strip()
        if not reason:
            bad.append(f"{path}:{n}: {spec_path} {scene_id} is listed with no reason")
            continue
        known[(spec_path, scene_id)] = reason
    return known, bad


def gate_closing_distinct(spec, page_titles=None, known=None, spec_path=None, labels=None):
    """A closing card's Arabic line must be its destination's printed Arabic half.

    A closing card carries the next page's name twice: the Latin line keeps the
    scheme or feature name, the Arabic line carries the Arabic title of the page
    it points at. The RSA card shipped with both lines reading "RSA", because the
    Latin name was pasted into the field the Arabic title belongs in, and every
    gate passed: each line was individually present and individually correct.

    The rule is now the page's own words rather than merely "not the same": the
    Arabic line is the destination's printed Arabic half verbatim, so a line that
    is invented, or that only repeats the Latin, fails even though it is present
    and well formed. A destination whose printed title has no Arabic in it has no
    half to print, and there the card prints that title, which is the one case
    where the two lines may match. (main, 14 Dec 14:26 and 14:27)

    Only closing cards are checked; opening and body cards legitimately draw the
    same title in both scripts. Whether the Arabic line is good Arabic stays a
    human read.
    """
    _closing_distinct_self_test()
    problems = []
    for scene in spec.get("scenes") or []:
        if scene.get("template") != "closing":
            continue
        latin = (scene.get("title_en") or "").strip()
        arabic = (scene.get("title") or "").strip()
        key = page_key(scene.get("url"))
        page_title = page_titles.get(key) if (page_titles is not None and key) else None
        same = bool(latin and arabic and _closing_line_key(latin) == _closing_line_key(arabic))
        if page_titles is None:
            # No page evidence in hand: the only thing this gate can judge is that the
            # two lines differ. The verbatim rule needs the destination's own printed
            # title and stays silent without it.
            ok, why = (not same), (
                f"prints the same text in both lines ({arabic!r})" if same else "")
        elif not page_title:
            ok, why = (not same), (
                f"prints the same text in both lines ({arabic!r}) and its destination page's "
                f"title is not on disk to judge it by" if same else "")
        else:
            book_names = []
            book = ""
            if key:
                book = key[0]
                for other_key, other_title in (page_titles or {}).items():
                    if other_key == key or (isinstance(other_key, tuple) and other_key[0] != book):
                        continue
                    other_half = printed_arabic_half(other_title)
                    if other_half:
                        book_names.append(other_half)
                    other_label = labels.get(other_key) if labels is not None else None
                    if other_label:
                        book_names.append(label_name(other_label))
            ok, why = _closing_distinct_case(
                scene.get("title"), scene.get("title_en"), page_title,
                labels.get(key) if (labels is not None and key) else None,
                book_names=book_names, book=book,
                single_line=bool(scene.get("single_line")))
        card_key = (spec_path, scene.get("id", "?"))
        if not ok:
            if known is not None and card_key in known:
                CLOSING_KNOWN_SEEN.append(card_key)
                continue
            if known is not None:
                problems.append(
                    f"{scene.get('id', '?')}: closing card {why}. This card is not in "
                    f"{CLOSING_KNOWN_FAILURES}; fix the card, or add the row with a reason "
                    f"saying why it has to wait.")
                continue
            problems.append(f"{scene.get('id', '?')}: closing card {why}.")
        elif known is not None and card_key in known:
            problems.append(
                f"{scene.get('id', '?')}: STALE ROW in {CLOSING_KNOWN_FAILURES} - this card "
                f"passes now, so delete its line. The list is the backlog and it shrinks.")
    return problems


# ------------------------------------------------------------- closing bylines

_STEM_MARKS = re.compile("[\u0617-\u061a\u064b-\u0652\u0670\u0640]")
_PAGE_URL = re.compile(r"^/book/([^/]+)/([^/]+)/([^/]+)/?$")
_CHAPTER_IN_TITLE = re.compile(r"Chapter\s+(\d+)")
# Not every book prints the word. mathematics-for-cs titles lead with the number
# ("12 Simple Graphs"), and a within-chapter handoff names a section ("12.6 ..."),
# which belongs to chapter 12.
_LEADING_NUMBER = re.compile(r"^\s*(\d+)(?:\.\d+)?[.)]?\s+\S")
_ARABIC_CHAPTER = re.compile("\u0627\u0644\u0641\u0635\u0644\\s+(\\d+)")


def page_key(url):
    """The (book, chapter, slug) a card's url names, or None."""
    m = _PAGE_URL.match((url or "").strip())
    return tuple(m.groups()) if m else None


def _stem(token):
    """The stem two forms of one word share: shortened, or carrying a preposition.

    Diacritics go, a leading ال goes, a trailing ة or ه goes, and the alif and ya
    forms are folded together. What is left is a stem, not a word: شرط and شرطية
    share one, and so do الأقفال and بالأقفال. That is deliberate. A byline is a
    shortening of a page title, so the two are compared by stem, never by
    equality, and nothing here should be read as a stricter test than it is.
    """
    t = _STEM_MARKS.sub("", token or "")
    for alif in ("\u0623", "\u0625", "\u0622"):
        t = t.replace(alif, "\u0627")
    t = t.replace("\u0649", "\u064a")
    if t.startswith("\u0627\u0644") and len(t) > 3:
        t = t[2:]
    if t[-1:] in ("\u0629", "\u0647"):
        t = t[:-1]
    return t


def _stem_tokens(text):
    out = []
    for word in re.split(r"[\s()\[\]\u060c,:;.!?\u00ab\u00bb\"]+", text or ""):
        word = word.strip("\u00b7-\u2013")
        if not word:
            continue
        stem = _stem(word)
        if stem:
            out.append(stem)
    return out


def _stem_match(a, b):
    """Two stems match when one is a prefix or a suffix of the other."""
    return (a == b or a.startswith(b) or b.startswith(a)
            or a.endswith(b) or b.endswith(a))


def _stems_in_order(needles, haystack):
    i = 0
    for hay in haystack:
        if i < len(needles) and _stem_match(needles[i], hay):
            i += 1
    return i == len(needles)


def gate_closing_byline(spec, page_titles, second_reference=None):
    """A closing card's Arabic byline must name the page it points at, in its own words.

    The byline carries the destination chapter's name, and the destination page
    carries that name in its own title. A synonym, a transliteration or a name
    belonging to a different chapter reads fine on the card and sends the viewer
    to a chapter called something else. Two of the twenty ostep cards did exactly
    that, and a third was borderline.

    A shortening of the same name is allowed, which is why the comparison is by
    stem and in order rather than by equality: متغيّرات الشرط is a fair short form
    of المتغيّرات الشرطية, and استخدام الأقفال is not a form of it at all.

    Every closing byline with a name after a middle dot is judged, whatever its lead
    says. Judging only bylines that open with الفصل or الفيديو left the commonest form
    in the library, الصفحة التالية · <name>, unexamined: run over the tree, the
    widened gate reports 42 bylines that do not name the page they hand forward to,
    and a dozen of those never name its subject at all. A byline with no middle dot
    is still left alone, because it is not presenting a name.

    A card that leaves its book prints كتاب آخر · <the destination page's own
    heading>, never الكتاب التالي: the eyebrow already says التالي, and a byline
    claiming a position in a series is the same claim an ordinal makes. The name
    after the dot is judged here like any other, so the form is checked and not
    merely allowed. main ruled it on 15 Dec on pgexercises' timestamps card, the
    first card in the tree whose destination is in another book.

    What this gate does with a finding: it depends on the recorded backlog. main
    ruled on 15 Dec that a byline finding is fatal for the work in front of you and
    a report for the standing population, because re-cutting the whole backlog
    would cost weeks. Until 19 Dec a git diff decided which specs those were, and on
    a shallow checkout that diff read empty - a clean tree it never looked at.
    check_spec owns the decision now, from video/byline-baseline.tsv: every spec is
    judged, a finding listed in the baseline is printed and allowed, and one that is
    not listed stops the build. This function only returns the findings.

    So a card whose byline names the wrong page cannot ship once its finding is off
    the list, and the list only shrinks by fixing cards. That is deliberate.
    Failing the build on the whole tree would fail on 98 bylines at c7a2c1ec
    (measured with `check_spec --no-heads --bylines video/specs/*/*.json`) and
    teach everyone to bypass the gate, and re-cutting 98 films to clear them would
    cost weeks and most of the deploy headroom. The diff decides instead: the gate
    bites where someone is already working and can fix it in the same commit, and
    the standing count shrinks by attrition whenever one of those cards is re-cut
    for any reason.

    The first reference is the label, and a page title written "<Latin> (<Arabic>)"
    has a second half that is also the page's own words. second_reference is that
    title, tried only when the label comparison fails, so a byline that is a
    shortening of either half names the page it hands forward to. hono's
    cloudflare-workers card settled it: it prints الصفحة التالية · Cloudflare Workers
    and the page is titled "Cloudflare Workers (بيئة تشغيل JavaScript على الحافة)",
    printing the Latin name in its title and again in its first sentence, while its
    label is the Arabic name. Comparing the label alone called a correct card a
    naming defect. A byline that matches neither half still fails, which is what
    keeps this a corrected comparison rather than a lowered bar.
    """
    problems = []
    for scene in spec.get("scenes") or []:
        if scene.get("template") != "closing":
            continue
        byline = (scene.get("byline") or "").strip()
        if "\u00b7" not in byline:
            continue
        key = page_key(scene.get("url"))
        title = page_titles.get(key) if key else None
        if not byline or not title:
            continue
        arabic = byline.split("\u00b7")[-1]
        needles = _stem_tokens(arabic)
        if not needles:
            continue
        if not _stems_in_order(needles, _stem_tokens(title)):
            # The same two shapes that make a destination unprintable for the card's
            # own lines apply to its byline: a waw glued to a Latin token, or a code
            # identifier in backticks. A card cannot carry such a name word for word
            # while the text gates forbid printing it, so where the destination has
            # that shape the byline is judged on its contiguous run and the case is
            # recorded as a lead rather than a failure.
            alt = (second_reference.get(key) if second_reference is not None and key
                   else None)
            if alt and alt != title and _stems_in_order(needles, _stem_tokens(alt)):
                continue
            if _needs_two_shapes(title) and _latin_run_of(arabic, title):
                LEAD_TWO_SHAPES.append((byline.strip(), title))
                continue
            problems.append(
                f"{scene.get('id', '?')}: the closing byline {byline.strip()!r} is not a "
                f"shortening of the label its destination page prints {title!r}. The byline "
                f"names the chapter the card hands forward to, in that page's words.")
    return problems


_ORDINAL_IN_LINE = re.compile(
    r"(?:\u0627\u0644\u0641\u0635\u0644|\u0627\u0644\u0641\u064a\u062f\u064a\u0648|"
    r"\u0627\u0644\u0645\u062d\u0627\u0636\u0631\u0629|\u0627\u0644\u062c\u0632\u0621|"
    r"\u0627\u0644\u0642\u0633\u0645)\s+"
    r"(?P<value>[0-9\u0660-\u0669]+|[\u0621-\u064a]+(?:[\s-]?[\u0621-\u064a]+)*)")

_ARABIC_DIGITS = str.maketrans("\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669",
                               "0123456789")

# A word that follows الفصل or القسم but names a relation rather than a number:
# القسم التالي is not claiming an ordinal, so it is not checked.
_RELATION_WORDS = {"\u0627\u0644\u062a\u0627\u0644\u064a", "\u0627\u0644\u062a\u0627\u0644\u064a\u0629",
                   "\u0627\u0644\u0633\u0627\u0628\u0642", "\u0627\u0644\u0633\u0627\u0628\u0642\u0629",
                   "\u0646\u0641\u0633\u0647", "\u0646\u0641\u0633\u0647\u0627",
                   "\u0627\u0644\u062d\u0627\u0644\u064a", "\u0627\u0644\u062d\u0627\u0644\u064a\u0629"}


def ordinals_in(text):
    """Every chapter/video ordinal a line claims, as (noun, value) pairs.

    A relation word is not an ordinal: القسم التالي names the next section, it does
    not claim a number, so it is dropped here rather than becoming a false finding.
    """
    out = []
    for m in _ORDINAL_IN_LINE.finditer(text or ""):
        value = m.group("value").strip()
        if not value or value in _RELATION_WORDS:
            continue
        out.append((m.group(0).split()[0], value))
    return out


def _same_ordinal(a, b):
    """One number written two ways: 57 and ٥٧, or the same string twice."""
    return a == b or a.translate(_ARABIC_DIGITS) == b.translate(_ARABIC_DIGITS)


def gate_closing_ordinal_drift(spec, page_titles):
    """A card may not claim an ordinal its destination page prints differently.

    Narrower than comparing the byline to the page title, which would have failed
    most of the library for composing a byline rather than copying one. Two rules
    keep it honest:

    * a card that claims an ordinal for a page whose own title prints none is not
      reported. That number is the book's chapter number, not the page's, and there
      is nowhere in the tree to check it against: content/<book>-structure.json
      carries chapter keys and titles but no numbers. 146 findings came from
      pretending otherwise.
    * a card with no ordinal in its byline is never checked, so every القسم التالي
      byline and every composed heading is left alone.

    What is left is a numeral form difference: ostep/dialogue-concurrency's card saying
    الفصل السادس والعشرون for a page titled الفصل 26, and ostep/dist-nfs saying
    الفصل الخمسون for الفصل 50. Both say the same thing, so this is a lead and never a
    failure; the rule for new cards is that a card prints the ordinal the way its
    destination prints it.
    """
    problems = []
    for scene in spec.get("scenes") or []:
        if scene.get("template") != "closing":
            continue
        byline = (scene.get("byline") or "").strip()
        claimed = ordinals_in(byline)
        if not claimed:
            continue
        key = page_key(scene.get("url"))
        title = page_titles.get(key) if key else None
        if not title:
            continue
        printed = ordinals_in(title)
        if not printed:
            continue
        for noun, value in claimed:
            if any(_same_ordinal(value, seen) for _, seen in printed):
                continue
            problems.append(
                f"{scene.get('id', '?')}: the closing byline claims {noun} {value} but the "
                f"destination page prints {', '.join(v for _, v in printed)} ({title!r}). "
                f"The card uses the page's own number, in the page's own form.")
    return problems


def _flat_arabic(text):
    """A title with its diacritics and spare spacing gone, for an equality test."""
    t = _STEM_MARKS.sub("", text or "")
    t = t.replace("\u0640", "")
    return re.sub(r"\s+", " ", t).strip()


def gate_closing_byline_exact(spec, page_titles):
    """A closing byline is the film's own name, copied, not composed.

    The film's name, which is the label the destination page prints under its player,
    not the page's heading (main, 17 Dec). The heading is the book's title for the
    page and the label is the film's name for the clip beneath it; a byline names the
    film, so it quotes the label. The two disagree on 195 of the tree's 471 rows and
    the split is correct rather than a defect: 195 re-cuts or 195 retitled pages would
    be the wrong price for a distinction that is not one.

    Both sides are compared behind their relation, the name after the last middot, so
    «الصفحة التالية · دمج الترتيب» matches a label of «دمج الترتيب».

    This function reports; it is not a gate the chain runs. At base it reports 273
    findings tree-wide, which is a report wearing a gate's name - a check red on more
    than half the tree teaches people to bypass the chain. It is kept for counting.
    """
    problems = []
    for scene in spec.get("scenes") or []:
        if scene.get("template") != "closing":
            continue
        byline = (scene.get("byline") or "").strip()
        if not byline:
            continue
        key = page_key(scene.get("url"))
        title = page_titles.get(key) if key else None
        if not title:
            continue
        name = byline.split("\u00b7")[-1] if "\u00b7" in byline else byline
        wanted = title.split("\u00b7")[-1] if "\u00b7" in title else title
        if _flat_arabic(name) != _flat_arabic(wanted):
            problems.append(
                f"{scene.get('id', '?')}: the closing byline reads {name.strip()!r} but the "
                f"destination page labels its video {title!r}. The byline is that label "
                f"copied, optionally behind its relation, never composed.")
    return problems


_ORDINAL_PHRASE = re.compile(
    r"^(?P<ordinal>[^:]{0,40}?[0-9\u0660-\u0669][^:]{0,40}?)\s*:\s*(?P<rest>.+)$")


def heading_of_page_title(title):
    """The page title without its ordinal phrase, which is what a card's heading carries.

    المحاضرة 2: النصوص، والإدخال/الإخراج، والتفرّع -> النصوص، والإدخال/الإخراج، والتفرّع
    A title with no ordinal comes back unchanged, so a book that spells its numbers
    differently, or not at all, needs no special case.
    """
    m = _ORDINAL_PHRASE.match((title or "").strip())
    return (m.group("rest") if m else (title or "")).strip()


def gate_closing_heading(spec, page_titles):
    """A closing heading is the destination's title without its ordinal.

    Off by default with the exact byline gate: most of the library keeps the ordinal
    in its heading today, and that is a display choice rather than a defect. The rule
    is recorded here so a rewritten card lands on it.
    """
    problems = []
    for scene in spec.get("scenes") or []:
        if scene.get("template") != "closing":
            continue
        heading = (scene.get("title") or "").strip()
        if not heading:
            continue
        key = page_key(scene.get("url"))
        title = page_titles.get(key) if key else None
        if not title:
            continue
        wanted = heading_of_page_title(title)
        if _flat_arabic(heading) != _flat_arabic(wanted):
            problems.append(
                f"{scene.get('id', '?')}: the closing heading reads {heading!r} but the "
                f"destination page's title without its ordinal is {wanted!r}.")
    return problems


def gate_closing_chapter(spec, page_titles):
    """A closing card must hand forward to the chapter its own number says it does.

    The card prints the video's chapter number in its running head, and the
    destination page prints its own number in its title. In a sequential book the
    destination is that number or the next one, because a chapter built from more
    than one video closes onto its own next part. Anything else is a card sending
    viewers to a chapter the card does not name, which no wording check can see:
    the events card called its destination chapter 34's name while pointing at
    chapter 35.

    A destination whose title carries no number is not checked here. It is counted
    as unchecked and reported as such, because an unexamined card is not a clean
    card.
    """
    m = _CHAPTER_IN_TITLE.search(spec.get("head_right") or "")
    if not m:
        return []
    own = int(m.group(1))
    # A book with dialogues and interludes between its real chapters cannot hand
    # forward one number at a time: ostep's chapter 10 ends processor scheduling and
    # the next thing of substance is chapter 13, because 11 and 12 are dialogues.
    # The card that says so is right, and the film's own narration says it too ("in
    # the next chapter we move to memory"), so the rule allows a skip while every
    # chapter skipped is an interlude and says which ones it passed.
    chapters = {}
    page = (spec.get("provenance") or {}).get("page") or ""
    book = page[len("content/"):].split("/")[0] if page.startswith("content/") else ""
    if book:
        sections = os.path.join(getattr(page_titles, "root", "."),
                                getattr(page_titles, "sections_dir", "src/lib/generated/sections"),
                                "%s__*--index.json" % book)
        for path in sorted(glob.glob(sections)):
            try:
                title = json.load(open(path, encoding="utf-8")).get("title") or ""
            except (OSError, ValueError):
                continue
            number = _page_chapter(title)
            if number is not None and number not in chapters:
                chapters[number] = title
    problems = []
    for scene in spec.get("scenes") or []:
        if scene.get("template") != "closing":
            continue
        key = page_key(scene.get("url"))
        title = page_titles.get(key) if key else None
        dest = _page_chapter(title)
        if dest is None:
            continue
        if dest > own + 1 and all(_is_interlude(chapters.get(n, ""))
                                   for n in range(own + 1, dest)):
            continue
        if dest not in (own, own + 1):
            problems.append(
                f"{scene.get('id', '?')}: the running head says chapter {own}, but the "
                f"card points at a page titled {title!r}, which is chapter {dest}. "
                f"A closing card hands forward to its own chapter's next part or to "
                f"the next chapter, nothing further.")
    return problems


def _is_interlude(title):
    """Whether a chapter is a dialogue or an interlude rather than a chapter proper."""
    text = title or ""
    return bool(re.search(r"\bDialogue\b|\bInterlude\b", text)) or "حوار" in text or "استراحة" in text


def _page_chapter(title):
    """The chapter number a page prints in its own title, or None.

    The page's own number is the one it leads with. A title like "16. Appendix 1:
    Chapter 1 for Java Programmers" contains the words "Chapter 1" inside it, and
    reading that as the page's chapter made a card that prints the page's exact title
    look like a jump of fifteen chapters (main, 20 Dec 2026). So the leading number is
    tried first, and the worded forms only when the title does not lead with one.
    """
    if not title:
        return None
    m = _LEADING_NUMBER.match(title.strip()) or _ARABIC_CHAPTER.match(title.strip())
    if m:
        return int(m.group(1))
    for pattern in (_CHAPTER_IN_TITLE, _LEADING_NUMBER, _ARABIC_CHAPTER):
        m = pattern.search(title)
        if m:
            return int(m.group(1))
    return None


# Every card the chapter-number check could not judge, and why. A count alone hides
# the case that matters: an excluded page is exactly where a legitimate jump lives, so
# the jump must not fail - but a silent unchecked group is also how a real backwards
# jump hides, so each one is named (main, 20 Dec 2026).
CHAPTER_UNCHECKED = []


def closing_chapter_coverage(spec, page_titles):
    """(checked, unchecked) for the chapter-number check, so a thin run shows.

    Every unchecked card is appended to CHAPTER_UNCHECKED with the reason it could not
    be judged, so the run can name them instead of printing a number.
    """
    if not _CHAPTER_IN_TITLE.search(spec.get("head_right") or ""):
        scenes = [s for s in spec.get("scenes") or []
                  if s.get("template") == "closing" and s.get("url")]
        for scene in scenes:
            CHAPTER_UNCHECKED.append((
                spec.get("id") or "?", scene.get("id") or "?", scene.get("url"),
                "this spec's own running head carries no chapter number, so the "
                "chapter-number check does not apply to its cards"))
        return 0, len(scenes)
    checked = unchecked = 0
    for scene in spec.get("scenes") or []:
        if scene.get("template") != "closing" or not scene.get("url"):
            continue
        key = page_key(scene.get("url"))
        title = page_titles.get(key) if key else None
        if _page_chapter(title) is None:
            unchecked += 1
            CHAPTER_UNCHECKED.append((
                spec.get("id") or "?", scene.get("id") or "?", scene.get("url"),
                "the destination page prints no chapter number in its title"
                if title else "the destination page is not on disk to read"))
        else:
            checked += 1
    return checked, unchecked


def coverage_floor_problem(checked, floor):
    """The problem a coverage drop is, or None.

    A reader that stops recognising a title shape fails nothing: the cards it can
    no longer read simply stop being checked and the run stays green. That is how
    sixty cards go unexamined without a word. The floor is the last run's checked
    count, so a drop is loud and carries both numbers.
    """
    if floor is None or checked >= floor:
        return None
    return (f"closing-card coverage dropped to {checked} cards checked against the "
            f"destination page's chapter number, from {floor} last time. A card the "
            f"reader no longer recognises is not checked, and an unchecked card is "
            f"not a clean one.")


_PART_COUNT = re.compile(r"part\s+(\d+)\s+of\s+(\d+)", re.IGNORECASE)
_PROVENANCE_PAGE = re.compile(r"^content/([^/]+)/([^/]+)--([^.]+)\.md$")


def _spec_page(spec):
    """The (book, chapter, slug) of the page the spec builds, from its provenance."""
    page = ((spec.get("provenance") or {}).get("page") or "").strip()
    m = _PROVENANCE_PAGE.match(page)
    return tuple(m.groups()) if m else None


def gate_closing_part(spec, page_titles=None):
    """A part that is not the last one must close inside its own chapter.

    mathematics chapter 15 is three parts. Part 2's closing card announced chapter
    16 and its narration said the chapter was over, while part 3 was still to come.
    The destination existed, and the byline matched its title, so the byline and
    chapter checks both passed: the card was simply the wrong page in the arc.

    The running head carries the part count, so the rule is mechanical. A part k of
    n where k is less than n closes onto a section of the same chapter; the last
    part closes onto the next chapter. A head with no part count is exempt, because
    a single-video chapter closes onto the next chapter by design.
    """
    m = _PART_COUNT.search(spec.get("head_right") or "")
    if not m:
        return []
    part, of = int(m.group(1)), int(m.group(2))
    own = _spec_page(spec)
    if not own:
        return []
    problems = []
    for scene in spec.get("scenes") or []:
        if scene.get("template") != "closing":
            continue
        key = page_key(scene.get("url"))
        if not key:
            continue
        inside = key[0] == own[0] and key[1] == own[1]
        url = scene.get("url")
        if part < of and not inside:
            problems.append(
                f"{scene.get('id', '?')}: the running head says part {part} of {of}, so the "
                f"chapter is not finished, but the closing card points outside it at {url}. "
                f"A part that is not the last one closes onto a section of its own chapter.")
        elif part == of and inside:
            problems.append(
                f"{scene.get('id', '?')}: the running head says part {part} of {of}, the last "
                f"part, but the closing card points inside the same chapter at {url}. "
                f"The last part closes onto the next chapter.")
    return problems


_TITLE_PARENS = re.compile(r"^(.*?)\s*\(([^()]*)\)\s*$")
_GROUP_OPEN = {"(": ")", "[": "]"}
_GROUP_CLOSE = {")", "]"}
_LATIN_CHAPTER_HEAD = re.compile(r"^Chapter\s+\d+\s*[:.]?\s*", re.IGNORECASE)
_ARABIC_CHAPTER_HEAD = re.compile("^\\u0627\\u0644\\u0641\\u0635\\u0644\\s+\\d+\\s*[:.]?\\s*")
_LEADING_SECTION_NUMBER = re.compile(r"^\d+(?:\.\d+)*\s*")


def _has_arabic(text):
    return any("\u0600" <= ch <= "\u06ff" for ch in text or "")


CODE_SPAN = re.compile(r"`([^`]*)`")


def unspan(text):
    """A string with its markdown code spans unwrapped: `flushSync` reads flushSync.

    A destination's name is written in markdown, so a Latin identifier in it is a
    code span, and a card cannot print a backtick. Every gate that compares a card to
    a page's name compares them through this, so the difference a card is not allowed
    to show stops failing it, and no other character is ignored.
    """
    return CODE_SPAN.sub(lambda m: m.group(1), text or "")


def split_page_title(title):
    """(Latin, Arabic) from a page title written "<Latin> (<Arabic>)".

    The Arabic half is the first parenthetical group that actually contains Arabic, read
    left to right at the top level. Neither "the first bracket" nor "the last bracket" is
    right on its own, because both shapes occur in this library:

      "Chapter 24 Dialogue: Virtual Memory (Summary) (الفصل 24: ...)"   the Latin bracket
      comes first and the Arabic half is the second group;

      "Scanning (فيديو الفصل · الفحص (التحليل المعجمي))"                the Arabic half is the
      first group and carries a bracket of its own inside it.

    Reading the first bracket regardless reads a Latin bracket as the Arabic half; reading
    the last one reads a bracket nested inside the Arabic half as if it were the whole of
    it. Either way every comparison against the Arabic half is meaningless, which is how a
    report once called a healthy page title malformed.

    Round brackets and square brackets both delimit a group, because part of the library
    writes the Arabic half in square brackets ("Exclusive or [الأو الحصري (XOR)]") and one
    title carries a square-bracket group on the Latin side before an Arabic one
    ("Asymmetric [Public-Key] Cryptosystems (أنظمة ... [المفتاح العام])"). A bracket inside
    a group belongs to that group, so the scanner matches delimiters as a stack instead of
    counting round brackets alone.

    A page whose parentheticals are all Latin has no Arabic title of its own, and a page
    with no parenthetical is Latin-only. The Arabic half of an ostep title carries the
    printed chapter number as a prefix; the Latin half likewise.
    """
    text = (title or "").strip()
    stack = []
    start = None
    for i, ch in enumerate(text):
        if ch in _GROUP_OPEN:
            if not stack:
                start = i
            stack.append(_GROUP_OPEN[ch])
        elif ch in _GROUP_CLOSE and stack:
            stack.pop()
            if not stack and start is not None:
                inside = text[start + 1:i].strip()
                if _has_arabic(inside):
                    return text[:start].strip(), inside
                start = None
    return text, ""


def _plain(text, arabic=False):
    """A title reduced to what the card is judged on: words, no numbering, no marks."""
    t = (text or "").strip()
    t = _LATIN_CHAPTER_HEAD.sub("", t)
    t = _ARABIC_CHAPTER_HEAD.sub("", t)
    t = _LEADING_SECTION_NUMBER.sub("", t)
    if arabic:
        t = _STEM_MARKS.sub("", t)
        for alif in ("\u0623", "\u0625", "\u0622"):
            t = t.replace(alif, "\u0627")
        t = t.replace("\u0649", "\u064a")
    return " ".join(t.split()).casefold()


_STOPWORDS = {"the", "a", "an", "of", "for", "on", "and", "in", "to", "with", "by",
              "في", "من", "على", "إلى", "و",
              "مع", "عن", "ثم"}


def _title_tokens(text, arabic=False):
    """Title words that carry meaning: numbering and stopwords removed, stems kept."""
    t = _plain(text, arabic=arabic)
    # Arabic punctuation sits inside the Arabic block, so it survives a split on
    # "not Arabic": a question mark left on a word hides it from every comparison.
    t = re.sub(r"[\u060c\u061b\u061f\u066a\u066b\u066c\u066d\u06d4\u00ab\u00bb]", " ", t)
    out = []
    for word in re.split(r"[^\w\u0600-\u06ff]+", t):
        if not word or word in _STOPWORDS:
            continue
        out.append(_stem(word) if arabic else word)
    return out


def gate_closing_title(spec, page_titles):
    """A closing card's two title lines must not name anything the page does not.

    The part and byline checks can both pass while the title lines name something
    else: chapter 15 part 2 closed inside its own chapter onto the right section and
    printed "Repetition and division / التكرار والقسمة" for a page titled
    "15.6 Sequences with Repetitions (المتتاليات مع التكرار)".

    The test is containment, not equality, because a card legitimately shortens:
    "Privileges" for "Allocation of PRIVILEGES" is fine, and "Repetition and
    division" for "Sequences with Repetitions" is not, since division appears
    nowhere on the page. Numbering prefixes and stopwords are dropped first, and
    the remaining words are compared by stem.
    """
    problems = []
    for scene in spec.get("scenes") or []:
        if scene.get("template") != "closing":
            continue
        key = page_key(scene.get("url"))
        title = page_titles.get(key) if key else None
        if not title:
            continue
        latin, arabic = split_page_title(title)
        card_latin = (scene.get("title_en") or "").strip()
        card_arabic = (scene.get("title") or "").strip()
        if card_latin and latin:
            page_tokens = _title_tokens(latin)
            extra = [t for t in _title_tokens(card_latin)
                     if not any(_stem_match(t, page) for page in page_tokens)]
            if extra:
                problems.append(
                    f"{scene.get('id', '?')}: the closing card's Latin line reads {card_latin!r} "
                    f"but the destination page is titled {latin!r}; {', '.join(extra)} appears "
                    f"nowhere on that page.")
        if card_arabic and arabic:
            page_tokens = _title_tokens(arabic, arabic=True)
            extra = [t for t in _title_tokens(card_arabic, arabic=True)
                     if not any(_stem_match(t, page) for page in page_tokens)]
            if extra:
                problems.append(
                    f"{scene.get('id', '?')}: the closing card's Arabic line reads {card_arabic!r} "
                    f"but the destination page is titled {arabic!r}; {', '.join(extra)} appears "
                    f"nowhere on that page.")
    return problems


_ARABIC_INDIC = str.maketrans("٠١٢٣٤٥٦٧٨٩",
                              "0123456789")
_DIGITS = re.compile(r"\d+(?:[.\u066b]\d+)*")


def _ascii_digits(text):
    return (text or "").translate(_ARABIC_INDIC).replace("\u066b", ".")


_FORM_PREFIX = ("\u062a", "\u064a", "\u0646", "\u0645", "\u0627")  # \u0633 is a root letter: \u0633\u0644\u0627\u0633\u0644 is not \u0644\u0633\u0644
_JOINER = ("\u0648", "\u0641", "\u0643", "\u0644")  # \u0628 is a root letter: \u0628\u064a\u0627\u0646\u0627\u062a is not \u0627\u0646\u062a
_FORM_SUFFIX = ("\u0627\u062a", "\u0648\u0646", "\u064a\u0646", "\u0627\u0646",
                "\u0647\u0627", "\u0647\u0645", "\u064a\u0629")
_LONG = ("\u0627", "\u0648", "\u064a")


def _root(token):
    """A rough root: the letters two forms of one word keep when the pattern goes.

    Arabic wraps a root in a pattern and an affix, so exact forms almost never
    match between a written card and spoken narration: \u0627\u0644\u062a\u0643\u0631\u0627\u0631 and
    \u062a\u0643\u0631\u0651\u0631 are one word in two shapes, and an exact-form check calls the
    second one absent. This strips what the pattern adds: a conjunction, the
    article, one verbal prefix, one inflectional suffix, the long vowels that
    carry the pattern, and a doubled root letter.

    It is a comparison aid, not a grammar. Two unrelated words can land on one
    root, which is why a match on it is reported as a lead and never as a defect,
    and why only a term with no form anywhere in the clip is a problem.

    Two letters is a root only when the doubles collapsed into it (\u062a\u0643\u0631\u0627\u0631 and
    \u062a\u0643\u0631\u0631 both reach \u0643\u0631). Two letters left by stripping a prefix that was a root
    letter is over-stripping: \u0645\u0633\u062a\u0648\u064a lost its \u0633 and came out \u0633\u062a, which matches half the
    language. There the long vowels stay and three consonants remain.
    """
    t = _stem(token)
    t = _strip_affixes(t)
    without_long = t[0] + "".join(ch for ch in t[1:] if ch not in _LONG) if t else t
    collapsed = _collapse(without_long)
    if len(collapsed) >= 3:
        return collapsed
    if len(without_long) > len(collapsed) >= 2:
        return collapsed
    kept = _collapse(t)
    if len(kept) >= 3:
        return kept
    return collapsed or kept or t


def _strip_affixes(t):
    """Drop one joiner, the article, one verbal prefix and one inflectional suffix."""
    if len(t) > 4 and t[0] in _JOINER:
        t = t[1:]
    if t.startswith("\u0627\u0644") and len(t) > 4:
        t = t[2:]
    if len(t) > 3 and t[0] in _FORM_PREFIX:
        t = t[1:]
    for suf in _FORM_SUFFIX:
        if len(t) > 4 and t.endswith(suf):
            t = t[:-len(suf)]
            break
    return t


def _collapse(t):
    out = []
    for ch in t:
        if not out or out[-1] != ch:
            out.append(ch)
    return "".join(out)


def _same_root(a, b):
    """True when two roots are one word, or one carries the other."""
    if a == b:
        return True
    return len(a) >= 3 and len(b) >= 3 and (a.startswith(b) or b.startswith(a))


# Words that are not the subject of a card: pronouns, particles, question words and the
# verbs that carry a sentence-shaped title. A card like حين يظهر العيب متأخرًا is about
# العيب, and judging it on حين and يظهر reports the tail of a sentence as its subject.
# A list, not a tagger: it is checked against the stemmed tokens, and a word missing
# from it is simply treated as content, which is the quiet failure.
_NON_NOUN_RAW = {
    # pronouns and demonstratives
    "هو", "هي", "هما", "هم", "هن", "أنا", "نحن", "أنت", "أنتم", "هذا", "هذه",
    "هؤلاء", "ذلك", "تلك", "الذي", "التي", "الذين", "ما", "ماذا", "من", "أي",
    "كيف", "لماذا", "متى", "أين", "هل", "كم",
    # particles, conjunctions, prepositions that survive tokenisation
    "قد", "لا", "لم", "لن", "إن", "أن", "إذا", "إذ", "عندما", "حين", "بعد",
    "قبل", "حتى", "كما", "لكن", "أو", "أم", "بل", "كل", "بعض", "غير", "بين",
    # auxiliaries and the verbs seen carrying a card
    "كان", "يكون", "صار", "يصير", "أصبح", "ظل", "بقي", "ليس", "يمكن", "يجب",
    "نريد", "نرى", "نقول", "نأخذ", "ندخل", "نخرج", "تخرج", "يظهر", "نظهر",
    "أتممت", "نبدأ", "يبدأ", "نصل", "يصل", "نضيف", "يضيف", "نستخدم", "يستخدم",
    "تعمل", "يعمل", "نعمل", "نفعل", "يفعل", "تكون", "نكون",
}
_NON_NOUN = {_stem(word) for word in _NON_NOUN_RAW}


def gate_closing_narration(spec):
    """A closing card's title must not name a subject the clip never says.

    chapter 15 part 2 printed التكرار والقسمة while the narration over that
    card said المتتاليات مع التكرار: the card named a subject the
    audio never mentions, which is the inconsistency a viewer hears. No page fetch
    is needed, so this runs anywhere.

    Stopwords and numbering are dropped and the rest is compared by stem, the same
    way the byline is, so a card that shortens what the narration says passes.

    Read every scene of the clip, never the closing scene alone. Reading one scene
    produced a finding that was half true: a routing card printed المعاملات
    والتداخل والنسخ, the closing scene named only the query parameters, and the
    word for versions was in the previous scene, where the narration did list all
    three. The card was right and the check was reading one paragraph of it.

    A lead generator, never a verdict. The false-positive rate is high (a card is a
    signpost and speech never matches it word for word) and the false-negative rate
    is unknown, so a finding is a place to look and not a defect to fix.
    """
    problems = []
    whole = " ".join((sc.get("narration") or "") for sc in spec.get("scenes") or [])
    for scene in spec.get("scenes") or []:
        if scene.get("template") != "closing":
            continue
        title = (scene.get("title") or "").strip()
        narration = scene.get("narration") or ""
        if not title or not whole.strip():
            continue
        said = _title_tokens(whole, arabic=True)
        spoken = [_root(t) for t in said]

        def heard(word):
            if any(_stem_match(word, w) for w in said):
                return True
            return any(_same_root(_root(word), w) for w in spoken)

        # The subject, not the string. A natural closing sentence names the next topic
        # in paraphrase, so a card carrying the destination page's full title will
        # never be spoken back word for word. What the narration must say is the head
        # of the card: the longest run of content nouns, and the rule is that all of
        # it is heard, or all but its leading modifier. آثار حِمل النظام في الأداء is
        # satisfied by حِمل النظام; البراهين التوافقية is not satisfied by براهين
        # تُعدّ الشيء الواحد بطريقتين, because توافقي is the subject and it is missing.
        tokens = _title_tokens(title, arabic=True)
        head, run = [], []
        for word in tokens:
            if word in _NON_NOUN:
                if len(run) > len(head):
                    head = run
                run = []
            else:
                run.append(word)
        if len(run) > len(head):
            head = run
        if not head:
            head = tokens
        need = min(2, len(head)) if head else 0
        matched = [w for w in head if heard(w)]
        absent = [w for w in head if w not in matched] if head and len(matched) < need else []
        sid = scene.get("id", "?")
        if absent:
            problems.append((sid, title, absent, "absent"))
    return problems


def narration_message(finding):
    """The printed line for one gate_closing_narration finding."""
    sid, title, terms, kind = finding
    if kind == "absent":
        return ("%s: the closing title reads %r but no scene in the clip says %s in any form. "
                "The card names a subject the audio does not." % (sid, title, ", ".join(terms)))
    return ("%s: the closing title reads %r and no scene says %s in that exact form; the clip "
            "says a form of the same word." % (sid, title, ", ".join(terms)))


def gate_label_disagrees(spec, page_titles, page_labels):
    """A page's video label must not name something other than the page's own title.

    A closing card is judged against the destination page's title. When that page
    carries a video, the label under that video is a second name for the same page,
    and the two can drift apart: the use-the-index-luke where-clause page is titled
    "The Where Clause (بند where)" while its label reads "الفيديو السادس · بند الشرط".
    A card that matches the page then looks wrong against the label, so the finding
    belongs here, against the label, and never against the card.

    Report only what the label says that the page's Arabic title does not.

    A Latin gloss is not a name. Where the label and the page carry identical Arabic and
    the label adds a gloss the page does not, the two name the same thing and the gloss
    explains it, which the pages themselves do in places. Only differing ARABIC is a
    defect. (main, 14 Dec 16:12)
    """
    problems, _glosses = gate_label_disagrees_split(spec, page_titles, page_labels)
    return problems


def gate_label_disagrees_split(spec, page_titles, page_labels):
    """(labels whose Arabic names something the page does not, labels that only gloss).

    The second list is report-only and is counted apart, so a policy call stays visible
    without turning a gate red: a gate that cries wolf on a gloss costs us the real
    mismatches it catches.
    """
    problems = []
    glosses = []
    for scene in spec.get("scenes") or []:
        if scene.get("template") != "closing":
            continue
        key = page_key(scene.get("url"))
        if not key:
            continue
        title = page_titles.get(key) if page_titles is not None else None
        label = page_labels.get(key) if page_labels is not None else None
        if not title or not label:
            continue
        _latin, arabic = split_page_title(title)
        if not arabic:
            continue
        # The label's own chrome is not a name: "الفيديو السادس · بند الشرط" names the
        # page "بند الشرط" under a running ordinal, so the ordinal prefix is dropped
        # before the two are compared, or every page in the book would be reported.
        # The label's chrome is not a name. Every label is built as chrome and then
        # the name: "الفيديو السادس · بند الشرط", "الفصل الأول · الجزء الثاني · المقولات",
        # "فيديو الفصل · الفحص (التحليل المعجمي)". The name is the last segment, so the
        # ordinal, the chapter and the part are dropped before the comparison or every
        # page in the book would be reported.
        name = label.split("·")[-1].strip() or label
        page_tokens = _title_tokens(arabic, arabic=True)
        extra = [t for t in _title_tokens(name, arabic=True)
                 if not any(_stem_match(t, page) for page in page_tokens)]
        if not extra:
            continue
        arabic_extra = [t for t in extra if not any("a" <= ch.lower() <= "z" for ch in t)]
        gloss_extra = [t for t in extra if any("a" <= ch.lower() <= "z" for ch in t)]
        if arabic_extra:
            problems.append((
                key, label,
                "%s: the video label on this page reads %r but the page's own title reads %r; "
                "%s appears nowhere in the title, so the label is the artefact to fix. The "
                "closing byline follows the label, so the card is not at fault here."
                % (scene.get("id", "?"), name, arabic, ", ".join(arabic_extra)),
                scene.get("id", "?")))
        elif gloss_extra:
            glosses.append((
                key, label,
                "%s: the label carries the page's Arabic and adds the gloss %s that the page "
                "does not print; same name, not a defect, listed so the count stays visible"
                % (scene.get("id", "?"), ", ".join(gloss_extra)),
                scene.get("id", "?")))
    return problems, glosses


LABEL_DEFECTS = "video/label-defects.tsv"
# Every recorded label defect this run actually saw, so the number main watches moves
# as the list shrinks instead of the gate only saying "pass".
LABEL_DEFECTS_SEEN = []


def load_label_defects(path=LABEL_DEFECTS):
    """The recorded label defects: {(spec path, scene id): reason}, and malformed rows.

    Same shape as the closing-card backlog, and for the same reason: a gate that fails
    on fourteen books at once is a gate somebody switches off. A row carries the label
    it read, the page title it read and why the label is the artefact at fault, so the
    line is evidence and not a wish. The list shrinks: a recorded row whose label now
    agrees with its page is reported STALE and must be deleted in the same commit.
    """
    recorded, bad = {}, []
    try:
        rows = open(path, encoding="utf-8").read().split("\n")
    except OSError:
        return recorded, bad
    for n, row in enumerate(rows, 1):
        if not row.strip() or row.lstrip().startswith("#"):
            continue
        cols = row.split("\t")
        if len(cols) < 4:
            bad.append(f"{path}:{n}: a row needs spec path, scene, the label it read and a reason")
            continue
        spec_path, scene_id, label, reason = (c.strip() for c in (cols[0], cols[1], cols[2], cols[-1]))
        if not reason or not label:
            bad.append(f"{path}:{n}: {spec_path} {scene_id} is listed with no label or no reason")
            continue
        recorded[(spec_path, scene_id)] = reason
    return recorded, bad


def gate_label_defects(spec, page_titles, page_labels, spec_path=None, recorded=None, reviewed=None):
    """A row's video label must name what its page prints, and the card is not at fault.

    main's ruling of 14 Dec 2026: the destination page is the card's only source of
    truth. Where a label disagrees with its page, the label is the artefact to fix, and
    it fails here under its own check name instead of being charged to the card. The
    closing card follows the label it was built from, so a card can be right about the
    page and still be failed by a label that names something else; that was the shape
    on mit-6100l lecture-02, whose label reads السلاسل والتفرّع for a page titled
    النصوص، والإدخال/الإخراج، والتفرّع.

    A defect on the recorded list passes and is counted as seen; a defect not on it
    fails. Glosses stay report-only and are returned separately.
    """
    problems, glosses = gate_label_disagrees_split(spec, page_titles, page_labels)
    out = []
    for key, label, message, scene_id in problems:
        if reviewed is not None and ("/book/%s/%s/%s/" % key, label) in reviewed:
            continue
        if recorded is not None and (spec_path, scene_id) in recorded:
            LABEL_DEFECTS_SEEN.append((spec_path, scene_id))
            continue
        out.append("label-disagrees-with-page: " + message)
    return out, [(key, label, message) for key, label, message, _scene in glosses]


# Cards whose verdict is known by hand, so the ordinal rule cannot drift from its
# reason. The shapes are dive-into-systems', where a page's title carries digits of its
# own: "7. 64-bit x86 Assembly" is chapter 7 whose name contains 64 and 86, and
# "16. Appendix 1: Chapter 1 for Java Programmers" is chapter 16 whose name mentions
# chapter 1 (main, 20 Dec 2026).
_CHAPTER_NUMBER_FIXTURES = [
    ("7. 64-bit x86 Assembly", 7, "a page's own number is the one it leads with"),
    ("16. Appendix 1: Chapter 1 for Java Programmers", 16,
     "a chapter number mentioned inside the title is part of the name"),
    ("64-bit x86 Assembly", None, "no leading number, so the page claims no chapter"),
    ("Chapter 24 Dialogue: Virtual Memory", 24, "the worded form still reads"),
]
_CLOSING_NUMBER_CARD_FIXTURES = [
    # (byline, title, page title, want_problem)
    ("Chapter 7 · 64-bit x86 Assembly", "7. 64-bit x86 Assembly", "7. 64-bit x86 Assembly",
     False, "a card printing its destination's exact title passes, digits and all"),
    ("Chapter 9 · 64-bit x86 Assembly", "7. 64-bit x86 Assembly", "7. 64-bit x86 Assembly",
     True, "a card claiming the wrong ordinal still fails"),
    ("الفصل السابع · 64-bit x86 Assembly", "7. 64-bit x86 Assembly", "7. 64-bit x86 Assembly",
     False, "the ordinal may be in the byline's other script"),
]


class _Titles(dict):
    def __init__(self, title):
        super().__init__()
        self.title = title

    def get(self, key, default=None):
        return self.title


_NUMBER_SELF_TEST_DONE = []


def _closing_number_self_test():
    if _NUMBER_SELF_TEST_DONE:
        return True
    _NUMBER_SELF_TEST_DONE.append(True)
    bad = []
    for title, want, what in _CHAPTER_NUMBER_FIXTURES:
        got = _page_chapter(title)
        if got != want:
            bad.append("%s: wanted chapter %r, got %r" % (what, want, got))
    for byline, card_title, page_title, want, what in _CLOSING_NUMBER_CARD_FIXTURES:
        spec = {"scenes": [{"id": "fixture", "template": "closing",
                            "url": "/book/x/a/b/", "byline": byline,
                            "title": card_title, "title_en": card_title}]}
        got = bool(gate_closing_number(spec, _Titles(page_title)))
        if got != want:
            bad.append("%s: wanted %s, got %s" % (what, "a finding" if want else "no finding",
                                                  "a finding" if got else "no finding"))
    if bad:
        raise SystemExit("gate_closing_number refuses to run: its own fixtures disagree "
                         "with it." + "".join(chr(10) + "  " + b for b in bad))
    return True


def gate_closing_number(spec, page_titles):
    """A number printed on a closing card must be the destination page's number.

    "Chapter two: Insertion sort" on a card that points at chapter 1's binary
    search page is the shape: the number is checkable and no paraphrase problem
    exists, so it is cheap and exact. Numbers are read from the byline and the
    title line, in either script, with the Arabic decimal separator folded to a
    dot. A card with no number in it is not judged here.

    A number on a card is not one thing. It can be an ordinal, a total ("lesson 3
    of 38"), a version ("v5"), or part of a title, and a reporter that takes any
    digit reports the wrong ones. That cost a whole report bucket once: nine cards
    looked ungrounded and every one of them was the reporter reading a total, a
    version or a contents position instead of the ordinal. So a reporter built on
    this must name which field a digit came from, and whoever reads a finding must
    be able to see whether the card prints an ordinal at all.
    """
    _closing_number_self_test()
    problems = []
    for scene in spec.get("scenes") or []:
        if scene.get("template") != "closing":
            continue
        key = page_key(scene.get("url"))
        title = page_titles.get(key) if key else None
        if not title:
            continue
        # The ordinal a card claims is the number in its own ordinal field, which the
        # template puts at the head of the byline ("Chapter 7 · ...", "الفصل السابع · ...").
        # Every other digit on the card is part of the destination's NAME: dive-into-
        # systems titles read "7. 64-bit x86 Assembly" and "16. Appendix 1: Chapter 1 for
        # Java Programmers", so a card that prints its destination's exact title - which
        # every other gate demands - carries 64, 86, 1 and 2 as words of the name, not as
        # claims about position. Reading any digit as the claim is a proxy for the thing
        # this check cares about, and it failed cards for printing the page's own title
        # (main, 20 Dec 2026).
        ordinal_field = _ascii_digits((scene.get("byline") or "").split("·")[0])
        printed = [n for n in _DIGITS.findall(ordinal_field)]
        if not printed:
            continue
        page_number = _LEADING_SECTION_NUMBER.match(title.strip())
        if not page_number:
            continue
        want = page_number.group(0).strip().rstrip(".")
        try:
            want_value = float(want)
        except ValueError:
            continue
        for n in printed:
            # A card may name the section a subsection belongs to: 9.2 for a page
            # titled 9.2.1 is a signpost that lands the reader in the right place,
            # while 8.2 for 8.1.4 is a different section and fails.
            try:
                same = abs(float(n) - want_value) < 1e-9 or want.startswith(n + ".")
            except ValueError:
                same = (n == want or want.startswith(n + "."))
            if not same:
                problems.append(
                    f"{scene.get('id', '?')}: the card prints the number {n}, but the destination "
                    f"page is numbered {want} ({title!r}).")
                break
    return problems


_LICENCE_MARKER = re.compile(r"CC BY|CC-BY|MIT|BSD|GPL|Apache|CC0|licen|\u062a\u0631\u062e\u064a\u0635|\u0645\u0631\u062e", re.IGNORECASE)

# The ruled ways of saying a source grants no licence. They contain the same Arabic stem
# as a licence marker (\u062a\u0631\u062e\u064a\u0635), so they are stripped before the marker search:
# a phrase saying there is no licence is the opposite of a claim. Stripping the exact
# phrases rather than loosening the regex keeps a real marker visible, so a card that
# prints "no licence" and also prints CC BY-NC-ND still fails, which is the case worth
# catching. Only these exact strings, so a false claim cannot hide behind the word \u0644\u0627.
_NO_LICENCE_PHRASES = ("\u0627\u0644\u0645\u0635\u062f\u0631 \u0644\u0627 \u064a\u0630\u0643\u0631 \u062a\u0631\u062e\u064a\u0635\u064b\u0627", "\u0628\u0644\u0627 \u062a\u0631\u062e\u064a\u0635")


def _licence_norm(text):
    return re.sub(r"[\s\-]+", " ", (text or "")).strip().casefold()


def _strip_no_licence(text):
    """Remove the ruled no-licence phrases, leaving any real licence marker in place."""
    out = text or ""
    for phrase in _NO_LICENCE_PHRASES:
        out = out.replace(phrase, " ")
    return out


def _says_no_licence(text):
    return any(phrase in (text or "") for phrase in _NO_LICENCE_PHRASES)


LICENCES_TSV = os.path.normpath(os.path.join(
    os.path.dirname(os.path.abspath(__file__)), "..", "..", "video", "licences.tsv"))


def load_licences(path=None):
    """The per-book survey as a dict, keyed by book slug.

    One row per book, each licence read from the source with the URL it came from.
    This is the only place a card's licence marker may come from: library.json's
    licence field is prose for several books, and prose printed on a card reads as
    a licence claim we did not establish.
    """
    import csv
    path = path or LICENCES_TSV
    if not os.path.exists(path):
        return {}
    with open(path, encoding="utf-8") as fh:
        return {row.get("book_slug", ""): row for row in csv.DictReader(fh, delimiter="\t")}


LICENCE_WORDS = ("cc ", "cc-by", "by-nc", "by-sa", "by-nd", "mit", "gpl", "apache",
                "mpl", "bsd", "isc", "unlicense", "licen", "copyright", "\u00a9", "public domain")


def _strip_licence_parens(text):
    """Drop trailing bracketed groups that read as a licence, and only those.

    A card's credit can itself end in brackets that are part of the title, as in
    "The Little Schemer (Second Edition)"; stripping every trailing group would
    eat it. So a group is removed only when it names a licence or a copyright.
    """
    text = text.rstrip()
    while text.endswith(")"):
        stripped = _strip_trailing_paren(text)
        if stripped == text:
            break
        group = text[len(stripped):].strip().lower()
        if not any(word in group for word in LICENCE_WORDS):
            break
        text = stripped.rstrip()
    return text


def _strip_trailing_paren(text):
    """Drop a trailing bracketed group, including one with brackets inside it.

    The game-programming card read "(CC BY-NC-ND 4.0 (النص) / MIT (الشيفرة))" and a
    regex that stopped at the first closing bracket left the inner text behind.
    """
    text = text.rstrip()
    if not text.endswith(")"):
        return text
    depth = 0
    for i in range(len(text) - 1, -1, -1):
        if text[i] == ")":
            depth += 1
        elif text[i] == "(":
            depth -= 1
            if depth == 0:
                return text[:i].rstrip()
    return text


URL_RE = re.compile(r"(?:https?://)?(?:[a-z0-9-]+\.)+[a-z]{2,}(?:/[^\s·\u2066\u2069]*)?", re.I)
ISOLATED_URL_RE = re.compile("\u2066(" + URL_RE.pattern + ")\u2069", re.I)


def isolate_latin_urls(text):
    """Wrap every Latin URL in a left-to-right isolate.

    A closing card's licence line is set in an Arabic, right-to-left paragraph. A
    bare URL inside it is a run of neutral and Latin characters, so the bidi
    algorithm moves its punctuation to the wrong end: a URI ending in a slash
    renders with the slash in front, which is a different and wrong address on the
    card. Wrapping each URL in U+2066 ... U+2069 keeps it left-to-right whatever
    surrounds it, and costs nothing when the line is already Latin.

    A URL that already carries the pair is unwrapped first and wrapped again, so the
    decoration does not stack. It did stack: write_poster_at wrote the render-time
    spec back to the source until 20 Dec, so 51 closing notes carry the pair in the
    file, and every rebuild of those films would have added another nesting level.
    """
    if not text:
        return text
    while True:
        bare = ISOLATED_URL_RE.sub(lambda m: m.group(1), text)
        if bare == text:
            break
        text = bare
    return URL_RE.sub(lambda m: "\u2066" + m.group(0) + "\u2069", text)


ARABIC_PUNCT = "\u061b\u060c\u061f"


def tight_arabic_punct(text):
    """Arabic punctuation attaches to the word before it and is followed by one space.

    "Sriniously ؛ الترجمة" is the string that was wrong, not the renderer: ؛ belongs to the
    word it follows, with the space after it. Composed here so the separator is written the
    way it prints and the renderer's whitespace normalisation has nothing to do, which lets
    the credit test compare strings exactly instead of comparing letters (main, 20 Dec 2026).
    """
    out = re.sub(r"\s+([" + ARABIC_PUNCT + r"])", r"\1", str(text or ""))
    return re.sub(r"([" + ARABIC_PUNCT + r"])(?=\S)", r"\1 ", out)


def _card_note_parts(book, note, licences):
    """The credit and the marker the table says to append, read in one place.

    Returns (credit, marker) where marker is None when the row grants no marker or
    the credit already names the licence. The two forms below differ only in what
    they do with this pair, so the table is read once and cannot drift between them.
    """
    credit = tight_arabic_punct((note or "").strip())
    row = (licences or {}).get(book) or {}
    marker = (row.get("marker_required") or "").strip()
    licence_id = (row.get("licence_id") or "").strip()
    granted = (bool(marker) and marker.lower() not in ("none stated", "unverified")
               and licence_id.lower() != "none stated")
    # A note that already names the licence passes through untouched. The test is the
    # licence id appearing anywhere in the credit, not the exact bracketed marker: a
    # credit can carry its licence inside a longer bracket, as Crafting Interpreters
    # does with "(CC BY-NC-ND 4.0 for the text / MIT for the code)", and matching only
    # the bracketed form appended the same licence a second time. Appending is for a
    # credit that names no licence at all. (main, 14 Dec 23:12)
    named = bool(licence_id) and licence_id.casefold() in credit.casefold()
    if granted and (marker in credit or named):
        return credit, None, row
    credit = _strip_licence_parens(credit)
    if not granted:
        return credit, None, row
    return credit, marker, row


def card_note_plain(book, note, licences):
    """The closing card's licence line as source text: the credit, then the marker.

    This is the form that belongs in a spec, and it is the one an authoring script
    calls when it writes a closing note. The isolates card_note adds are a property of
    the frame, not of the line: a spec that carries them makes every later rebuild
    either reprint them or nest another pair, which is what happened on 20 Dec when
    the build wrote its in-memory spec back over the file and 51 closing notes kept
    the pair.

    A book whose row states no licence, or whose licence is unverified, prints the
    credit alone. A book whose row carries a marker prints exactly that marker,
    whatever the spec's own prose said: the spec is written from library.json,
    whose field is descriptive.
    """
    credit, marker, row = _card_note_parts(book, note, licences)
    text = _with_register_terms(credit, row)
    return text if marker is None else f"{text} {marker}"


def card_note(book, note, licences):
    """The same line as the card renders it: the marker and any URL in an isolate.

    A Latin run inside a right-to-left line moves under the bidi algorithm, so a
    bracketed licence opens the line instead of closing the credit it belongs to, and
    a URI renders with its slash at the wrong end. Wrapping it in U+2066 ... U+2069
    keeps it left-to-right whatever surrounds it. That is a fact about the frame, so
    it is applied here and never written into the file a spec is written from.
    """
    credit, marker, row = _card_note_parts(book, note, licences)
    if marker is None:
        return isolate_latin_urls(_with_register_terms(credit, row))
    return isolate_latin_urls(_with_register_terms(f"{credit} \u2066{marker}\u2069", row))


def _terms_norm(text):
    """A credit as it reads on the card: no isolates, one dash, one space, one case."""
    text = (text or "").replace("\u2066", "").replace("\u2069", "")
    for dash in ("\u2014", "\u2013", "\u2012", "\u2015", "\u2011"):
        text = text.replace(dash, "-")
    text = text.replace("&", " and ")
    return " ".join(text.split()).casefold()


def terms_group(row):
    """The bracketed terms group a register row's required_credit carries, or ""."""
    required = ((row or {}).get("required_credit") or "").replace("\u2066", "").replace("\u2069", "").rstrip()
    if not required.endswith(")"):
        return ""
    depth = 0
    for i in range(len(required) - 1, -1, -1):
        if required[i] == ")":
            depth += 1
        elif required[i] == "(":
            depth -= 1
            if depth == 0:
                return required[i:].strip()
    return ""


def _with_register_terms(credit, row):
    """The card carries the terms group its row requires, then the translation sentence.

    A book with a licence marker gets it appended above. A book with no marker - rights
    reserved, no licence to name - got nothing at all, so the reservation half of its own
    required_credit never reached the card: 38 use-the-index-luke cards printed half a
    credit, and the register carried the missing half the whole time.

    The group is the half that makes the claim, so it is appended when the credit does
    not already carry it. Appending the whole required_credit would print the book's name
    and its site a second time, which is why this appends the group and not the line.

    Guarded by the same condition the queue was measured with: a card that already
    carries its own group is untouched, which is every book except this one.
    """
    group = terms_group(row)
    if group and _terms_norm(group) not in _terms_norm(credit):
        credit = f"{credit} \u00b7 {group}" if credit else group
    sentence = ((row or {}).get("translation_line") or "").strip()
    if sentence and sentence not in credit:
        credit = f"{credit} \u00b7 {sentence}" if credit else sentence
    return credit


def _with_translation_line(credit, row):
    """The card also says the page is an Arabic translation, when the register says so.

    A credit names the source and its terms. It does not say that what the reader is
    watching is a translation, and on a book whose rights are reserved that is the claim
    that matters most: the reader is told the source, and nothing tells them the page is
    not the source.

    The register's translation_line is that sentence, one per book, and an empty value
    appends nothing - which is exactly what every card did before the column existed, so
    a book that has not been given one is unchanged rather than silently exempt. The
    empty values are counted by check-licences-table.py, because an empty column nobody
    can see is how half a credit shipped on 27 films.
    """
    sentence = ((row or {}).get("translation_line") or "").strip()
    if not sentence or sentence in credit:
        return credit
    return f"{credit} \u00b7 {sentence}" if credit else sentence


# Books this run exempted from the licence gate because their row says unverified. The
# caller clears it before a run and prints it after, so a run says which books were not
# judged rather than leaving the exemption invisible.
UNVERIFIED_SEEN = []


def gate_licence_line(spec, licences):
    """A closing card prints the licence its book's own statement grants, and no other.

    The reference is the per-book survey, one row per book, each licence read from
    the source with the URL it was read from. A book whose source grants a licence
    that needs a notice on redistribution must print that marker; a book whose
    source states no licence prints the source and authors only. OSTEP is the case
    that settled it: sixteen cards printed "(CC BY)" for a book whose preface says
    the usual copyright protections apply.

    A book marked unverified is not judged either way, so an unknown stays visible
    as an unknown rather than passing as clean.

    The weakness to know about: this compares the card against our table, so a
    wrong row passes clean. The table's rows are second-hand. Every builder must
    read its own book's licence source before rendering; this gate is the backstop,
    not the authority.
    """
    book = spec.get("book")
    row = (licences or {}).get(book)
    if not row:
        return []
    if "unverified" in (row.get("status") or "").lower() or (row.get("marker") or "").lower() == "unverified":
        # The skip is recorded, not silent. A book marked unverified is exempted from this
        # gate, and an exemption nobody can see is how a book stays unverified for years
        # while every run reports clean. The caller prints the set once.
        UNVERIFIED_SEEN.append(book)
        return []
    marker = (row.get("marker") or "").strip()
    problems = []
    for scene in spec.get("scenes") or []:
        if scene.get("template") != "closing":
            continue
        note = (scene.get("note") or "").strip()
        claim = _strip_no_licence(note)
        if not note:
            problems.append(
                f"{scene.get('id', '?')}: the closing card carries no licence line. {book} grants "
                f"{marker or 'no licence'} and the card must name the source and its licence.")
        elif marker and _says_no_licence(note):
            problems.append(
                f"{scene.get('id', '?')}: the closing card says there is no licence and also "
                f"carries a licence marker. {book}'s own statement grants {marker}, so the "
                f"no-licence line does not belong on the card.")
        elif marker and _licence_norm(marker) not in _licence_norm(claim):
            problems.append(
                f"{scene.get('id', '?')}: the closing card prints {note!r} but {book}'s own statement "
                f"grants {marker}, so the marker {marker} belongs on the card.")
        elif not marker and _LICENCE_MARKER.search(claim):
            problems.append(
                f"{scene.get('id', '?')}: the closing card prints {note!r}, which claims a licence. "
                f"{book}'s own statement grants none, so the card prints the source and authors only.")
    return problems


def gate_english_line(spec, probes):
    """Every card that draws an English title line must draw it, flush right.

    Two failures this catches, both of which shipped:

    - The field is in the spec and the template never draws it. Every closing card
      read Arabic-only that way, and a gate that reads the spec passes all of them.
    - The line is drawn on the wrong edge. `.title-en` is direction:ltr inside a
      stretched flex column, so its text-align defaulted to the left while the
      Arabic title, the byline and the url are flush right; the line read as
      detached from the column it belongs to.

    So the question is asked of the rendered card, through the probe's own record
    of where each line's text sits and where the h1 sits. The title card draws its
    English on `.en`, the others on `.title-en`, and both are checked the same way.
    """
    problems = []
    for scene in spec.get("scenes") or []:
        wanted = " ".join(str(scene.get("title_en") or "").split())
        if not wanted:
            continue
        # A card prints one name, once: when the English line is the same string as
        # the title (a page called DevSecOps in both languages), the template draws
        # the big line only, so there is no line to find and none to place.
        if wanted == " ".join(str(scene.get("title") or "").split()):
            continue
        sid = scene.get("id", "?")
        template = scene.get("template", "?")
        probe = probes.get(f"{sid}-A") or {}
        lines = list(probe.get("titleEn") or []) + list(probe.get("enLine") or [])
        drawn = [" ".join(str(line.get("text") if isinstance(line, dict) else line).split())
                 for line in lines]
        if wanted not in drawn:
            problems.append(
                f"{sid}: the {template} card should draw its English line {wanted!r} but "
                f"the rendered card carries {drawn or 'no English line at all'}. The spec "
                f"having the field is not the card showing it.")
            continue
        line = lines[drawn.index(wanted)]
        if not isinstance(line, dict) or "right" not in line:
            problems.append(
                f"{sid}: the probe on this card recorded no position for its English "
                f"line, so its placement was never checked. Re-render the card.")
            continue
        h1 = probe.get("h1Box") or {}
        if not h1.get("right"):
            continue
        if line["right"] < h1["right"] - 40:
            problems.append(
                f"{sid}: the {template} card draws {wanted!r} ending at x={line['right']} "
                f"while the Arabic title ends at x={h1['right']}, so the English line sits "
                f"on the wrong edge and reads as detached from the column it belongs to. "
                f"Right-align it with the title.")
    return problems


BIDI_DIGIT_COLON = re.compile(r"[0-9]\s*:")
# An Arabic-Indic number written with a Latin full stop: "\u0661\u0665.\u0666" where the card
# prints "\u0661\u0665\u066b\u0666". The page headings do this because one markup serves an
# English half and an Arabic half; a card does not copy it, because a card that prints
# a full stop in its head and a separator in its byline is inconsistent on one screen.
# (main, 16 Dec)
BIDI_AR_NUMBER_FULLSTOP = re.compile(r"[\u0660-\u0669]\s*\.\s*[\u0660-\u0669]")

# A sentence opening on a waw is a defect only when the waw is the conjunction.
# Testing the letter alone flagged every Arabic verb whose first radical is waw -
# وقعت، وصل، وضع، وجد - because the letter is the same either way. So the test is
# the word: strip the waw and ask whether what remains is one of the verb stems that
# carry the waw as a radical. A word that is not one of those is a conjunction, and
# "ومتعددة القيم" is still caught while "وقعت جريمة" is not.
# Words that stand on their own after a conjunction waw. The list is not a
# dictionary and does not try to be: it holds the shapes that actually appear at
# the head of a narration, and anything missing falls through to the stem test,
# which errs toward accepting a genuine verb. Add to it when a new shape is found
# rather than widening the stem list, because widening that one lets real
# conjunctions through - which is the defect this exists to close.
WAW_STANDALONE = {
    "\u0647\u0646\u0627\u0643", "\u0647\u0646\u0627\u0644\u0643", "\u0647\u0646\u0627", "\u0647\u0630\u0627",
    "\u0647\u0630\u0647", "\u0647\u0630\u0627\u0646", "\u0647\u0624\u0644\u0627\u0621", "\u0644\u0647\u0630\u0627",
    "\u0630\u0644\u0643", "\u062a\u0644\u0643", "\u0627\u0644\u0630\u064a", "\u0627\u0644\u062a\u064a",
    "\u0627\u0644\u0630\u064a\u0646", "\u0645\u0627", "\u0645\u0646", "\u0641\u064a", "\u0639\u0644\u0649",
    "\u0639\u0646", "\u0623\u0646", "\u0625\u0646", "\u0623\u0648", "\u0644\u0643\u0646", "\u0644\u0623\u0646",
    "\u0644\u0645\u0627\u0630\u0627", "\u062d\u064a\u0646", "\u0642\u0628\u0644", "\u0628\u0639\u062f",
    "\u0645\u0639", "\u0639\u0646\u062f", "\u0643\u0644", "\u0628\u0639\u0636", "\u063a\u064a\u0631",
}

# Words whose first letter is a waw that belongs to the word, not to the conjunction
# before it: وحدة is the noun "the unit", وسيطة is "middleware", وراء is "behind".
# Dropping the waw leaves حدة, سيطة, راء - none of which is a word - so the finding asked the
# author to damage a correct sentence. It fired on وحدة on 19 Dec and did exactly that.
#
# This list is data, in one place, and it is the only way to tell the two apart without a
# dictionary. The alternative - fire only on a standalone waw token - was measured and
# rejected: 767 of the 834 findings in the tree open on a word beginning with waw and are
# genuine clitics (وفي 113, وما 29, وبهذا 19, ومن 17), so that rule would clear the false
# positives by going quiet on almost every real one, and the next film would be built with
# وفي at the head of a line and nothing would say so.
#
# Add a word when the tree turns one up; do not widen it to a prefix, because وقت is the
# noun and وقد is و + قد.
WAW_WORD_INITIAL = {
    "وحدة",   # the unit
    "وصل",    # arrival, to arrive
    "وقت",    # time
    "وضع",    # situation, to put
    "وسط",    # middle
    "ورق",    # paper
    "وجد",    # to find
    "وراء",   # behind
    "وسيطة",  # middleware
}

WAW_VERB_STEMS = {
    "\u0642\u0639",   # وقع
    "\u0635\u0644",   # وصل
    "\u0636\u0639",   # وضع
    "\u062c\u062f",   # وجد
    "\u0644\u062f",   # ولد
    "\u0642\u0641",   # وقف
    "\u0639\u062f",   # وعد
    "\u062c\u0647",   # وجه
    "\u0632\u0646",   # وزن
    "\u0635\u0641",   # وصف
    "\u062f\u0639",   # ودع
    "\u0641\u0649",   # وفى
    "\u0647\u0628",   # وهب
    "\u0631\u062b",   # ورث
    "\u062b\u0642",   # وثق
    "\u0643\u0644",   # وكل
    "\u0644\u064a",   # ولي
    "\u0645\u0636",   # ومض
    "\u0647\u0646",   # وهن
}


def opens_on_clitic_waw(narration):
    """Whether a narration opens on a waw that is the conjunction, not a radical."""
    text = (narration or "").strip()
    if not text.startswith("\u0648") or len(text) < 2:
        return False
    # A diacritic between the waw and the stem - وَلَدٌ - would otherwise be read as
    # part of the stem, so the marks come out before the prefix is compared.
    rest = re.sub(r"[\u064b-\u0652\u0670]", "", text[1:]).lstrip()
    if len(rest) < 2:
        return False
    # A two-letter stem test alone is not enough: "وهناك" reads as وَ + "هناك" (there),
    # but "هن" is also the stem of وهن, so the commonest conjunction shape of all
    # passed the gate. The author of the mit-6100l book found that by hand on
    # 19 Dec, after the gate had passed 52 scenes of the same shape. So the test
    # now asks the narrower question first: is the rest of the word something that
    # stands on its own? If it is, the waw is the conjunction, whatever the first
    # two letters spell. The stem list then covers the genuine assimilated verbs
    # (وَلَد، وَجَد، وَهَن) that no reader would call a conjunction.
    word = re.split(r"[\s\u060c\u061b\u061f.,:!?()\[\]]", rest, maxsplit=1)[0]
    # A word whose own first letter is the waw is not a conjunction, whatever its second
    # letter spells. This is asked first: it is a statement about the word, and the tests
    # below are about what follows a conjunction.
    if "\u0648" + word in WAW_WORD_INITIAL:
        return False
    if word in WAW_STANDALONE:
        return True
    return rest[:2] not in WAW_VERB_STEMS

BIDI_WAW_LATIN = re.compile(r"^\s*\u0648\s+[A-Za-z0-9]")


def gate_bidi(spec):
    """Lines whose Latin and Arabic reorder when drawn right to left.

    Two shapes reached a delivered film and no gate saw them, only a 3x crop:

    - A kicker written "1:M and 1:1" draws as "M and 1:1:1", because a colon
      after a digit inside an RTL line reorders the run. "M:N" is fine: the
      colon follows a letter, not a digit.
    - An item opening "\u0648 n-ary:" draws with the waw after the Latin token,
      because a bare conjunction next to a Latin run is reordered the same way.

    The same conjunction at the start of a narration clip is where a recogniser
    mis-segments and a listener hears "\u0623\u0648" instead of "\u0648", so it is
    refused there too: one rule, enforced in one place.
    """
    problems = []
    # The head is not a scene, so it is checked before them: an Arabic-Indic number in
    # the head with a Latin full stop is the shape that put "\u0661\u0665.\u0666" beside a byline
    # reading "\u0661\u0665\u066b\u0661\u0660" on the same card.
    for field in ("head_left", "head_right"):
        value = spec.get(field) or ""
        if BIDI_AR_NUMBER_FULLSTOP.search(value):
            problems.append(
                f"{field} {value!r} puts a Latin full stop inside an Arabic-Indic number; "
                f"a card prints the Arabic decimal separator \u066b, so write \u0661\u0665\u066b\u0666 "
                f"not \u0661\u0665.\u0666")
    for scene in spec.get("scenes", []):
        sid = scene.get("id", "?")
        for field in ("title", "title_en", "byline", "note", "url", "eyebrow", "eyebrow_en"):
            value = scene.get(field) or ""
            if BIDI_AR_NUMBER_FULLSTOP.search(value):
                problems.append(
                    f"{sid}: {field} {value!r} puts a Latin full stop inside an Arabic-Indic "
                    f"number; a card prints the Arabic decimal separator \u066b")
        lines = [("kicker_en", scene.get("kicker_en") or "")]
        lines += [("item", it) for it in (scene.get("items") or [])]
        for field, line in lines:
            if BIDI_DIGIT_COLON.search(line):
                problems.append(
                    f"{sid}: {field} {line!r} puts a colon after a digit; inside an "
                    f"RTL line that reorders the run (\"1:M and 1:1\" draws as "
                    f"\"M and 1:1:1\"). Write the ratio in words, as "
                    f"\"One-to-many and one-to-one\".")
            if BIDI_WAW_LATIN.search(line):
                problems.append(
                    f"{sid}: {field} {line!r} sets a bare waw against a Latin token; "
                    f"the waw is drawn after the Latin run. Start the line on the "
                    f"Latin token or on the Arabic noun, without the conjunction.")
        narration = (scene.get("narration") or "").strip()
        if opens_on_clitic_waw(narration):
            problems.append(
                f"{sid}: narration opens on a bare waw {narration[:40]!r}. The waw "
                f"is a clitic, not a word, and a clip is watched alone: drop it and "
                f"the sentence usually stands on its own (\u0648\u0641\u064a \u0627\u0644\u0635\u0641\u062d\u0629 \u0627\u0644\u062a\u0627\u0644\u064a\u0629 -> "
                f"\u0641\u064a \u0627\u0644\u0635\u0641\u062d\u0629 \u0627\u0644\u062a\u0627\u0644\u064a\u0629, \u0648\u0645\u0639 \u0630\u0644\u0643 -> \u0645\u0639 \u0630\u0644\u0643, "
                f"\u0648\u0645\u0627 \u064a\u0633\u062a\u062d\u0642 \u0623\u0646 \u064a\u0628\u0642\u0649 -> \u0645\u0627 \u064a\u0633\u062a\u062d\u0642 \u0623\u0646 \u064a\u0628\u0642\u0649). Rewrite the "
                f"clause only when the drop leaves something that is not a sentence "
                f"start; the count this gate reports is openings, not defects.")
    return problems


ANOMALY_WAHAWID = re.compile(r"\u0634\u0648\u0627\u0647\u062f(?!\s+\u0627\u0644\u0642\u0628\u0631|\s+\u0627\u0644\u0642\u0628\u0648\u0631)")
ANOMALY_SHAWADH = re.compile(r"\u0634\u0648\u0627\u0630[\u0651]?(?!\s*[\u0625\u0627]\u062d\u0635\u0627\u0626\u064a)")
ANOMALY_WITNESS = re.compile(
    r"\u0634\u0627\u0647\u062f\s+(?:\u0627\u0644)?(?:\u062d\u0630\u0641|\u0627\u0644\u062d\u0630\u0641|"
    r"\u0625\u062f\u0631\u0627\u062c|\u0627\u0644\u0625\u062f\u0631\u0627\u062c|"
    r"\u062a\u062d\u062f\u064a\u062b|\u0627\u0644\u062a\u062d\u062f\u064a\u062b)")


def gate_anomaly_term(spec):
    """An anomaly is \u0634\u0630\u0648\u0630, never \u0634\u0648\u0627\u0647\u062f and never \u0634\u0648\u0627\u0630.

    The db-design translation used \u0634\u0648\u0627\u0647\u062f, which means evidences or
    testimonies, for the three anomalies, and \u0634\u0648\u0627\u0630 carries an everyday
    Egyptian sense that a student hears before the database one. Both reached a
    voiced clip before any gate saw them, so they are refused here.

    Two shapes are correct elsewhere in the library and are allowed: \u0634\u0648\u0627\u0647\u062f
    \u0627\u0644\u0642\u0628\u0631 is a tombstone in the hash-table chapters, and \u0634\u0648\u0627\u0630 \u0625\u062d\u0635\u0627\u0626\u064a\u0629 is a
    statistical outlier. A singular \u0634\u0627\u0647\u062f is a witness and is fine on its
    own; it is refused only in the anomaly phrases (\u0634\u0627\u0647\u062f \u0627\u0644\u062d\u0630\u0641 and
    its siblings), which is where the same translation used it.
    """
    problems = []
    for scene in spec.get("scenes", []):
        sid = scene.get("id", "?")
        fields = [("narration", scene.get("narration") or ""),
                  ("title", scene.get("title") or ""),
                  ("byline", scene.get("byline") or ""),
                  ("note", scene.get("note") or "")]
        fields += [("item", it) for it in (scene.get("items") or [])]
        for field, text in fields:
            if not text:
                continue
            if ANOMALY_WAHAWID.search(text):
                problems.append(
                    f"{sid}: {field} {text[:80]!r} calls an anomaly \u0634\u0648\u0627\u0647\u062f. "
                    f"\u0634\u0648\u0627\u0647\u062f means evidences; the term is \u0634\u0630\u0648\u0630, and the "
                    f"three together are \u0627\u0644\u0634\u0630\u0648\u0630\u0627\u062a \u0627\u0644\u062b\u0644\u0627\u062b\u0629.")
            if ANOMALY_SHAWADH.search(text):
                problems.append(
                    f"{sid}: {field} {text[:80]!r} uses \u0634\u0648\u0627\u0630 for an anomaly. Its everyday "
                    f"sense arrives first for an Egyptian listener; write \u0634\u0630\u0648\u0630.")
            if ANOMALY_WITNESS.search(text):
                problems.append(
                    f"{sid}: {field} {text[:80]!r} writes \u0634\u0627\u0647\u062f with an anomaly word; the "
                    f"anomaly is \u0634\u0630\u0648\u0630 (\u0634\u0630\u0648\u0630 \u0627\u0644\u062d\u0630\u0641, \u0634\u0630\u0648\u0630 \u0627\u0644\u0625\u062f\u0631\u0627\u062c, \u0634\u0630\u0648\u0630 \u0627\u0644\u062a\u062d\u062f\u064a\u062b).")
    return problems


def gate_render(probes):
    problems = []
    for name, probe_result in probes.items():
        if probe_result.get("missing_probe"):
            why = probe_result.get("probe_error")
            problems.append(f"{name}: card was not checked "
                            + ("(the probe threw: %s)" % why if why else
                               "(cached without a probe record); delete its PNG to re-render it"))
        for leak in probe_result.get("leaks", []):
            problems.append(f"{name}: HTML entity printed as text -> {leak!r}")
        # The running head's invariant is that its two halves never intersect. "One line" was a
        # proxy for that, and the proxy became wrong when wrap mode started putting the book name
        # on its own second line beside a whole chapter head: the layout was changed to produce
        # exactly what the check refused. The two guards below keep the relaxation from opening a
        # hole - a wrapped book name is fine, an unbounded one is not, and a line may not break
        # inside a parenthetical pair.
        halves = {r.get("half"): r for r in (probe_result.get("headRects") or [])}
        l, r = halves.get("head_left"), halves.get("head_right")
        if l and r:
            if (l["right"] > r["left"] and l["left"] < r["right"]
                    and l["bottom"] > r["top"] and l["top"] < r["bottom"]):
                problems.append(
                    f"{name}: the two head halves are painted over each other -> head_left spans "
                    f"x {l['left']}-{l['right']} and head_right spans x {r['left']}-{r['right']}; "
                    f"one field was given less room than its own words need, so its words land on "
                    f"the other field.")
            row = probe_result.get("headRow")
            if row and r["width"] > row + 0.5:
                problems.append(
                    f"{name}: the chapter head alone is {r['width']}px wide in a {row}px row; a "
                    f"head wider than the row it sits in is too long at its source, so the fix is "
                    f"the head, not the layout.")
        for head in probe_result.get("headLines") or []:
            if head.get("lines", 1) > 3:
                problems.append(
                    f"{name}: the {head.get('half', 'head')} takes {head.get('lines')} lines -> "
                    f"{head.get('text')!r}; three is the cap, and past it the head is a paragraph "
                    f"above the card rather than a running head.")
            for bad in head.get("broken") or []:
                problems.append(
                    f"{name}: a head line breaks inside a parenthetical pair -> {bad!r}; a paren "
                    f"that opens has to close on the same line.")
        for item in probe_result.get("clippedX") or []:
            problems.append(
                f"{name}: a code line is wider than its box -> {item.get('line')!r} "
                f"({item.get('lineW')}px in {item.get('clientW')}px); the block clips "
                f"it sideways and the bottom edge still looks fine. Wrap the line, "
                f"shorten it, or split the snippet across two cards.")
        for item in probe_result.get("overflow", []):
            problems.append(
                f"{name}: text leaves its box -> <{item['tag']} class=\"{item['cls']}\"> "
                f"{item['text']!r} ({item['scrollW']}>{item['clientW']}px)")
        for item in probe_result.get("painted") or []:
            problems.append(
                f"{name}: a painted box leaves the frame -> <{item['tag']} "
                f"class=\"{item['cls']}\"> {item['what']} (bottom {item['bottom']}, "
                f"right {item['right']}); the text inside it can measure inside the "
                f"frame while the background it paints is cut off by the edge.")
        for item in probe_result.get("clippedY") or []:
            problems.append(
                f"{name}: a block is taller than its box -> <{item['tag']} "
                f"class=\"{item['cls']}\"> {item['scrollH']}px in {item['clientH']}px; "
                f"the last lines are cut and the box never grows. Split it, or "
                f"shrink the type.")
    return problems


# The frame edge keeps clear of painted content, measured on the card PNG rather
# than on the page. A card shipped with its code block's tan background running
# off the bottom edge while every element box measured inside the frame: the
# padding lives on the wrapper, so the box the probe watched was 22px inside the
# one that paints. Nothing that measures boxes can see that.
# Both numbers are the theme's, not this file's: the stage is its canvas and the
# tight band is the gap between its card zone and the frame edge. This gate used
# to carry 24 and 64 while the theme declared a zone ending 104px above the edge,
# so a card that ended at 90px was inside the theme's margin and outside the
# gate's note band, and produced nothing at all.
STAGE = (theme.STAGE_W, theme.STAGE_H)
PAINT_FLOOR = 24        # painted content this close to the frame edge is a clipped card
PAINT_TIGHT = STAGE[1] - theme.CARD_ZONE_BOTTOM   # the theme's own card zone
PAPER_TOLERANCE = 8     # grey levels of noise allowed around the card's paper


def painted_bottom(png, band=None):
    """The lowest row of a card PNG that carries ink, in stage pixels, or None.

    The card's paper is one flat colour, so the most common byte in the bottom
    band is the paper and any row that differs from it carries content. Read
    from pixels so a wrapper's background counts, which is the whole point.
    """
    band = int(band or (PAINT_TIGHT + PAINT_FLOOR))
    w, h = STAGE
    top = max(0, h - band)
    band = min(band, h - top)
    # Bytes, not text: _run decodes stdout, and a grey frame is not UTF-8.
    res = subprocess.run(["ffmpeg", "-v", "error", "-i", png, "-vf",
                          f"crop={w}:{band}:0:{top},format=gray", "-f", "rawvideo", "-"],
                         capture_output=True)
    data = res.stdout
    if len(data) < w * band:
        return None
    # The paper comes from the margin, not from the most common byte in the band. On a card
    # whose bottom band is mostly code block, the block's beige is close enough to the paper's
    # count to win, and every real paper row below it then reads as ink: mit-6100l lecture-06
    # exercises p03 reported "0px clear" where the true clearance was 14px. A mode over a band
    # that may be full of something is a guess that is usually right; the margin is paper by
    # construction, because the card zone starts 96px in from each edge.
    margin = 40
    strip = b"".join(data[r * w:r * w + margin] for r in range(band))
    paper = Counter(strip).most_common(1)[0][0] if strip else Counter(data).most_common(1)[0][0]
    for r in range(band - 1, -1, -1):
        row = data[r * w:(r + 1) * w]
        if max(abs(b - paper) for b in row) > PAPER_TOLERANCE:
            return top + r
    return None


def painted_clearances(cards):
    """cards: [(name, png)] -> (name, png, clearance) for every card that could be read.

    One walk, so the gate that refuses a card and the runner that keeps its frame cannot
    disagree about which card failed. A card that cannot be read is not yielded, and both
    callers treat absence as nothing to say.
    """
    for name, png in cards:
        if not png or not os.path.exists(png):
            continue
        low = painted_bottom(png)
        if low is None:
            continue
        yield name, png, STAGE[1] - 1 - low


def painted_failures(cards):
    """The cards the painted gate refuses, with the clearance each was refused for.

    The runner keeps these frames beside the run's output. A gate whose number cannot be
    reproduced from a stored artifact is a gate nobody can audit, and the frame is the only
    record of the reading: the card PNGs live in a work tree that is thrown away, so a number
    that is questioned later has nothing left to be checked against.
    """
    return [(name, png, clearance)
            for name, png, clearance in painted_clearances(cards)
            if clearance < PAINT_FLOOR]


def gate_painted(cards, heads=None):
    """cards: [(name, png)] -> (problems, notes).

    A card whose painted content reaches the frame edge is clipped and fails;
    one that comes close is reported, because the theme's card zone ends
    PAINT_TIGHT px above the edge and a card that ignores it is worth a look, not
    a refusal. Both numbers come from the theme: the floor is the frame edge, the
    band is where the theme says its card zone stops.
    """
    problems, notes = [], []
    for name, png, clearance in painted_clearances(cards):
        if clearance < PAINT_FLOOR:
            # When the head wrapped, say so here. The clearance number alone sends the next
            # person looking at the body when the cause was the head, and the band the head grew
            # is the space the body lost.
            head = (heads or {}).get(name) or {}
            lines, pitch = head.get("lines") or 1, head.get("pitch") or 0
            cause = ""
            if lines > 1:
                cause = (" The running head wrapped to %d lines and the band grew %dpx, which is "
                         "where the body's clearance went." % (lines, (lines - 1) * pitch))
            problems.append(
                f"{name}: painted content runs into the bottom edge ({clearance}px "
                f"clear of it); the frame cuts the background off. Trim a line, "
                f"shrink the type, or split the card." + cause)
        elif clearance < PAINT_TIGHT:
            notes.append(f"{name}: painted content ends {clearance}px from the "
                         f"bottom edge; the card zone keeps {PAINT_TIGHT}px")
    return problems, notes


# The fields that carry a card's copy. Everything else on a scene is timing,
# identity or a number the renderer derives, and none of it is what a viewer reads.
CARD_COPY_SKIP = {"id", "template", "narration", "reveal_at", "duration", "url",
                  "poster", "voice", "fps", "size", "title_px", "item_px", "item_pad"}


def scene_copy(spec):
    """Each scene's card copy beside the narration that reads it. No judgement.

    Every gate in this file compares a film with itself, so a card that names no
    left child while the voice names it passes all of them: each half is
    internally consistent. A term-by-term comparison was measured against the
    whole tree before it was built and notes 18 to 21 percent of scenes in every
    formulation, because a card is a headline and a narration is a sentence and
    their words differ by design - a list nobody would read.

    So this does not judge. It puts the two texts where a person reads them once
    per film, which is how the one defect of this class was found: somebody read
    three bullets against the sentence under them.
    """
    out = []
    for scene in spec.get("scenes") or []:
        parts = []
        for key, value in scene.items():
            if key in CARD_COPY_SKIP:
                continue
            if isinstance(value, str):
                parts.append(value)
            elif isinstance(value, (list, tuple)):
                parts.extend(str(v) for v in value if isinstance(v, str))
        out.append({"id": scene.get("id"),
                    "card": " ".join(p.strip() for p in parts if p.strip()),
                    "narration": (scene.get("narration") or "").strip()})
    return out


def gate_provenance(spec):
    """A spec must say which page it belongs to.

    A delivered video without provenance.page loses its link back to the lesson
    it belongs to, and the only place that shows is a line in qc.json reading
    "page (none declared)": a quiet way to ship an orphan. The page is the one
    field that cannot be recovered from the finished video, so the build refuses
    the spec instead of recording the absence.
    """
    page = ((spec.get("provenance") or {}).get("page") or "").strip()
    if page:
        return []
    return ["spec has no provenance.page: the video would lose its link back to "
            "the lesson page and qc.json would record 'page (none declared)'. Add "
            "provenance.page as content/<book>/<page>.md."]


CODE_DWELL = 15.0
# What the build gives a card: LEAD of silence before the first scene, TAIL after
# the last, and nothing in between. A short card is lengthened by writing silence
# into the clip itself, which is why the floor below is fixed and not a function
# of the clip: a cap that moved with the clip could never be reached by padding
# it, since padding raises both sides of the comparison by the same amount.
def builder_pads(scene):
    """The lead and tail the build gives this scene, asked of the builder itself.

    These were copied into this file once, and a copy is what lets a gate's number
    drift from the number it is judging. The import is local because the builder
    imports this module.
    """
    try:
        import build                      # PYTHONPATH=scripts/video, as the tests run it
    except ImportError:                   # imported as a package
        from scripts.video import build
    lead = build.LEAD
    tail = build.tail_for(scene) if scene is not None else build.TAIL
    return lead, tail


CODE_DWELL_BASELINE = "video/code-dwell-baseline.tsv"


def load_code_dwell_baseline(path=CODE_DWELL_BASELINE):
    """Code cards served under the floor that were built before the floor landed.

    The floor is a rule for films built after it. A hard floor with no exception
    blocks every film made before it, which is most of the library, and a gate
    that fails a whole class of things that were correct when they were made is
    the shape this pipeline has spent a day removing. So a row here passes its own
    card and nothing else, and the table may only shrink: a row whose card now
    reaches the floor is reported as stale, so the fix and the row come out in the
    same commit. A row carries the measured dwell and the date the floor landed,
    so a new defect cannot be laundered in by appending a path.

    A row is keyed by (page, card), not by card alone. Scene ids are not unique
    across the library - sicp-c0-frontmatter-p01 is a card id in four different
    films - so a table keyed by the id would let one film's row excuse the same
    id in every other film that happens to use it. Keyed by page and card, every
    one of the 1,206 code cards in the tree is its own row, and a row excuses the
    card it names and no other.
    """
    rows, bad = {}, []
    try:
        with open(path, encoding="utf-8") as f:
            text = f.read().split("\n")
    except OSError:
        return rows, bad
    for n, row in enumerate(text, 1):
        if not row.strip() or row.lstrip().startswith("#"):
            continue
        cols = row.split("\t")
        if cols[0].strip() == "book":
            continue
        if len(cols) < 6:
            bad.append(f"{path}:{n}: a row needs book, page, film, card, dwell and the floor date")
            continue
        book, page, film, card, dwell, floor_on = (c.strip() for c in cols[:6])
        if not card or not dwell or not floor_on:
            bad.append(f"{path}:{n}: {card or page} is listed with no dwell or no floor date")
            continue
        try:
            rows[(page, card)] = {"book": book, "page": page, "film": film,
                                  "dwell": float(dwell), "floor_landed": floor_on}
        except ValueError:
            bad.append(f"{path}:{n}: {card} carries {dwell!r} where a measured dwell belongs")
    return rows, bad


def gate_code_dwell(spec, durations, clip_durations=None, notes=None):
    """A card carrying code has to stay up long enough to read it.

    A scene's length is its clip plus the lead on the first scene or the tail on
    the last, never the spec's `duration`, which is a staging estimate the
    timeline ignores. A card whose narration runs 12.7s is therefore on screen
    for 12.7s however long the spec claims.

    The floor is fifteen seconds and it does not move. Silence written into the
    clip's tail is the documented way to reach it, and gate_audio caps any one
    silence span at SILENCE_MAX, so a clip of 12s or more can reach the floor
    that way. Below that the pad cannot get there and the scene needs more
    narration; the gate says which of the two it is asking for.
    """
    problems = []
    baseline, baseline_bad = load_code_dwell_baseline(CODE_DWELL_BASELINE)
    print(f"code-dwell: {len(baseline)} baseline row(s) recorded under the {CODE_DWELL:.0f}s "
          f"floor; the table may only shrink", flush=True)
    problems.extend(baseline_bad)
    page = (spec.get("provenance") or {}).get("page") or ""
    scenes = spec.get("scenes") or []
    for scene, dur in zip(scenes, durations):
        if not (scene.get("code") or "").strip():
            continue
        sid = scene.get("id", "?")
        key = (page, sid)
        if dur + 1e-6 >= CODE_DWELL:
            if key in baseline:
                problems.append(
                    f"{sid}: reaches the {CODE_DWELL:.0f}s floor now ({dur:.2f}s) but is still "
                    f"listed in {CODE_DWELL_BASELINE}; remove the row in the same commit")
            continue
        if key in baseline:
            continue
        deficit = CODE_DWELL - dur
        clip = (clip_durations or {}).get(scene.get("id"))
        if clip is not None and clip + SILENCE_MAX < CODE_DWELL:
            more = f" It needs about {deficit:.1f}s more narration"
            words = (scene.get("narration") or "").split()
            if clip and words:
                rate = len(words) / clip
                if rate > 0:
                    more += (f", roughly {int(deficit * rate) + 1} more words at this "
                             f"scene's own {rate:.1f} words a second")
            more += ("; the narration is the only lever at this length, because even "
                     f"{SILENCE_MAX:.0f}s of padding only reaches {clip + SILENCE_MAX:.2f}s.")
        else:
            more = (f" Pad up to {SILENCE_MAX:.0f}s of silence into the clip's tail, which "
                    f"is the dead-air gate's limit, to reach {CODE_DWELL:.0f}s; the "
                    "narration itself is not slowed down or cut.")
        lead, tail = builder_pads(scene)
        problems.append(
            f"{sid}: a code card is on screen for {dur:.2f}s, under the "
            f"{CODE_DWELL:.0f}s floor. A card's length is its narration clip plus "
            f"{lead:.2f}s of lead on the first scene or {tail:.2f}s of tail on the last."
            + more)
    return problems


PAPER_TOLERANCE_RGB = 8   # H.264 and the 4:2:0 chroma move a flat colour by a couple of levels


def paper_mismatch(got, want=None, tolerance=PAPER_TOLERANCE_RGB):
    """The message for a film whose background is not the theme's paper, or None.

    assemble.py fills the gaps between segments and fades to the paper colour.
    That colour used to be a constant of its own in assemble.py, so a theme change
    left assembled films on the old paper with nothing to say so. The corner of a
    frame is paper on every template, which is what makes this cheap to check.
    """
    want = want or theme.PAPER_RGB
    if got is None or want is None:
        return None
    if max(abs(a - b) for a, b in zip(got, want)) <= tolerance:
        return None
    return (f"the film's background is rgb{tuple(got)}, the theme's paper is "
            f"rgb{tuple(want)}: the segments were assembled on the old colour")


def film_paper(video, at=3.0):
    """The background colour of one frame of a delivered film, or None."""
    res = subprocess.run(["ffmpeg", "-v", "error", "-ss", str(at), "-i", video,
                          "-frames:v", "1", "-vf", "crop=8:8:0:0,format=rgb24",
                          "-f", "rawvideo", "-"], capture_output=True)
    data = res.stdout
    return (data[0], data[1], data[2]) if len(data) >= 3 else None


def gate_media(video, expected_duration, audio_duration=None, segments=1, size=None):
    problems = []
    info = probe(video)
    streams = info.get("streams", [])
    v = next((s for s in streams if s.get("codec_type") == "video"), None)
    a = next((s for s in streams if s.get("codec_type") == "audio"), None)
    if not v:
        return ["no video stream"]
    duration = float(v.get("duration") or info.get("format", {}).get("duration") or 0)
    # Every segment rounds to the frame grid, so a correct long video drifts by
    # up to a frame per segment. Allow that budget rather than failing renders
    # that are in sync.
    budget = (segments + 1) / 30.0 + 0.02
    if abs(duration - expected_duration) > max(budget, FPS_TOLERANCE + 0.02):
        problems.append(f"video duration {duration:.2f}s != planned {expected_duration:.2f}s")
    # The size to compare against is the one the spec declares, not a copy kept
    # here: a spec asking for 3840x2160 was judged against this file's 1920x1080
    # and passed. STAGE is the fallback for a spec that declares nothing.
    want = (int(size[0]), int(size[1])) if size else STAGE
    if (v.get("width"), v.get("height")) != want:
        problems.append(f"resolution {v.get('width')}x{v.get('height')}, expected "
                        f"{want[0]}x{want[1]}")
    if v.get("codec_name") != "h264":
        problems.append(f"video codec {v.get('codec_name')}, expected h264")
    if audio_duration is not None and a:
        ad = float(a.get("duration") or 0)
        if abs(ad - expected_duration) > 0.08:
            problems.append(f"audio {ad:.2f}s vs video {expected_duration:.2f}s")
    paper = paper_mismatch(film_paper(video))
    if paper:
        problems.append(paper)
    return problems


def size_warning(video, line=PER_FILE_REPORT_BYTES):
    """The delivered file's size, reported and never failed.

    Quality leads: a lesson is encoded at the quality the standard names and
    whatever it weighs is what it weighs. What we watch is the total, so this
    returns a line to print, never a problem for a gate.
    """
    size = os.path.getsize(video)
    if size > line:
        return (f"{size / 1e6:.2f} MB, over the {line / 1e6:.0f} MB line we used to "
                f"cap at: reported, not refused")
    return None


def silence_cap(end, total, closing_pad=0.0):
    """The dead-air cap for one span, with the builder's own pad allowed for.

    A closing scene's pad is written after the narration, so the pad and the
    clip's own trailing silence merge into a single span. Capping that span at
    SILENCE_MAX refuses every closing card the moment the pad reaches the cap,
    which it now does. Interior dead air keeps the plain cap: the allowance is
    for the span the builder itself padded, and the pad is asked of the builder
    rather than copied here.
    """
    if closing_pad and total is not None and end >= total - 0.15:
        return SILENCE_MAX + closing_pad
    return SILENCE_MAX


def gate_audio(video, true_peak=TRUE_PEAK_MAX, closing_pad=0.0):
    problems = []
    stats = loudness(video)
    if stats:
        try:
            integrated = float(stats["input_i"])
            peak = float(stats["input_tp"])
        except (KeyError, ValueError):
            integrated = peak = None
        if integrated is not None:
            if abs(integrated - LOUDNESS_TARGET) > LOUDNESS_TOLERANCE:
                problems.append(f"integrated loudness {integrated} LUFS, target {LOUDNESS_TARGET}")
            if peak > true_peak:
                problems.append(f"true peak {peak} dBTP clips (max {true_peak})")
    top = max_volume(video)
    if top is not None and top < -12:
        problems.append(f"max volume {top} dB: the narration is barely there")
    total = None
    try:
        total = float(probe(video).get("format", {}).get("duration"))
    except (AttributeError, TypeError, ValueError):
        total = None
    for start, end in silence_spans(video):
        cap = silence_cap(end, total, closing_pad)
        if end - start > cap:
            problems.append(f"silence {start:.1f}-{end:.1f}s ({end - start:.1f}s long)")
    return problems


def gate_cuts(video, scene_starts, scene_pngs, workdir, intended_dips=None):
    problems = []
    spans = black_spans(video)
    if intended_dips is not None and len(spans) > intended_dips + 2:
        problems.append(f"{len(spans)} black spans, expected about {intended_dips}")
    for start, end in spans:
        if end - start > 0.6:
            problems.append(f"black from {start:.2f}s to {end:.2f}s ({end - start:.2f}s)")
    # The closing card is located in the delivered film, not taken from the caller's
    # estimate. scene_starts is the spec's cumulative timeline, and a re-cut places the
    # card at the picture's own anchor, which sits a dip (0.2-0.6 s) later. Sampling at
    # the estimate compared the OLD card's last half-second with the new one and read
    # 0.898 against a 0.90 floor on missing-semester/course-shell while the card itself
    # scored 0.992. So the last scene's frame is taken from the last plateau of
    # unchanged frames - the same measurement the cut uses - and both numbers are
    # printed, so a future disagreement is visible instead of being settled by whichever
    # one the gate happened to use.
    located = None
    if scene_pngs:
        try:
            import closing_card
            located = closing_card.closing_start(video)
        except Exception:                      # noqa: BLE001 - a check may not crash the gate
            located = None
        if located is None:
            problems.append("the closing card could not be located in the delivered film, "
                            "so the last scene was not judged")
    for i, (start, png) in enumerate(zip(scene_starts, scene_pngs)):
        if png is None:
            continue
        at = start
        if i == len(scene_pngs) - 1 and located is not None:
            at = located
        score = frame_ssim(video, at + 0.45, png, workdir)
        if score < SSIM_MIN:
            where = (f"scene {i + 1} at {at:.2f}s" if at == start
                     else f"scene {i + 1} at its located start {at:.2f}s "
                          f"(the spec's cumulative says {start:.2f}s)")
            problems.append(f"{where} does not match its card (SSIM {score:.3f})")
    return problems


def gate_poster_fade(block):
    """Problems with a poster sampled inside its card's fade, or that cannot be judged.

    The poster is one frame a reader meets at thumbnail size, and the card's A-to-B
    reveal is a crossfade centred on reveal_at. A frame from inside that blend shows
    the items half-drawn: neither the first state nor the finished card, and the one
    moment that is never acceptable. Pre-fade and post-fade both read.

    This judges the fact the build wrote down rather than the film: the mux records the
    reveal it encoded, the blend it drew around it, and where the poster was sampled, so
    the question is answerable from the tree with no decode. A film built before those
    fields existed is reported as unjudged, not as passing - a poster nobody checked is
    not a poster that agrees.
    """
    block = block or {}
    at = block.get("at")
    reveal = block.get("reveal_at")
    if reveal is None:
        # No reveal recorded means the card never crossfades, so no frame of it can be
        # inside a blend. Clean on the fact, and not the same case as a poster whose
        # position was never recorded: only this one is a pass.
        return []
    if at is None:
        return ["unjudged: the poster's position is not recorded for this film (reveal %ss), "
                "so whether it was sampled inside the blend cannot be answered from the "
                "tree - a poster nobody measured is not a poster that agrees" % (reveal,)]
    from_s, to_s = block.get("fade_from"), block.get("fade_to")
    if from_s is None or to_s is None:
        return ["the poster's fade is not recorded for this film (poster.at %s, reveal %s), "
                "so whether it was sampled inside the blend cannot be answered from the "
                "tree - rebuild it to record the fade" % (at, reveal)]
    if float(from_s) <= float(at) <= float(to_s):
        return ["the poster is sampled at %ss, inside the card's fade from %ss to %ss: the "
                "frame is a blend of the card's two states with the items half-drawn, and "
                "at thumbnail size it reads as damage. Sample before the fade, or after it "
                "where the card fades in too early to sample ahead of" % (at, from_s, to_s)]
    return []


def gate_poster(jpg):
    if not jpg or not os.path.exists(jpg):
        return ["no poster frame"]
    stddev = poster_stddev(jpg)
    if stddev < 5:
        return [f"poster is flat (luma stddev {stddev:.1f})"]
    return []


def gate_captions(problems):
    return list(problems)


_ORDINAL_WORDS = {
    "first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth",
    "ninth", "tenth", "eleventh", "twelfth", "thirteenth", "fourteenth", "fifteenth",
    "sixteenth", "seventeenth", "eighteenth", "nineteenth", "twentieth", "thirtieth",
    "fortieth", "fiftieth",
}


def _opens_with_ordinal(text):
    """True when the line starts with an ordinal, figure or word: 13th, 3rd, Third."""
    text = (text or "").strip()
    if re.match(r"^\d+(?:st|nd|rd|th)\b", text, re.IGNORECASE):
        return True
    word = re.match(r"^([A-Za-z]+)", text)
    return bool(word) and word.group(1).lower() in _ORDINAL_WORDS


ISOLATES = "\u2066\u2067\u2068\u2069"


def note_element(scene):
    """The rendered element that carries a closing note, as HTML, or ''.

    The note is found in the rendered card with the directional isolates taken out of both
    sides, because scenes.closing wraps each bracketed clause in a pair (note-paren-isolate,
    20 Dec 2026) and the literal spec string no longer appears in the HTML once it does. The
    search is for the element that draws the note, not for the note's exact bytes.
    """
    try:
        import scenes
        build = getattr(scenes, "closing", None)
        html = build(scene) if build else ""
    except Exception:
        return ""
    note = (scene.get("note") or "").strip()
    if not note or not html:
        return ""
    # Found by the style the closing template draws the note with, not by the note's own
    # bytes: scenes.closing now wraps each bracketed clause in an isolate span, so the spec
    # string no longer appears contiguously in the HTML and a text search finds nothing -
    # which read as "the element carries no dir=auto" and flagged every note with a
    # parenthetical. The style is what identifies the element; the text inside it is not.
    at = html.rfind("color:#5f646d")
    if at < 0:
        return ""
    start = html.rfind("<", 0, at)
    end = html.find(">", at)
    return html[start:end + 1] if start >= 0 and end > start else ""


def note_isolates_direction(scene):
    """Does the element that draws the note set its own direction?

    A note that opens with a digit only reorders when its container has no
    direction isolation. With dir="auto" on the element, or on a span around the
    text, "500 Lines or Less" draws as written and there is nothing to report.
    """
    return bool(re.search(r'dir\s*=\s*"(?:auto|rtl|ltr)"', note_element(scene)))


_AR_ORDINALS = {
    "الأول", "الاول", "الأولى", "الحادي", "الحادية", "الثاني", "الثانية", "الثالث", "الثالثة",
    "الرابع", "الرابعة", "الخامس", "الخامسة", "السادس", "السادسة", "السابع", "السابعة",
    "الثامن", "الثامنة", "التاسع", "التاسعة", "العاشر", "العاشرة", "العشرون", "العشرين",
}
_EN_ORDINALS = {
    "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
    "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen",
    "eighteen", "nineteen", "twenty", "first", "second", "third", "fourth", "fifth",
    "sixth", "seventh", "eighth", "ninth", "tenth",
}


def chapter_number_in(text):
    """The chapter number a line prints, in digits or as a word, or ''.

    Arabic prints chapter numbers as words far more often than as digits: hono's
    cards read الفصل السادس, and a check that only looked for digits saw nothing.
    """
    text = (text or "").strip()
    if not text:
        return ""
    words = "|".join(sorted(_EN_ORDINALS, key=len, reverse=True))
    m = re.search(r"\bChapter\s+(\d+|" + words + r")\b", text, re.IGNORECASE)
    if m:
        return m.group(0)
    m = re.search(r"الفصل\s+([\u0660-\u0669\d]+|[^\s·،,]+)", text)
    if m:
        token = m.group(1)
        if token.isdigit() or re.match(r"^[\u0660-\u0669]+$", token) or token in _AR_ORDINALS:
            return "الفصل " + token
    return ""


_HEAD_LECTURE = re.compile(r"(?:Lecture|\u0627\u0644\u0645\u062d\u0627\u0636\u0631\u0629|\u0627\u0644\u0645\u062d\u0627\u0636\u0631\u0647)\s*(\d+|[\u0660-\u0669]+)", re.I)


def head_claim(text):
    """The number a string claims, or "" when it claims none.

    Two shapes count: a chapter number (Chapter 12, \u0627\u0644\u0641\u0635\u0644 \u0661\u0662) and a lecture
    ordinal (Lecture 1 of 16, \u0627\u0644\u0645\u062d\u0627\u0636\u0631\u0629 \u0661 \u0645\u0646 \u0661\u0666). Both are a claim that this card is the
    nth thing, and a card may only make that claim if its own page prints the same
    kind of number.
    """
    found = chapter_number_in(text)
    if found:
        return found
    m = _HEAD_LECTURE.search(text or "")
    return ("lecture " + m.group(1)) if m else ""


_FORWARD_POINTER = re.compile(r"^\s*(?:إلى|الى|التالي|التالية|to|next)\b", re.IGNORECASE)


def _lecture_value(text):
    m = _HEAD_LECTURE.search(text or "")
    if not m:
        return None
    token = m.group(1)
    return int(token) if token.isdigit() else int(_ascii_digits(token))


def page_chapter_number(title):
    """The chapter number a page's own title prints, or None.

    A page title can contain two numbers and only one of them is the page's: dive-
    into-systems prints "16. Appendix 1: Chapter 1 for Java Programmers", where 16
    is the chapter the page belongs to and "Chapter 1" is part of its name. The
    leading "N." is the page's number; chapter_ordinal would find the embedded
    phrase and report the page as chapter 1, which turned a correct card into a
    contradicted one. So the leading number is read first and the phrase is only
    the fallback.
    """
    m = re.match(r"^\s*(\d+)\s*[.\-\u2013]", title or "")
    if m:
        return int(m.group(1))
    # A page may print its number with nothing after it: "16 Generating Functions".
    # Only a one- or two-digit lead counts, because "500 Lines or Less" is a book's
    # name and not a chapter number, and nothing in this library numbers a chapter
    # above 99.
    m = re.match(r"^\s*(\d{1,2})\s+\S", title or "")
    if m:
        return int(m.group(1))
    return chapter_ordinal(title or "")[0]


def title_prints_number(title, value):
    """Whether a page title prints this exact number, as Latin or Arabic-Indic digits."""
    if value is None:
        return False
    s = title or ""
    if re.search(r"(?<![\d\u0660-\u0669])%d(?![\d\u0660-\u0669])" % int(value), s):
        return True
    arabic = "".join(chr(0x0660 + int(d)) for d in str(int(value)))
    return arabic in s


def head_claim_findings(spec, page_title):
    """(kind, severity, note) for every place a card claims a number its page does not.

    The rule: the head is the film's own page's title. A card may print a number its
    page prints; it may not print one its page contradicts, and a number the page does
    not print at all is a claim the page cannot corroborate.

    Two severities, because they are not the same harm and they do not cost the same to
    fix. CONTRADICTED: the page prints a number and the card prints a different one -
    a wrong fact on a card, which sends a reader to the wrong place. UNCORROBORATED:
    the page prints no number and the card prints one - the number may be perfectly
    true (kinney's "Lecture 8 of 16" is our own ordering of its lectures) and cannot be
    checked from the page. Uncorroborated is the class that costs 403 re-renders; a
    contradicted row is a handful of films and every one is actively wrong.

    Two kinds, because a chapter number and a lecture ordinal are different claims:
    chapter (Chapter 12, الفصل ١٢) and lecture (Lecture 1 of 16, المحاضرة ١ من ١٦).

    What this replaced: video/chapter-numbering.tsv, a table of books marked
    not-numbered, which made the gate a policy about which books *should* number their
    chapters and let a wrong row pass clean. The table's job is the other question -
    whether a page ought to carry a number - and it belongs to the page.

    Method note, recorded because it is the third of the day and all three were the
    same mistake: the count this baseline was seeded from first read 1,052 because each
    head was compared with the DESTINATION page's title instead of the film's own. A
    head describes where you are; a closing card describes where you are going. Every
    wrong number today - a scan for a tree, a letter for a word, a spec for a card, an
    old worktree for main, a destination for a head - was right about a real thing and
    wrong about which thing.
    """
    page_chapter = page_chapter_number(page_title or "")
    page_lecture = _lecture_value(page_title or "")
    out = []

    def judge(where, text):
        chapter, phrase = chapter_ordinal(text or "")
        lecture = _lecture_value(text or "")
        if chapter is not None:
            if title_prints_number(page_title, chapter):
                return
            if page_chapter is not None:
                if page_chapter != chapter:
                    out.append(("chapter", "contradicted",
                                "%s prints %r but the film's own page title prints chapter %d"
                                % (where, phrase, page_chapter)))
            else:
                out.append(("chapter", "uncorroborated",
                            "%s prints %r but the film's own page title prints no chapter number"
                            % (where, phrase)))
        elif lecture is not None:
            if page_lecture is not None:
                if page_lecture != lecture:
                    out.append(("lecture", "contradicted",
                                "%s prints lecture %d but the film's own page title prints lecture %d"
                                % (where, lecture, page_lecture)))
            else:
                out.append(("lecture", "uncorroborated",
                            "%s prints lecture %d but the film's own page title prints no number"
                            % (where, lecture)))

    for key in ("head_left", "head_right"):
        if (spec.get(key) or "").strip():
            judge("the running head (" + key + ")", spec.get(key))
    # Only the cards that describe WHERE YOU ARE. A closing card describes where you
    # are going, and its byline, title and eyebrow name the destination - comparing
    # them with this film's own page is the destination-for-a-head mistake, which is
    # the one this gate's own docstring records. sicp 2-5's takeaway card reads
    # "إلى الفصل الثالث" (to chapter three) over a closing card named after chapter 3;
    # the film is right and a reader is being handed forward, not told where they are.
    for scene in spec.get("scenes") or []:
        if scene.get("template") == "closing":
            continue
        eyebrow = (scene.get("eyebrow") or "").strip()
        if eyebrow and not _FORWARD_POINTER.match(eyebrow):
            judge("%s: the eyebrow" % scene.get("id", "?"), eyebrow)
    return out


def head_claim_notes(spec, page_title):
    """The findings as lines, for readers that only want the messages."""
    return [note for _kind, _severity, note in head_claim_findings(spec, page_title)]


_AR_UNITS = {
    "الأول": 1, "الاول": 1, "الحادي": 1, "الأولى": 1, "الحادية": 1,
    "الثاني": 2, "الثانية": 2, "الثالث": 3, "الثالثة": 3, "الرابع": 4, "الرابعة": 4,
    "الخامس": 5, "الخامسة": 5, "السادس": 6, "السادسة": 6, "السابع": 7, "السابعة": 7,
    "الثامن": 8, "الثامنة": 8, "التاسع": 9, "التاسعة": 9, "العاشر": 10, "العاشرة": 10,
}
_AR_TENS = {"العشرون": 20, "العشرين": 20, "الثلاثون": 30, "الثلاثين": 30,
            "الأربعون": 40, "الأربعين": 40, "الخمسون": 50, "الخمسين": 50,
            "الستون": 60, "الستين": 60, "السبعون": 70, "السبعين": 70,
            "الثمانون": 80, "الثمانين": 80, "التسعون": 90, "التسعين": 90}
_EN_TENS = {"twenty": 20, "thirty": 30, "forty": 40, "fifty": 50, "sixty": 60}
_EN_WORDS = {
    "one": 1, "two": 2, "three": 3, "four": 4, "five": 5, "six": 6, "seven": 7, "eight": 8,
    "nine": 9, "ten": 10, "eleven": 11, "twelve": 12, "thirteen": 13, "fourteen": 14,
    "fifteen": 15, "sixteen": 16, "seventeen": 17, "eighteen": 18, "nineteen": 19,
    "twenty": 20, "first": 1, "second": 2, "third": 3, "fourth": 4, "fifth": 5, "sixth": 6,
    "seventh": 7, "eighth": 8, "ninth": 9, "tenth": 10,
}


def chapter_ordinal(text):
    """(value, phrase) for the chapter number a line prints, or (None, '').

    Words count as numbers: Arabic prints الفصل الثامن and English prints Chapter
    eight far more often than either prints digits, and a reader that only extracts
    digits scores every one of those as a mismatch.
    """
    text = (text or "").strip()
    if not text:
        return None, ""
    m = re.search(r"\bChapter\s+(\d+|[A-Za-z]+(?:[\s-][A-Za-z]+)?)", text, re.IGNORECASE)
    if m:
        token = m.group(1).strip()
        if token.isdigit():
            return int(token), m.group(0)
        value = None
        for word in [w for w in token.replace("-", " ").split() if w]:
            word = word.lower()
            if word in _EN_TENS and value is None:
                value = _EN_TENS[word]
            elif word in _EN_WORDS:
                value = (value or 0) + _EN_WORDS[word] if value else _EN_WORDS[word]
        if value:
            return value, m.group(0)
    m = re.search(r"الفصل\s+([^·،,()]+)", text)
    if m:
        phrase = m.group(1).strip()
        digits = re.findall(r"[\u0660-\u0669\d]+", phrase)
        if digits:
            return int(_ascii_digits(digits[0])), "الفصل " + phrase
        value = None
        for word in phrase.split():
            core = word.strip(":،,.").lstrip("و")
            if core in _AR_UNITS and value is None:
                value = _AR_UNITS[core]
            elif core in _AR_TENS:
                value = (value or 0) + _AR_TENS[core]
            elif core == "عشر":
                value = (value or 0) + 10
            else:
                break        # the ordinal phrase ended; the rest is the subject
        if value is not None:
            return value, "الفصل " + phrase
    return None, ""


def book_nav_numbers(book):
    """The chapter numbers the book's own nav gives, from sources/<book>/mkdocs.yml.

    hello-algo's nav reads 第 0 章 前言, 第 1 章 初识算法, 第 2 章 复杂度分析 and its page
    titles carry no number at all, so the nav is the only place its numbering exists.
    A book with no nav file returns {} and the reader position is the reference.
    """
    path = os.path.join("sources", book, "mkdocs.yml")
    out = {}
    try:
        with open(path, encoding="utf-8") as fh:
            lines = fh.readlines()
    except OSError:
        return out
    pending = None
    for line in lines:
        m = re.search(r"第\s*([\u0660-\u0669\d]+)\s*章|\bChapter\s+(\d+)", line)
        if m:
            pending = int(_ascii_digits(m.group(1) or m.group(2)))
        m = re.search(r"([a-z0-9_]+)/index\.md", line)
        if m and pending is not None:
            out.setdefault(m.group(1), pending)
            pending = None
    return out


def reader_position(structure, chapter_key):
    """The position the site's reader prints for a chapter: (index, count) or None."""
    chapters = (structure or {}).get("chapters") or []
    keys = [c.get("key") for c in chapters]
    if chapter_key not in keys:
        return None
    return keys.index(chapter_key) + 1, len(chapters)


def _title_number(title):
    """The chapter or section number a page title carries, or None.

    "Chapter 5 Interlude: Process API" and "5.2 Cost Analysis" are both the page's own
    number, and the first one is what ostep prints, so the chapter form is read too.
    """
    value, _phrase = chapter_ordinal(title)
    if value is not None:
        return value
    m = _LEADING_SECTION_NUMBER.match((title or "").strip())
    if not m:
        return None
    digits = _DIGITS.findall(_ascii_digits(m.group(0)))
    if not digits:
        return None
    head = digits[0].split(".")[0]
    return int(head) if head.isdigit() else None


def _referent_position(structure, key, titles, nav=None):
    """What the page itself prints for its chapter: (number or None, where it came from).

    The page's own h1 decides, which is the title our section files carry. Where the h1
    prints no chapter number, the answer is None and the card must print none: a card
    may not invent an ordinal the page does not show. Our reader's N/M is our structure
    order rendered and proves nothing about the book, so it is no longer a reference.

    The book's own nav is consulted first where we hold it, because a book can number
    its chapters in its nav and print nothing on the page (hello-algo, 第 0 章 前言).
    """
    if not key:
        return None
    if nav and key[1] in nav:
        return nav[key[1]], "the book's own nav"
    title = titles.get(key) if titles is not None else None
    return _title_number(title), (title or "")


def card_ordinal_classes(spec, structure, own_key, titles=None, nav=None, book_prints_numbers=False):
    """Split a card ordinal into class A and class B, which are different defects.

    Class A: the card contradicts a number its book actually prints. The destination
    page's h1, or the book's own nav, prints a number and the card prints another. These
    are wrong today and they are the priority.

    Class B: the card prints an ordinal on a book that numbers nothing at all. There is
    nothing to contradict, because the book never gives a chapter number; the card is
    our sequence position dressed as the book's. A defect of presentation, not of fact,
    and it is fixed book by book as each book is next opened for real work.

    Where the page prints no number but the book does number its chapters somewhere we do
    not hold, the card is left unjudged rather than guessed at: that is the third bucket
    and it is reported as a count, not as a finding.

    The two referents never change: the running head and the eyebrow name the clip's own
    page, the closing byline and title name the destination.
    """
    class_a, class_b, unjudged = [], [], []
    scenes = spec.get("scenes") or []
    own = _referent_position(structure, own_key, titles, nav)

    def judge(where, value, phrase, position, referent):
        if position is None:
            return
        shown, source = position
        if shown is None:
            if book_prints_numbers:
                unjudged.append(f"{where} prints {phrase!r}; {referent} prints no number but the book "
                                f"numbers its chapters elsewhere")
            else:
                class_b.append(f"{where} prints {phrase!r} on {referent}, which prints no chapter number, "
                               f"and {spec.get('book')} numbers nothing anywhere")
            return
        if value != shown:
            class_a.append(f"{where} prints {phrase!r} but {referent} prints {shown} (h1 {source!r}), "
                           f"so the card should print {shown}")

    for field in ("head_left", "head_right"):
        value, phrase = chapter_ordinal(spec.get(field))
        if value is not None:
            judge(field, value, phrase, own, "the clip's own page")
    for scene in scenes:
        places = []
        value, phrase = chapter_ordinal(scene.get("eyebrow"))
        if value is not None:
            places.append(("eyebrow", value, phrase))
        if scene.get("template") == "closing":
            for field in ("byline", "title"):
                value, phrase = chapter_ordinal(scene.get(field))
                if value is not None:
                    places.append((field, value, phrase))
        for field, value, phrase in places:
            if scene.get("template") == "closing":
                key = page_key(scene.get("url"))
                position = _referent_position(structure, key, titles, nav)
                referent = "the destination " + (key[1] if key else "?")
            else:
                position, referent = own, "the clip's own page"
            judge(f"{scene.get('id', '?')} {field}", value, phrase, position, referent)
    return class_a, class_b, unjudged


def head_notes(spec):
    """Lines that open with a figure or an ordinal, reported and never enforced.

    Three shapes, all the same fault: the spec string is right and the rendered
    line is not, so no gate that reads the string can catch it.

    - A head that opens with a numeral inside a bilingual line flips it to the far
      end in RTL: "500 Lines or Less (خمسمئة سطر أو أقل)" renders as "Lines or Less 500".
    - A head that opens with an ordinal invents a count in a place that is a label.
    - A closing note that opens with a digit does the same as the first: the note
      "500 Lines or Less - Michael DiBernardo (CC BY)" rendered as "Lines or Less -
      Michael DiBernardo (CC BY) 500", with the number thrown to the far end of the
      line. That one shipped: the card was right in the spec and wrong on screen.

    The head and the note are drawn plain-escaped by design, so no gate can see the
    reorder; a note puts it in front of whoever reads the build output instead of
    leaving it to an eye. It costs nothing, so it runs on every build.
    """
    notes = []
    for key in ("head_left", "head_right"):
        text = (spec.get(key) or "").strip()
        if not text:
            continue
        if _opens_with_ordinal(text):
            notes.append(f"{key} opens with an ordinal: {text!r} - a running head is a "
                         f"label, not a count, and an ordinal at the start of an RTL "
                         f"line either invents a number or moves it")
        if re.match(r"^\d", text) and any(_is_arabic(ch) for ch in text) \
                and re.search(r"[A-Za-z]", text):
            notes.append(f"{key} opens with a numeral inside a bilingual head: "
                         f"{text!r} - RTL can flip the numeral to the far end, so put "
                         f"it inside the Arabic parenthetical")
    for scene in spec.get("scenes") or []:
        if scene.get("template") != "closing":
            continue
        note = (scene.get("note") or "").strip()
        if re.match(r"^\d", note) and not note_isolates_direction(scene):
            notes.append(f"{scene.get('id', '?')}: the closing note opens with a digit and its "
                         f"element carries no dir=\"auto\": {note!r} - in the RTL container the "
                         f"numeral is thrown to the far end of the line, so the card renders as "
                         f"'... (CC BY) 500' while the spec reads correctly")
    return notes


def gate_fonts(probes):
    """Reported, not enforced. The font probe says False for fonts that visibly
    render when a page is probed outside a build (see video/README.md), so a
    failure here would teach everyone to delete the check. The overflow half of
    gate_render stays enforced; this line tells a human to look at the frames.
    """
    notes = []
    for name, probe_result in probes.items():
        for family, ok in (probe_result.get("fonts") or {}).items():
            if not ok:
                notes.append(f"{name}: font {family!r} reported not loaded")
    return notes


SITE_BASE = os.environ.get("SITE_BASE", "https://zeyadsleem.github.io/arabic-cs-library")


def gate_closing_last(spec, fetch=None):
    """The last card must be a closing card that points somewhere real.

    Three faults in this class have shipped past every other gate: a closing card
    pointing at the wrong page, a url that wrapped off the card, and a spec with
    no closing card at all, so the player stopped on the takeaway and the reader
    had nowhere to go. The other gates read cards, not the end of the video, so
    this one asks the spec's last scene and then asks the site.

    The url is fetched exactly as the card draws it. A section page is a
    directory and answers only with its trailing slash; a chapter page answers
    only with /index/ appended. Normalising either form here would fail every
    section card and pass nothing, so the gate never rewrites the url.

    `fetch` is injectable so the tests do not need the network.
    """
    scenes = spec.get("scenes") or []
    if not scenes:
        return ["spec has no scenes"]
    last = scenes[-1]
    sid = last.get("id", "?")
    if last.get("template") != "closing":
        return [f"{sid}: the last card is {last.get('template')!r}, not a closing card. "
                f"A video that stops on a takeaway leaves the reader with no way "
                f"forward from the player."]
    url = (last.get("url") or "").strip()
    if not url:
        return [f"{sid}: the closing card carries no url, so it points nowhere."]
    if url.startswith("http"):
        return []
    target = SITE_BASE.rstrip("/") + url
    if fetch is None:
        import urllib.request
        def fetch(u):
            req = urllib.request.Request(u, method="HEAD",
                                         headers={"User-Agent": "arabic-cs-library/video-gate"})
            with urllib.request.urlopen(req, timeout=15) as r:
                return r.status
    try:
        status = fetch(target)
    except Exception as exc:                     # unreachable is a failure, not a pass
        return [f"{sid}: closing url {url} did not answer ({exc})."]
    if status != 200:
        return [f"{sid}: closing url {url} answered {status} at {target}."]
    return []


def gate_timeline(spec, built, video_duration, tolerance=0.15):
    """The muxed timeline must be the spec's timeline.

    A spec that gained a scene while built.json still held the old cards muxed a
    five-scene video and reported PASS at 81.35 s: every gate agreed with the
    file it was given, and only a familiar sha256 caught it. Two halves, because
    either alone can miss: the scene count catches a spec that grew even when the
    durations happen to add up, and the duration catches a stale built.json whose
    cards were re-rendered but whose timeline was not.
    """
    problems = []
    scenes = spec.get("scenes") or []
    if len(built) != len(scenes):
        problems.append(
            f"built.json holds {len(built)} scenes but the spec has {len(scenes)}. "
            f"The muxed video is a stale timeline; run the cards stage without "
            f"--resume and mux again.")
    plan = sum(float(b.get("duration") or 0) for b in built)
    if video_duration is None:
        problems.append("no muxed duration to compare against the plan")
    elif abs(float(video_duration) - plan) > tolerance:
        problems.append(
            f"the muxed video is {float(video_duration):.2f}s but the built scenes "
            f"add up to {plan:.2f}s. The file on disk is not the timeline the "
            f"cards describe.")
    return problems
