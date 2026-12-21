# -*- coding: utf-8 -*-
"""Scene templates: the recurring card shapes, as HTML for the 1920x1080 stage.

Every template returns a body for `theme.page`. Anything wrapped in
`<div class="late">` appears at the scene's reveal moment (state A hides it),
so a card builds itself while the narrator talks instead of cutting in whole.

The templates cover the shapes a course actually repeats: a section card, a
takeaway card, a title card and a closing card. A spec may also pass `html`
for a one-off card.
"""

from __future__ import annotations

import re

import re

import html as _html

import theme

DEFAULT_CHAPTERS = [
    "بناء التجريدات بالإجراءات",
    "بناء التجريدات بالبيانات",
    "الوحدانية والكائنات والحالة",
    "التجريد فوق اللغوي",
    "الحوسبة بآلات المسجّلات",
]


def esc(text: str) -> str:
    return _html.escape(text, quote=False)


# A pair of bidi isolate controls around a Latin run fixes its direction but says
# nothing about where a line may break: the run can still split at a hyphen, a
# slash or a full stop, and "Server-Timing" then renders as "Server-" on one line
# and "Timing" on the next with the Arabic between them. Direction and token
# integrity are separate behaviours, so the control characters are turned into a
# bdi that carries both: dir="ltr" for the order, and a marker the page resolves to
# white-space:nowrap only where the run actually fits its column.
# Measured on the hono timing card, 15 Dec: with and without the isolates the frame
# is identical (the run has no edge neutral for the isolate to reorder), and at
# title_px 104 the run splits at its hyphen.
ISOLATE_PAIR = re.compile("\u2066(.*?)\u2069", re.S)


def esc_isolated(text: str) -> str:
    """Escape card text, marking each U+2066 ... U+2069 run to be kept whole.

    The text between the controls is a Latin run a spec has already isolated for
    direction; the bdi keeps that direction, and the marker asks the page to stop
    the line breaking inside the run.

    Whether the run can be kept whole is not decided here. A width worked out in
    Python cannot answer it: the card face is not monospaced ('i' is 0.276 em
    against 'W' 0.949 em on IBM Plex Sans Arabic 600), and every per-class table is
    still an estimate that is wrong exactly at the column edge, where a run judged
    to fit overflows and is clipped instead of split. The page measures the run in
    the font that renders it, keeps the nowrap only when it fits, and leaves an
    unproven fit breakable.
    """
    text = text or ""
    out, pos = [], 0
    for m in ISOLATE_PAIR.finditer(text):
        out.append(esc(text[pos:m.start()]))
        out.append(f'<bdi dir="ltr" data-keep-whole="1">{esc(m.group(1))}</bdi>')
        pos = m.end()
    out.append(esc(text[pos:]))
    return "".join(out)


# A Latin segment is the maximal stretch between Arabic characters. Isolating
# the whole stretch, rather than each word or each token, is what keeps a card
# in order:
#   * split at a space, "Claude Code" renders "Code Claude", because each word
#     becomes its own LTR island and the paragraph orders the islands;
#   * split inside an expression, "(lambda (x) (+ x 4))" renders reversed,
#     because the outer parentheses stay in the Arabic run and bidi mirrors
#     them around the islands.
# One island per segment, with Arabic between any two islands, cannot reorder.
ARABIC = re.compile(r"[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]")
LATIN_SEGMENT = re.compile(
    r"[^\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]+")
# A quote, a guillemet or a colon that touches a Latin segment belongs to the
# Arabic sentence around it, not to the segment: pulled inside an LTR span the
# guillemet in "«n" lands on the wrong side of the n. Parentheses and operators
# stay in, because "(lambda (x) (+ x 4))" has to be one piece.
EDGE_NEUTRAL = " \u00ab\u00bb\"'\u2018\u2019\u201c\u201d,\u060c;\u061b:.!?\u061f\u2026"


# A range of numbers reverses inside an RTL paragraph ("10-20" reads "20-10").
# Isolating it in a bdi keeps its own order, the same trick esc_mixed uses for a
# Latin segment, so a range that reaches the card still reads correctly.
NUMERIC_RANGE = re.compile(r"\d+\s*[-\u2013\u2014]\s*\d+")

