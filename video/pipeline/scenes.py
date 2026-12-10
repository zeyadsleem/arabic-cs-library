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

import html as _html

DEFAULT_CHAPTERS = [
    "بناء التجريدات بالإجراءات",
    "بناء التجريدات بالبيانات",
    "الوحدانية والكائنات والحالة",
    "التجريد فوق اللغوي",
    "الحوسبة بآلات المسجّلات",
]


def esc(text: str) -> str:
    return _html.escape(text, quote=False)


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
        f'<div class="t">{esc(item)}</div></div>'
        for i, item in enumerate(items, start=1)
    )
    return f'<div class="items" style="font-size:{font_px}px">{rows}</div>'


def code_html(code, caption=None) -> str:
    if not code:
        return ""
    cap = f'<div class="cap">{esc(caption)}</div>' if caption else ""
    return f'{cap}<div class="code"><pre>{esc(code)}</pre></div>'


EYEBROW_COL_PX = 1180


def _eyebrow_px(text: str, title_px: int) -> int:
    """English eyebrow above the h1: as large as the title allows, never wider
    than the text column and never wrapped."""
    want = int(title_px * 0.40)
    fit = int(EYEBROW_COL_PX / (0.62 * max(1, len(text))))
    return max(18, min(want, fit))


def section(scene: dict) -> str:
    """Kicker + title, then the 3-5 lines of what the section covers."""
    body = ""
    if scene.get("rail"):
        body += rail(scene.get("chapters") or DEFAULT_CHAPTERS, scene["rail"])
    title_px = scene.get("title_px", 88)
    body += f"""
<div class="cbody">
  <div class="kicker"><div class="eyebrow rubric">{esc(scene["kicker"])}</div><div class="line"></div></div>
  {f'<div class="title-en" style="font-size:{_eyebrow_px(scene["title_en"], title_px)}px;letter-spacing:0.01em;margin-bottom:10px">{esc(scene["title_en"])}</div>' if scene.get("title_en") else ""}
  <h1 style="font-size:{title_px}px">{esc(scene["title"])}</h1>
  <div class="late">
    {items_html(scene.get("items", []), scene.get("item_px", 34), scene.get("item_pad", 22))}
    {code_html(scene.get("code"), scene.get("code_caption"))}
  </div>
</div>"""
    return body


def takeaway(scene: dict) -> str:
    """Eyebrow + heading, then the lines that should survive the video."""
    return f"""
<div class="zone">
  <div class="eyebrow jade">{esc(scene["eyebrow"])}</div>
  {f'<div class="title-en" style="font-family:var(--latin);font-size:{int(scene.get("title_px", 92)*0.42)}px;color:#5f646d;letter-spacing:0.01em;white-space:nowrap;margin-bottom:6px">{esc(scene["title_en"])}</div>' if scene.get("title_en") else ""}
  <h1 style="font-size:{scene.get("title_px", 92)}px;margin-top:{6 if scene.get("title_en") else 22}px;margin-bottom:40px">{esc(scene["title"])}</h1>
  <div class="late">
    {items_html(scene.get("items", []), scene.get("item_px", 38), scene.get("item_pad", 17))}
    {f'<div class="naskh" style="font-size:30px;margin-top:40px;width:1400px;color:#5f646d">{esc(scene["note"])}</div>' if scene.get("note") else ""}
  </div>
</div>"""


def title(scene: dict) -> str:
    """Opening card: the book or course, then a column of real numbers."""
    stats = "".join(
        f'<div class="stat" style="padding:16px 0;border-top:1px solid #d8cbb4">'
        f'<div class="v" style="font-size:{52 if len(str(s["value"])) < 5 else 38}px">{esc(str(s["value"]))}</div>'
        f'<div class="k">{esc(s["label"])}</div></div>'
        for s in scene.get("stats", [])
    )
    return f"""
<div class="zone" style="flex-direction:row;align-items:center">
  <div style="width:1200px">
    <div class="eyebrow">{esc(scene.get("eyebrow", ""))}</div>
    <h1 style="font-size:{scene.get("title_px", 118)}px;margin-top:26px;line-height:1.16">{esc(scene["title"])}</h1>
    <div style="height:1px;background:#b9a98d;margin:38px 0 22px"></div>
    <div class="en" style="font-size:27px;text-align:right">{esc(scene.get("title_en", ""))}</div>
    <div style="font-size:32px;color:#4c525c;margin-top:14px;font-weight:500">{esc(scene.get("byline", ""))}</div>
    <div class="naskh" style="font-size:38px;margin-top:30px;width:1080px">{esc(scene.get("lede", ""))}</div>
  </div>
  <div class="late" style="width:480px;padding-right:48px">{stats}</div>
</div>"""


def closing(scene: dict) -> str:
    """Last card: where the reader goes next, and the attribution."""
    return f"""
<div class="zone">
  <div class="eyebrow">{esc(scene.get("eyebrow", ""))}</div>
  <h1 style="font-size:{scene.get("title_px", 112)}px;margin-top:30px;width:1450px">{esc(scene["title"])}</h1>
  <div style="height:1px;background:#b9a98d;margin:52px 0 28px;width:1450px"></div>
  <div style="font-size:34px;font-weight:500">{esc(scene.get("byline", ""))}</div>
  <div class="mono" style="font-size:26px;color:#14524a;margin-top:12px;text-align:right">{esc(scene.get("url", ""))}</div>
  <div style="font-size:20px;color:#5f646d;margin-top:34px">{esc(scene.get("note", ""))}</div>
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