# A list of numbers separated by commas reverses the same way, and this one is
# worse because the result still looks like a list: "[10, 20, 30]" renders with
# 30 first in an RTL paragraph, which a reader cannot tell from a list that was
# written backwards. Measured on a rendered card, not assumed. The comma may be
# Latin or Arabic; the separator must be a comma, so "Python 3.11" and a decimal
# point are left alone.
NUMERIC_LIST = re.compile(
    r"[-\u2212]?\d+(?:\s*[,،]\s*[-\u2212]?\d+){1,}")


def _isolate_ranges(html: str) -> str:
    """Keep a numeric run in its own direction inside an RTL paragraph.

    A range ("10-20") and a comma list ("10, 20, 30") both read backwards
    otherwise. Each is wrapped in a bdi with dir="ltr", which the browser treats
    as its own paragraph for ordering purposes.
    """
    for pattern in (NUMERIC_RANGE, NUMERIC_LIST):
        html = pattern.sub(lambda m: f'<bdi dir="ltr">{m.group(0)}</bdi>', html)
    return html


def esc_mixed(text: str) -> str:
    """Arabic with a Latin token inside it reorders the brackets in RTL, so
    "نداء النظام fork()" renders as ")fork(". Isolate every Latin segment in a
    bidi span so it keeps its own direction and its own internal order.

    Escape each piece of the raw text, never the whole string first: escaping
    turns "scheme->number" into "scheme-&gt;number", and isolating Latin
    afterwards cuts the entity in half, so the card showed "number;gt&-scheme".
    """
    # Card text is not markdown, so a backtick would print as itself. Drop it
    # here as well as in the gate: the contents between the ticks are already a
    # Latin segment, which the loop below isolates.
    text = text.replace("`", "")
    out, pos = [], 0
    for m in LATIN_SEGMENT.finditer(text):
        seg = m.group(0)
        if not re.search(r"[A-Za-z]", seg):
            continue            # digits and punctuation need no island of their own
        core = seg.strip(EDGE_NEUTRAL)
        if not core:
            continue
        start = m.start() + (len(seg) - len(seg.lstrip(EDGE_NEUTRAL)))
        end = start + len(core)
        out.append(_isolate_ranges(esc(text[pos:start])))
        out.append(f'<bdi dir="ltr">{esc(core)}</bdi>')
        pos = end
    out.append(_isolate_ranges(esc(text[pos:])))
    return "".join(out)


def rail(chapters, current: int) -> str:
    out = ['<div class="rail"><div class="label">الفصول</div><div class="bar"></div>']
    for i, title in enumerate(chapters, start=1):
        on = " on" if i == current else ""
        dot = '<div class="dot"></div>' if i == current else ""
        out.append(
            f'<div class="item{on}"><div class="n">{i}</div>'
            f'<div class="t">{esc(title)}</div>{dot}</div>'
        )
    out.append("</div>")
    return "".join(out)


def items_html(items, font_px=34, pad_px=22) -> str:
    rows = "".join(
        f'<div class="it" style="padding:{pad_px}px 0"><div class="n">{i:02d}</div>'
        f'<div class="t">{esc_mixed(item)}</div></div>'
        for i, item in enumerate(items, start=1)
    )
    return f'<div class="items" style="font-size:{font_px}px">{rows}</div>'


def code_html(code, caption=None, px=None) -> str:
    """A code block, at the block's own size unless the scene asks otherwise.

    The size is a knob because a listing's longest line is the page's, not ours:
    the testing chapter's t.Errorf line runs 1290px at 25px type and the block
    clips it sideways. Shrinking the type for that one card keeps the line
    exactly as the page prints it instead of rewrapping the page's code.
    """
    if not code:
        return ""
    cap = f'<div class="cap">{esc(caption)}</div>' if caption else ""
    style = f' style="font-size:{px}px"' if px else ""
    return f'{cap}<div class="code"><pre{style}>{esc(code)}</pre></div>'


EYEBROW_COL_PX = 1180


def _eyebrow_px(text: str, title_px: int) -> int:
    """English eyebrow above the h1: as large as the title allows, never wider
    than the text column and never wrapped."""
    want = int(title_px * 0.40)
    fit = int(EYEBROW_COL_PX / (0.62 * max(1, len(text))))
    return max(18, min(want, fit))


ARABIC = re.compile(r"[\u0600-\u06FF]")
LATIN = re.compile(r"[A-Za-z]")
SECTION_KICKER = re.compile(r"^القسم\s+([0-9][0-9.]*)\s*·\s*الفصل\s+(\S+)$")
BARE_SECTION = re.compile(r"^القسم\s+([0-9][0-9.]*)$")


def _bilingual(ar, en, field, scene_id):
    """English first, Arabic in parentheses. A line that carries Arabic and no
    English fails the build: an Arabic-only label is the defect, and a warning
    nobody reads is how it ships."""
    ar = (ar or "").strip()
    en = (en or "").strip()
    # A label prints its name once. When the gloss is the term itself - "swtch"
    # glossed "swtch", "satp" glossed "satp" - the pair reads like a bug rather
    # than a bilingual label, and a reader stops to work out which one they were
    # meant to read. The same rule already governs the title line
    # (_repeats_title); this is the same question asked of the small label.
    if en and ar and _flat(en) == _flat(ar):
        return en
    if en and ar:
        return f"{en} ({ar})"
    if en:
        return en
    if ar and ARABIC.search(ar) and not LATIN.search(ar):
        raise ValueError(f"{scene_id}: {field} is Arabic only ({ar!r}); "
                         f"add {field}_en to the scene")
    return ar


def _flat(value) -> str:
    """One line of text with its spare spacing gone, for an equality test.

    qc.gate_english_line compares the two lines this way, so the template and the
    gate must answer the same question with the same normalisation; otherwise a
    card can drop its grey line and still be reported as missing it.
    """
    return " ".join(str(value or "").split())


def _byline_has_title(scene: dict) -> bool:
    """True when the card should print its byline in the headline slot.

    The promotion fills a missing headline; it does not replace one that is there.
    It used to fire whenever the byline happened to contain the title, which drew
    the destination's whole label - chrome and all - as the title of a card that
    already had one: model-fysiek's spec says "عميل DBSchema" and the card printed
    "الفيديو العشرون · عميل DBSchema لـ PostgreSQL" at display size, where the film
    prints "عميل DBSchema". 18 of the 39 films in the re-render wave were in that
    state, so Main's ruling of 20 Dec 2026 makes it one condition: a spec with a
    headline of its own keeps it, and the promotion serves only the 28 closing cards
    that carry no title at all.

    The old `byline_carries_name` short-circuit is gone with the old rule: a flag
    that said "this byline is the title" could still take the headline away from a
    spec that had written one.
    """
    if " ".join(str(scene.get("title") or "").split()):
        return False
    return bool(" ".join(str(scene.get("byline") or "").split()))


def _repeats_title(scene: dict) -> bool:
    """True when the English line would print the Arabic title a second time.

    A card prints one name, once. When a page's title is the same string in both
    languages - DevSecOps is DevSecOps - drawing it grey above and big below is
    the template repeating itself, not a bilingual label. The templates ask this
    before drawing the English line, and qc.gate_english_line asks the same
    question so the missing line is not read as a defect.
    """
    return _flat(scene.get("title_en")) == _flat(scene.get("title"))


def eyebrow_html(scene: dict) -> str:
    return _bilingual(scene.get("eyebrow"), scene.get("eyebrow_en"), "eyebrow",
                      scene.get("id", "?"))


def kicker_html(scene: dict) -> str:
    """The small rubric line above the h1, English first.

    A card whose kicker is Arabic only is the same defect as the 1.3 title, so a
    section kicker is composed here from its number rather
    than trusted from the spec: "Section 2.2 · Chapter 2 (القسم 2.2 · الفصل الثاني)".
    A spec may override with kicker_en for the sub-topic kickers.
    """
    ar = (scene.get("kicker") or "").strip()
    en = (scene.get("kicker_en") or "").strip()
    if not en:
        m = SECTION_KICKER.match(ar)
        if m:
            section = m.group(1)
            chapter = section.split(".")[0]
            en = f"Section {section} · Chapter {chapter}"
        else:
            m = BARE_SECTION.match(ar)
            if m:
                en = f"Section {m.group(1)}"
    return _bilingual(ar, en, "kicker", scene.get("id", "?"))



def section(scene: dict) -> str:
    """Kicker + title, then the 3-5 lines of what the section covers."""
    body = ""
    if scene.get("rail"):
        body += rail(scene.get("chapters") or DEFAULT_CHAPTERS, scene["rail"])
    title_px = scene.get("title_px", 88)
    body += f"""
<div class="cbody">
  <div class="kicker"><div class="eyebrow rubric">{esc(kicker_html(scene))}</div><div class="line"></div></div>
  {f'<div class="title-en" style="font-size:{_eyebrow_px(scene["title_en"], title_px)}px;letter-spacing:0.01em;margin-bottom:10px">{esc(scene["title_en"])}</div>' if scene.get("title_en") and not _repeats_title(scene) else ""}
  <h1 style="font-size:{title_px}px">{esc_mixed(scene["title"])}</h1>
  <div class="late">
    {items_html(scene.get("items", []), scene.get("item_px", 34), scene.get("item_pad", 22))}
    {code_html(scene.get("code"), scene.get("code_caption"), scene.get("code_px"))}
  </div>
</div>"""
    return body


def takeaway(scene: dict) -> str:
    """Eyebrow + heading, then the lines that should survive the video."""
    return f"""
<div class="zone">
  <div class="eyebrow jade">{esc(eyebrow_html(scene))}</div>
  {f'<div class="title-en" style="font-size:{_eyebrow_px(scene["title_en"], scene.get("title_px", 92))}px;letter-spacing:0.01em;margin-bottom:10px">{esc(scene["title_en"])}</div>' if scene.get("title_en") and not _repeats_title(scene) else ""}
  <h1 style="font-size:{scene.get("title_px", 92)}px;margin-top:{6 if (scene.get("title_en") and not _repeats_title(scene)) else 22}px;margin-bottom:40px">{esc_isolated(scene["title"])}</h1>
  <div class="late">
    {items_html(scene.get("items", []), scene.get("item_px", 38), scene.get("item_pad", 17))}
    {f'<div class="naskh" dir="auto" style="font-size:30px;margin-top:40px;width:1400px;color:#5f646d;text-align:right">{esc(scene["note"])}</div>' if scene.get("note") else ""}
  </div>
</div>"""


class SceneFault(ValueError):
    """A spec that cannot be drawn, said plainly so a caller can report it and keep going."""


def stat_faults(scene):
    """(index, item) for every stats entry that is not a {value, label} pair.

    The shape is a pair, and a bare string here is a data fault in the spec rather than
    something the renderer should paper over: it would print a number with no label and
    nobody would learn that the spec was wrong until a film was cut from it.
    """
    stats = scene.get("stats") or []
    if isinstance(stats, dict):
        stats = [stats]        # one stat written without its list is still a pair
    out = []
    for i, item in enumerate(stats):
        if not isinstance(item, dict) or "value" not in item or "label" not in item:
            out.append((i, item))
    return out


def _stat_value(item):
    """A stat's number. A bare string is a broken spec, and stat_faults names it.

    Drawing it anyway keeps a film and the poster probe moving; the fault is reported by
    whoever can name the page and the spec file, not swallowed here.
    """
    return item if not isinstance(item, dict) else item.get("value", "")


def _stat_label(item):
    return "" if not isinstance(item, dict) else item.get("label", "")


def title(scene: dict) -> str:
    """Opening card: the book or course, then a column of real numbers."""
    rows = scene.get("stats") or []
    if isinstance(rows, dict):
        rows = [rows]          # one stat written without its list is still a pair
    stats = "".join(
        f'<div class="stat" style="padding:16px 0;border-top:1px solid #d8cbb4">'
        f'<div class="v" style="font-size:{52 if len(str(_stat_value(s))) < 5 else 38}px">{esc(str(_stat_value(s)))}</div>'
        f'<div class="k">{esc(_stat_label(s))}</div></div>'
        for s in rows
    )
    return f"""
<div class="zone" style="flex-direction:row;align-items:center">
  <div style="width:1200px">
    <div class="eyebrow">{esc(eyebrow_html(scene))}</div>
    <h1 style="font-size:{scene.get("title_px", 118)}px;margin-top:26px;line-height:1.16">{esc_isolated(scene["title"])}</h1>
    <div style="height:1px;background:#b9a98d;margin:38px 0 22px"></div>
    {"" if _repeats_title(scene) else f'<div class="en" style="font-size:27px;text-align:right">{esc(scene.get("title_en", ""))}</div>'}
    <div style="font-size:32px;color:#4c525c;margin-top:14px;font-weight:500">{esc(scene.get("byline", ""))}</div>
    <div class="naskh" style="font-size:38px;margin-top:30px;width:1080px">{esc(scene.get("lede", ""))}</div>
  </div>
  <div class="late" style="width:480px;padding-right:48px">{stats}</div>
</div>"""


def _byline_px(title_px):
    """The byline's size when it carries the destination's whole label.

    It takes the headline's role, so it takes most of the headline's size, but a label
    runs to two scripts and about 43 characters at its longest in the map; at 78px it
    reached the URL line. 56px keeps the focal point and leaves the gap.
    """
    return min(56, max(34, int(title_px * 0.72)))


# The fixed Arabic glue in a closing note. The note is not prose: it is a credit line and a
# licence URI dropped into a template whose Arabic sentences are the same every time, so the
# phrases are known and can be kept whole. Breaking inside them reads as a page that ran out
# of room - "هذه" ending a line and "الترجمة مرخّصة بـ" opening the next - and a word-boundary
# rule cannot see it, because a word boundary is exactly where the break fell.
NOTE_GLUE = (
    "هذه الترجمة مرخّصة بـ",
    "الترجمة العربية",
    "المصدر لا يذكر ترخيصًا",
)


# A URI is the whole URL, scheme included. Without the scheme in the pattern the atom took
# "creativecommons.org/..." and left "https://" behind in the credit, so a note written with
# a scheme - a shape no spec in the tree uses, which is exactly why it would have bitten -
# drew a URL that was not the URL. The atom is the copyable thing, so it carries the scheme.
NOTE_URI = re.compile(r"(?:https?://)?[A-Za-z0-9][A-Za-z0-9.-]*\.[A-Za-z]{2,}(?:/[^\s\u00b7]*)?")


ISOLATES = "\u2066\u2067\u2068\u2069"


def note_blocks(text: str):
    """(credit, licence) for a closing note: two blocks, and the URI is an atom.

    A note is a credit and a licence, and the separator between them was a typed token
    competing with the renderer for the same space - which is where every note defect came
    from: a line opening on it, a line ending on it, and a junction merge that swallowed a
    URI and drew it across two lines. A drawn divider cannot land at a line edge because it
    is not in the text, so the separator goes and the layout carries the structure.

    The licence block is the glue phrase and then the URI, and the URI is its own nowrap
    atom: a reader who copies it gets a 404 if it is broken, which makes its integrity a
    correctness rule rather than a tidy one, and it outranks everything else on this card.
    """
    text = (text or "").strip()
    uri = None
    match = None
    for match in NOTE_URI.finditer(text):
        pass
    if match:
        # The atom carries the URL and nothing else: a note may wrap its URI in a pair of
        # its own, and a stray isolate inside the atom would print inside the copyable text.
        #
        # The pair has to come out with the URL, and taking only the match did not do that:
        # the pattern matches the URL, not the pair, so the opener stayed in the credit text
        # and the closer was swallowed by the greedy tail of the match and stripped off with
        # the atom. On 21 Dec a Crafting Interpreters note came out with the opener as the
        # last character of the credit line and no closer anywhere - an isolate with no
        # partner, across a block boundary, which reorders a line rather than printing an
        # odd character. Widen the cut past the pair before lifting the atom out.
        start, end = match.start(), match.end()
        while start > 0 and text[start - 1] in ISOLATES:
            start -= 1
        while end < len(text) and text[end] in ISOLATES:
            end += 1
        uri = match.group(0).strip(ISOLATES)
        text = (text[:start] + " " + text[end:]).strip()
    parts = [p.strip(" \u00b7") for p in text.split("\u00b7")]
    parts = [p for p in parts if p]
    # The note's source may not carry isolate characters at all (check_note_source_form),
    # so any that arrive here are the leftovers of a pair around the URI or around a name.
    # An unpaired one cannot be honoured, and half a pair is worse than none: drop them all
    # and let the layout and the atoms carry the direction.
    parts = ["".join(c for c in p if c not in ISOLATES) for p in parts]
    parts = [p for p in parts if p.strip()]
    # A doubled separator is what is left when the URI is lifted out of the middle of the
    # note: "\u00b7 \u00b7" collapses, and a separator at either end of the credit would strand
    # at a line edge, which is the fault the whole layout exists to remove.
    # No separator token is left anywhere in the flowing text, which is main's ruling of
    # 20 Dec 2026: every separator defect came from a typed token competing with the
    # renderer for the same space. The gap between credit segments is drawn as a wider
    # space, and the structure is carried by the layout, not by a glyph.
    # The licence block is the translation-and-terms sentence plus the URI, so it is a
    # block with its own line box rather than a stray atom under whatever the credit
    # happened to leave. Everything else is the credit.
    def _is_licence(part):
        return "\u0627\u0644\u062a\u0631\u062c\u0645\u0629 \u0627\u0644\u0639\u0631\u0628\u064a\u0629" in part or "\u0647\u0630\u0647 \u0627\u0644\u062a\u0631\u062c\u0645\u0629" in part

    licence_parts = [p for p in parts if _is_licence(p)]
    credit_parts = [p for p in parts if not _is_licence(p)]
    credit = "\u00a0\u00a0\u00a0".join(credit_parts).strip(" \u00b7")
    licence = "\u00a0\u00a0\u00a0".join(licence_parts).strip(" \u00b7")
    return credit, licence, uri


# Every licence identifier is an atom, not just the URI. A card carries the same identifier
# twice - "CC BY-NC-ND 4.0 for the text / MIT for the code" near the start and "(CC BY-NC-ND
# 4.0)" at the end - and on Crafting Interpreters ch26 the second one broke: line one ended
# "(CC BY-NC-ND" and line two was "4.0)". The URI was the one we saw break first, not the
# only thing of its class.
LICENCE_RE = re.compile(r"(?:CC\s+BY(?:[\s-](?:NC|SA|ND))*\s+\d\.\d"
                        r"|creativecommons\.org/\S+|https?://\S+)")


def _isolate_parens(text):
    """Wrap a bracketed clause in its own directional isolate.

    go-tasker film 6 draws its note as "... in Go — Sriniously (\u0627\u0644\u0645\u0635\u062f\u0631 \u0644\u0627 \u064a\u0630\u0643\u0631 \u062a\u0631\u062e\u064a\u0635\u064b\u0627) \u0627\u0644\u0645\u0643\u062a\u0628\u0629 \u0627\u0644\u0639\u0631\u0628\u064a\u0629...", where
    the licence parenthetical's own "(" reads as if it brackets the Latin author name: the
    note's tail before it is Arabic, so the parenthetical joins the Arabic run, and an RTL
    run puts its logical end at its visual left. The database-foundations cards do not show
    it because their tail is Latin.

    An isolate pair fixes the class rather than the string: the clause keeps its own
    direction and cannot merge into whatever run sits beside it, so it reads as a separate
    clause whether the tail is Arabic or Latin. Reordering the clauses would repair this note
    and break on the next one.
    """
    return re.sub(r"\(([^()]*)\)", "\u2068(\\1)\u2069", text or "")


def _words(text):
    """Nowrap word units, with a separator kept interior to the unit around it.

    One span per word so no break falls inside a word or a glue phrase, and the three
    tokens "word \u00b7 word" merged into one unit so a break can fall on neither side of a
    separator. What is left is breaks at spaces in the prose, which is where a credit may
    break - and the URI is not in this flow at all, it is an atom in its own block.
    """
    text = text or ""
    # A licence name's spaces are no-break spaces, so the name is one token and travels as
    # one unit; the URI is the same idea and comes out of the same rule.
    text = LICENCE_RE.sub(lambda m: m.group(0).replace(" ", "\u00a0"), text)
    for phrase in NOTE_GLUE:
        text = text.replace(phrase, phrase.replace(" ", "\u00a0"))
    # Split on the ordinary spaces, not on a run of no-break spaces: the no-break
    # ones are what hold a glue phrase or a licence name together, so a token with
    # one inside it is one unit and everything else is a word. Splitting on a
    # triple no-break space instead put the whole credit in a single nowrap span,
    # which meant the line could not break anywhere - the tail token orphaned on a
    # long credit, and the bidi algorithm had no break opportunity to resolve the
    # separator at, which is the same defect seen from two sides.
    tokens = [t for t in text.split(" ") if t]
    units, i = [], 0
    while i < len(tokens):
        tok = tokens[i]
        if tok == "\u00b7":
            nxt = tokens[i + 1] if i + 1 < len(tokens) else ""
            prev = units.pop() if units else ""
            units.append(" ".join(x for x in (prev, "\u00b7", nxt) if x))
            i += 2
            continue
        units.append(tok)
        i += 1
    out = []
    for unit in units:
        if not unit:
            continue
        unit = _isolate_parens(unit)
        if LICENCE_RE.search(unit.replace("\u00a0", " ").replace("\u2068", "").replace("\u2069", "")):
            out.append('<span data-note-atom="licence" style="white-space:nowrap">%s</span>'
                       % esc_isolated(unit))
        else:
            out.append('<span style="white-space:nowrap">%s</span>' % esc_isolated(unit))
    return " ".join(out)


def _block_dir(text: str) -> str:
    """rtl when the block carries Arabic, ltr when it does not.

    The credit line is a block of its own inside an RTL card, and a block whose base direction
    is rtl puts its logical end at its visual left. For an all-Latin credit that is wrong: the
    algorithms-unplugged credit is authored "Algorithms Unplugged - Berthold Voecking ... Dorothea
    Wagner (editors)" and drew with "(editors)" in front of the book title, which is a word moved
    to the other end of the line rather than a word changed. The block keeps its right alignment
    either way; only the direction it resolves neutrals against follows its own content.
    """
    return "rtl" if re.search(r"[\u0621-\u064A]", text or "") else "ltr"


def note_segments(text: str) -> str:
    """The note as two blocks: the credit, a drawn divider, then the licence.

    No separator token is left in the text. The divider is a 1px rule at the card's own
    width, so it cannot end a line or begin one, and the URI sits last in its block inside
    its own nowrap atom - if that block ever wraps, the URI is alone on the second line and
    the block's width governs the wrap rather than the card's.
    """
    credit, licence, uri = note_blocks(text)
    out = []
    if credit:
        out.append('<div dir="%s" style="width:1500px;margin-inline-start:auto;text-align:right">%s</div>'
                   % (_block_dir(credit), _words(credit)))
    if licence or uri:
        glue = _words(licence) if licence else ""
        atom = ('<span data-note-atom="licence" '
                'style="white-space:nowrap;direction:ltr;unicode-bidi:isolate">%s</span>'
                % esc_isolated(uri)) if uri else ""
        out.append('<div dir="%s" style="width:1500px;margin-inline-start:auto;text-align:right;'
                   'margin-top:6px">%s%s</div>'
                   % (_block_dir(licence or uri), glue + (" " if glue and atom else ""), atom))
    return "".join(out)


def _byline_dir(text: str) -> str:
    """rtl when the byline carries Arabic, auto when it does not.

    Same defect as the closing note: dir="auto" takes the paragraph's direction from its first
    strong character, so "Better Auth — مصادقة شاملة لـ TypeScript" resolved LTR and drew its
    Arabic backwards - "ل شاملة مصادقة" where the spec says "مصادقة شاملة لـ" - and sat at the
    left margin of a card that is right-aligned everywhere else.

    A pure-Latin byline under a headline is deliberately left on auto: it renders left-aligned
    today, and dir="rtl" moves it to the right margin - measured on postgres-internals/pgsqlappendix,
    x=100 to the right edge - which is a layout change on 143 cards for no gain, because the defect
    being fixed here is reversed Arabic and that only exists where Arabic exists.

    That reasoning stops at the headline slot. A byline promoted into it is the card's one large
    line, and a Latin destination name there resolved LTR and sat in the opposite corner from every
    other line on the card: aosabook's "Jitsi" at the left margin above a right-aligned path and
    credits. Those 143 cards are exactly the cards that read wrong, so the promoted case takes the
    card's direction and alignment, decided in closing() where the promotion happens. Changing this
    function back to govern the promoted line would restore the corner defect; do not.
    """
    return "rtl" if ARABIC.search(text or "") else "auto"


def closing(scene: dict) -> str:
    """Last card: where the reader goes next, and the attribution.

    The English title sits above the h1 as a `.title-en` line, right-aligned so it
    ends at the same edge as the Arabic title, the byline and the URL. It used to
    have no line at all, so every closing card read Arabic-only; and when the line
    was added it defaulted to the left margin, because `.title-en` is
    `direction:ltr` inside a stretched flex column, which left it detached from
    the right-aligned column it belongs to.

    A destination page with no Arabic name (htmx, for one) sets
    `latin_title_only`: the single Latin title then sits in the headline slot and
    the `.title-en` line is left out, so the card prints the name once instead of
    twice.

    Two rules keep that line off, and they are composed here rather than left to
    collide: the card is `latin_title_only`, or its English line is the same string
    as its title (a page called DevSecOps in both languages). The grey line is drawn
    only when there is a line to draw and neither rule applies, and the headline
    takes the no-line gap in exactly those cases.

    The promotion has two guards, both added 20 Dec. A spec with a headline of its own
    keeps it: the promotion fills a missing headline and does not replace one. And a
    byline that would need more than one line in the headline slot puts the card back on
    its own headline - the build measures the promoted line with the probe and rebuilds
    with `keep_headline` when it wraps, so the decision is made where the text is drawn
    rather than from a character count.

    A promoted byline is the headline, so it is drawn in the card's own direction and
    alignment rather than its own: a card whose byline is a Latin name - aosabook's
    "Jitsi" - resolved dir="auto" to LTR and sat at the left margin of a card that is
    right-aligned everywhere else, once the Arabic label in front of the name was
    stripped. `_byline_dir` keeps a pure-Latin byline on auto on purpose, for the
    byline that sits under a headline; that reasoning does not apply to the line that
    is standing in for the headline.

    A mixed title can open with a Latin name and still read in Arabic order: the
    book index calls itself Go الفعّالة, and dir="auto" resolves that to LTR because
    the first strong character is Latin, so the headline drew as الفعّالة Go and sat
    at the left margin, away from the right-aligned column it belongs to. The
    destination page draws it in the page's direction, which is RTL, so `title_dir`
    lets a spec say which one this card means. Omitted, the old behaviour stands.
    """
    title_px = scene.get("title_px", 112)
    # The promotion is a claim about layout, and only the render can settle it: the
    # byline is often the destination's whole name plus a gloss, and at display size
    # it wraps mid-name. The build measures the promoted line and sets keep_headline
    # when it needs more than one line, which puts the card back on its own headline.
    carries = _byline_has_title(scene) and not scene.get("keep_headline")
    title_dir = scene.get("title_dir") or ("ltr" if scene.get("latin_title_only") else "auto")
    if title_dir not in ("auto", "rtl", "ltr"):
        raise ValueError(f"title_dir must be auto, rtl or ltr, not {title_dir!r}")
    title_align = "text-align:right;" if (scene.get("latin_title_only") or title_dir == "rtl") else ""
    return f"""
<div class="zone">
  <div class="eyebrow">{esc(eyebrow_html(scene))}</div>
  {f'<div class="title-en" style="font-size:{_eyebrow_px(scene["title_en"], title_px)}px;letter-spacing:0.01em;margin-bottom:10px">{esc(theme.without_chapter_number(scene["title_en"], keep_if_empty=True))}</div>' if (scene.get("title_en") and not scene.get("latin_title_only") and not _repeats_title(scene)) else ""}
  {'' if carries else f'<h1 dir="{title_dir}" style="{title_align}font-size:{title_px}px;margin-top:{30 if (scene.get("latin_title_only") or not scene.get("title_en") or _repeats_title(scene)) else 6}px;width:1450px">{esc_isolated(scene["title_en"] if scene.get("latin_title_only") else scene["title"])}</h1>'}
  <div style="height:1px;background:#b9a98d;margin:52px 0 28px;width:1450px"></div>
  <div dir="{(("rtl" if title_dir == "auto" else title_dir) if carries else _byline_dir(scene.get("byline", "")))}" style="font-size:{_byline_px(title_px) if carries else 34}px;font-weight:500;line-height:1.25{";text-align:right;width:1450px" if carries and (title_dir == "auto" or title_align) else (";width:1450px" if carries else "")}">{esc(scene.get("byline", ""))}</div>
  <div class="mono" style="font-size:26px;color:#14524a;margin-top:{26 if carries else 12}px;text-align:right">{esc(scene.get("url", ""))}</div>
  <div dir="rtl" style="font-size:{scene.get("note_px", 20)}px;color:#5f646d;margin-top:34px;text-align:right;width:1500px;margin-inline-start:auto;line-height:1.5">{note_segments(scene.get("note", ""))}</div>
</div>"""


TEMPLATES = {
    "section": section,
    "takeaway": takeaway,
    "title": title,
    "closing": closing,
}


def build(scene: dict) -> str:
    if scene.get("html"):
        return scene["html"]
    name = scene.get("template", "section")
    if name not in TEMPLATES:
        raise SystemExit(f"unknown template {name!r} in scene {scene.get('id')}")
    return TEMPLATES[name](scene)
