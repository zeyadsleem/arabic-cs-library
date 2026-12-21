# -*- coding: utf-8 -*-
"""Render a card with headless Chrome, and measure it while it renders.

Chrome is what shapes the Arabic: PIL and ImageMagick do not, and a fallback
font is silent, so the two things worth checking are that the four families
actually loaded and that no text runs outside its box. Both are measured on
the live page and returned with the PNG.
"""

from __future__ import annotations

import json
import hashlib
import os
import re
import subprocess
import time

import theme

CHROME = os.environ.get("CHROME", "google-chrome")
SCALE = 1.25          # render at 2400x1350, downscale to 1080p: keeps type crisp
STAGE = (theme.STAGE_W, theme.STAGE_H)   # the theme declares the stage

# Bumped whenever the probe measures something new, so a card rendered by an
# older probe is rendered again instead of passing on a check it never ran.
# 3: painted boxes and vertical clipping, after a card shipped with its code
# block's background cut by the bottom edge while the probe reported nothing.
# 7: the running head's fit is measured on the page (main, fbd09505).
# 8: an isolated Latin run's nowrap is decided on the page by measured width, and
# the decision is recorded, so a card rendered before that has to be rendered again.
# 9: the head's two halves report their rects, their line counts and pitch, and which lines
# break inside a parenthetical pair - the invariant is that the halves never intersect, which
# "one line" was only ever a proxy for.
PROBE_VERSION = 9

PROBE_JS = r"""
<script>
// A throw inside the async load handler below is a promise rejection, not an error event:
// window.onerror never sees it, the data-probe attribute is never set, and the build falls back
// to an empty probe that reads as "nothing wrong". This listener is the only thing that sees it.
window.addEventListener('unhandledrejection', (e) => {
  const r = e.reason || {};
  document.documentElement.setAttribute('data-probe-error',
    String((r.stack || r.message || r)).slice(0, 800));
});
window.addEventListener('load', async () => {
  try { await document.fonts.ready; } catch (e) {}
  // Check the families the page actually applies, read from computed style,
  // rather than a hardcoded list: a font declared in fonts.css but used by no
  // element can never load, and reporting it false forever is noise.
  const used = new Set();
  document.querySelectorAll('body *').forEach((el) => {
    const ff = getComputedStyle(el).fontFamily || '';
    ff.split(',').forEach((part) => {
      const name = part.trim().replace(/^["']|["']$/g, '');
      if (name && !['sans-serif', 'serif', 'monospace', 'system-ui'].includes(name)) used.add(name);
    });
  });
  const families = Array.from(used);
  // The cards set Arabic at weight 600; the 400 face is subsetted and never
  // loaded, so asking for 16px (400) answers for a weight nothing uses.
  const sample = { 'IBM Plex Mono': 'Aa 0123' };
  const weights = ['600', '500', '400'];
  const fonts = {};
  for (const f of families) {
    fonts[f] = weights.some(w => {
      try { return document.fonts.check(w + ' 16px "' + f + '"', sample[f] || 'أبج'); }
      catch (e) { return false; }
    });
  }
  // An isolated Latin run (U+2066 ... U+2069 in a spec) is marked data-keep-whole by
  // the card builder and told nothing more: whether it can stay on one line is a
  // question about the font that renders it, which is why it is asked here and not
  // in Python. Set the nowrap, read the run's own width against the content box of
  // the block it sits in, and put it back when it does not fit. A run whose fit is
  // unproven stays breakable, so the choice is a split or a whole run, never a clip.
  const kept = [];
  document.querySelectorAll('bdi[data-keep-whole]').forEach((b) => {
    const parent = b.parentElement;
    if (!parent) return;
    const cs = getComputedStyle(parent);
    const avail = parent.clientWidth
      - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
    b.style.whiteSpace = 'nowrap';
    const w = b.getBoundingClientRect().width;
    const fits = w <= avail + 0.5;
    if (!fits) b.style.whiteSpace = 'normal';
    b.setAttribute('data-kept', fits ? 'yes' : 'no');
    kept.push({ text: (b.textContent || '').trim().slice(0, 60), w: Math.round(w),
                avail: Math.round(avail), fits });
  });
  const overflow = [];
  const nodes = document.querySelectorAll('h1, .eyebrow, .it .t, .naskh, pre, .head div, .stat .v, .k, .cap, .label, .cbody');
  nodes.forEach((el) => {
    const r = el.getBoundingClientRect();
    const clipped = el.scrollWidth > el.clientWidth + 1;
    const outside = r.right > 1921 || r.left < -1 || r.bottom > 1081 || r.top < -1;
    if (clipped || outside) {
      overflow.push({
        tag: el.tagName.toLowerCase(),
        cls: el.className || '',
        text: (el.textContent || '').trim().slice(0, 60),
        scrollW: el.scrollWidth, clientW: el.clientWidth,
        right: Math.round(r.right), bottom: Math.round(r.bottom),
      });
    }
  });
  // An entity that reaches the screen as text means the escaping and the bidi
  // isolation fought: the card reads "&gt;" where a symbol belongs.
  // The English line above a card's title. A gate that reads only the spec can
  // pass while the template drops the line: that is how every closing card
  // shipped Arabic-only with the English sitting in its spec, so the probe
  // records what actually rendered.
  const textBox = (el) => {
    const r = document.createRange();
    r.selectNodeContents(el);
    const b = r.getBoundingClientRect();
    return {left: Math.round(b.left), right: Math.round(b.right)};
  };
  const titleEn = [...document.querySelectorAll('.title-en')].map((el) => ({
    text: (el.textContent || '').trim(), ...textBox(el),
  }));
  // The title card draws its English on a different element (.en), so the record
  // covers both and a gate can ask any card the same question.
  const enLine = [...document.querySelectorAll('.en')].map((el) => ({
    text: (el.textContent || '').trim(), ...textBox(el),
  }));
  // Where the card's own title sits, so a line that is present but on the wrong
  // edge can be measured instead of assumed.
  const h1El = document.querySelector('h1');
  const h1Box = h1El ? textBox(h1El) : null;
  const leaks = ((document.body.innerText || '').match(/&(gt|lt|amp|quot|#\d+);/g) || []).slice(0, 4);
  // A code block clips sideways as well as downwards: a line wider than its box
  // leaves the element's bottom edge well inside the frame, so a check that only
  // looks at the bottom edge passes a video showing a truncated line. Measure
  // each line on its own so the message can quote the one that does not fit.
  const clippedX = [];
  document.querySelectorAll('pre, .code').forEach((el) => {
    if (el.scrollWidth <= el.clientWidth + 1) return;
    const cs = getComputedStyle(el);
    const ruler = document.createElement('span');
    ruler.style.cssText = 'position:absolute;visibility:hidden;white-space:pre;'
      + 'font:' + cs.font + ';letter-spacing:' + cs.letterSpacing;
    document.body.appendChild(ruler);
    let worst = { w: 0, t: '' };
    (el.textContent || '').split('\n').forEach((line) => {
      ruler.textContent = line;
      const w = ruler.getBoundingClientRect().width;
      if (w > worst.w) worst = { w: w, t: line };
    });
    ruler.remove();
    clippedX.push({
      tag: el.tagName.toLowerCase(), cls: el.className || '',
      clientW: el.clientWidth, scrollW: el.scrollWidth,
      line: worst.t.slice(0, 90), lineW: Math.round(worst.w),
    });
  });
  // The series rule for the running head: it stays on one line, and both names
  // stay on it. A chapter name wide enough to wrap (Advanced Internetworking is
  // the first) is scaled down to fit before anything is measured, with a floor
  // of 92% of the standard size. Below that floor the text itself has to
  // shorten, and the wrap count below still reports it.
  const headFit = [];
  const headBox = document.querySelector('.head');
  if (headBox) {
    const sides = Array.from(headBox.children);
    const base = parseFloat(getComputedStyle(headBox).fontSize) || 23;
    const avail = headBox.clientWidth - 24;  // the gap between the two sides
    sides.forEach((el) => { el.style.whiteSpace = 'nowrap'; });
    const natural = sides.reduce((sum, el) => sum + el.getBoundingClientRect().width, 0);
    if (natural > avail) {
      const px = Math.max(base * 0.92, base * avail / natural);
      sides.forEach((el) => { el.style.fontSize = px.toFixed(2) + 'px'; });
      headFit.push({ base: base, px: +px.toFixed(2), natural: Math.round(natural), avail: avail });
    }
    sides.forEach((el) => { el.style.whiteSpace = ''; });
  }
  // A running head that wraps grows past the rule and over the card, and nothing else sees it:
  // the box gets taller instead of clipping, so the overflow check passes. Counting lines was a
  // proxy for the real invariant, which is that the two halves never intersect - wrap mode
  // deliberately puts the book name on a second line in its own column, so "one line" fails the
  // card that the layout was changed to produce. Report the halves' rects, the row they share,
  // each half's line count and pitch, and any line that breaks inside a parenthetical pair.
  function headLineTops(el) {
    const byTop = new Map();
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = walker.nextNode())) {
      const t = n.textContent || '';
      for (let i = 0; i < t.length; i++) {
        const r = document.createRange();
        r.setStart(n, i); r.setEnd(n, i + 1);
        const rects = r.getClientRects();
        if (!rects.length || rects[0].width <= 0.5) continue;
        const top = Math.round(rects[0].top);
        byTop.set(top, (byTop.get(top) || '') + t[i]);
      }
    }
    return [...byTop.entries()].sort((a, b) => a[0] - b[0]);
  }
  // A paren that opens has to close on the same line: a credit or a chapter name split
  // between "(" and ")" is unreadable in a way no width or overlap test can see.
  function brokenParens(lines) {
    const bad = [];
    lines.forEach((entry) => {
      const text = entry[1];
      let depth = 0, opened = false;
      for (const ch of text) {
        if (ch === '(' || ch === '\uff08') { depth++; opened = true; }
        else if (ch === ')' || ch === '\uff09') depth--;
      }
      if ((opened && depth !== 0) || (!opened && depth < 0)) bad.push(text.trim());
    });
    return bad;
  }
  const headLines = [];
  const headRects = [];
  let headRow = null;
  const headEl = document.querySelector('.head');
  if (headEl) {
    headRow = headEl.clientWidth;
    headEl.querySelectorAll(':scope > div').forEach((el, i) => {
      const r = el.getBoundingClientRect();
      headRects.push({half: i === 0 ? 'head_left' : 'head_right',
                      left: Math.round(r.left), right: Math.round(r.right),
                      top: Math.round(r.top), bottom: Math.round(r.bottom),
                      width: Math.round(r.width)});
      const lines = headLineTops(el);
      if (lines.length > 1) {
        headLines.push({text: (el.textContent || '').trim(), lines: lines.length,
                        pitch: lines[1][0] - lines[0][0],
                        half: i === 0 ? 'head_left' : 'head_right',
                        broken: brokenParens(lines)});
      }
    });
  }
  // A padded wrapper paints past the frame even when the text inside it fits:
  // the code block's tan background is on .code, not on the pre, so measuring
  // the pre's box says nothing about whether that background is clipped. Measure
  // every element that paints something of its own - a background or a border -
  // instead of a list of selectors a new wrapper can fall outside of.
  const painted = [];
  document.querySelectorAll('body *').forEach((el) => {
    const cs = getComputedStyle(el);
    const bg = !!cs.backgroundColor && !/^(transparent|rgba\(0, 0, 0, 0\))$/.test(cs.backgroundColor);
    const border = ['Top', 'Right', 'Bottom', 'Left'].some((side) => {
      const st = cs['border' + side + 'Style'];
      return st && st !== 'none' && parseFloat(cs['border' + side + 'Width']) > 0;
    });
    if (!bg && !border) return;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return;
    if (r.bottom > 1081 || r.right > 1921 || r.left < -1 || r.top < -1) {
      painted.push({
        tag: el.tagName.toLowerCase(), cls: String(el.className || ''),
        what: bg && border ? 'background and border' : (bg ? 'background' : 'border'),
        top: Math.round(r.top), bottom: Math.round(r.bottom),
        left: Math.round(r.left), right: Math.round(r.right),
      });
    }
  });
  // A block taller than its own box loses its last lines without the box
  // growing, so the overflow check above passes it. scrollHeight is the only
  // place that shows it.
  const clippedY = [];
  document.querySelectorAll('pre, .code, .cbody, .items, .late').forEach((el) => {
    if (el.clientHeight > 0 && el.scrollHeight > el.clientHeight + 1) {
      clippedY.push({
        tag: el.tagName.toLowerCase(), cls: String(el.className || ''),
        scrollH: el.scrollHeight, clientH: el.clientHeight,
      });
    }
  });
  // A closing card may promote its byline into the headline slot. That is only right
  // when the promoted line fits there: the byline is often the destination's whole
  // name plus a gloss, and at display size it wraps and breaks mid-name, which no
  // other check can see because the card is the right height and nothing clips.
  // Report the visual line count of each dir=auto block so the build can decide with
  // a measurement taken where the text is drawn.
  const dirAuto = [];
  // Both directions: the closing note is drawn dir="rtl" so its paragraph direction
  // comes from the card's language rather than from whichever script the credit
  // happens to open with, and a probe that only looked for dir="auto" could not see
  // the block whose wrapping it is meant to measure.
  document.querySelectorAll('.zone div[dir="auto"], .zone div[dir="rtl"]').forEach((el) => {
    const range = document.createRange();
    range.selectNodeContents(el);
    const tops = new Map();
    for (const r of range.getClientRects()) {
      if (r.width <= 0.5) continue;
      const top = Math.round(r.top);
      const line = tops.get(top) || { top, left: r.left, right: r.right, rects: 0 };
      line.left = Math.min(line.left, r.left);
      line.right = Math.max(line.right, r.right);
      line.rects += 1;
      tops.set(top, line);
    }
    const lineBoxes = [...tops.values()]
      .sort((a, b) => a.top - b.top)
      .map((l) => ({ top: l.top, width: Math.round(l.right - l.left), rects: l.rects }));
    dirAuto.push({ text: (el.textContent || '').trim(), lines: tops.size, lineBoxes });
  });
  document.body.setAttribute('data-probe', JSON.stringify({ probe: __PROBE_VERSION__, fonts, overflow, leaks, clippedX, headLines, headRects, headRow, headFit, painted, clippedY, titleEn, enLine, h1Box, kept, dirAuto }));
});
</script>
"""


def _inject(html: str) -> str:
    return html.replace("</body>",
                        PROBE_JS.replace("__PROBE_VERSION__", str(PROBE_VERSION))
                        + "</body>")


_SUBREAPER_SET = False


def _become_subreaper():
    """Make this process the reaper of last resort for anything chrome orphans.

    A zombie is not a process that outlived its parent; it is a dead child nobody has
    called wait on. Chrome forks a zygote and a crashpad handler, and when the chrome
    we started exits, those grandchildren are re-parented to PID 1 - which in this
    container is runch-agent and does not reap - so they stay in the table forever.
    PR_SET_CHILD_SUBREAPER makes orphans re-parent to us instead, and then the drain
    below can wait on them. Killing the group does not help: killpg makes the zombies,
    it does not reap them.
    """
    global _SUBREAPER_SET
    if _SUBREAPER_SET:
        return
    try:
        import ctypes
        libc = ctypes.CDLL("libc.so.6", use_errno=True)
        libc.prctl(36, 1, 0, 0, 0)   # PR_SET_CHILD_SUBREAPER
    except OSError:
        pass
    _SUBREAPER_SET = True


def _drain_orphans():
    """Reap every dead child we are now the parent of, without blocking."""
    while True:
        try:
            pid, _ = os.waitpid(-1, os.WNOHANG)
        except ChildProcessError:
            return
        if pid == 0:
            return


def _chrome(args, timeout=90):
    _become_subreaper()
    res = subprocess.run(
        [CHROME, "--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars",
         "--disable-crashpad", *args], capture_output=True, text=True, timeout=timeout)
    _drain_orphans()
    # A handler that chrome forked can die a moment after the parent exits, so one
    # drain can miss it. A second pass after a short pause catches the stragglers.
    time.sleep(0.3)
    _drain_orphans()
    return res


def card_hash(html: str) -> str:
    """The fingerprint of the HTML a card was rendered from."""
    return hashlib.sha256(html.encode("utf-8")).hexdigest()


def card_is_stale(out_png: str, html: str) -> bool:
    """True when the PNG on disk was made from different HTML.

    Keyed on the HTML, not on the PNG existing. A spec or theme edit changes the
    HTML but not the filename, so a cache that only asks "is there a PNG" keeps
    the stale picture - and the render gate cannot see it, because it compares
    the video against that same stale PNG.
    """
    if not os.path.exists(out_png) or os.path.getsize(out_png) <= 20000:
        return True
    try:
        with open(out_png + ".html.sha256", encoding="utf-8") as fh:
            if fh.read().strip() != card_hash(html):
                return True
    except OSError:
        return True          # no record of what produced it: render it again
    # The HTML is unchanged, but the probe that looked at it may be older than
    # the checks the gate now runs.
    try:
        with open(out_png + ".probe.json", encoding="utf-8") as fh:
            return json.load(fh).get("probe") != PROBE_VERSION
    except (OSError, json.JSONDecodeError):
        return True


def render(html: str, out_png: str, workdir: str, name: str) -> dict:
    """Write the card PNG at 2400x1350 and return the probe result."""
    os.makedirs(workdir, exist_ok=True)
    probe_path = out_png + ".probe.json"
    if not card_is_stale(out_png, html):
        # Resumable: this exact HTML is already on disk. Return what it measured
        # when it was rendered, never an empty result - a gate that gets {}
        # reports pass on a card it did not look at.
        if os.path.exists(probe_path):
            try:
                return json.load(open(probe_path, encoding="utf-8"))
            except json.JSONDecodeError:
                pass
        return {"missing_probe": True, "fonts": {}, "overflow": []}
    page_path = os.path.join(workdir, f"{name}.html")
    with open(page_path, "w", encoding="utf-8") as fh:
        fh.write(_inject(html))

    shot = os.path.join(workdir, f"{name}-raw.png")
    # One Chrome launch for both the screenshot and the probe. Two launches per
    # card was most of the card phase; the flags compose.
    res = _chrome(["--dump-dom", "--virtual-time-budget=4000",
                   f"--force-device-scale-factor={SCALE}",
                   f"--window-size={STAGE[0]},{STAGE[1]}",
                   f"--screenshot={shot}", f"file://{page_path}"])
    if not os.path.exists(shot):
        raise SystemExit(f"chrome produced no screenshot for {name}: {res.stderr[-400:]}")

    match = re.search(r'data-probe="([^"]*)"', res.stdout)
    failure = re.search(r'data-probe-error="([^"]*)"', res.stdout)
    probe = {"fonts": {}, "overflow": [], "missing_probe": True}
    if match:
        try:
            probe = json.loads(match.group(1).replace("&quot;", '"').replace("&amp;", "&"))
        except json.JSONDecodeError:
            probe = {"fonts": {}, "overflow": [], "missing_probe": True, "parse_error": True}
    if failure and probe.get("missing_probe"):
        # the probe threw; say what it said instead of returning a clean-looking empty record
        probe["probe_error"] = (failure.group(1)
                                .replace("&quot;", '"').replace("&amp;", "&")
                                .replace("&#39;", "'").replace("&lt;", "<").replace("&gt;", ">"))

    out = out_png
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", shot,
                    "-vf", f"scale={STAGE[0]}:{STAGE[1]}:flags=lanczos",
                    "-frames:v", "1", out], check=True)
    os.remove(shot)
    with open(probe_path, "w", encoding="utf-8") as fh:
        json.dump(probe, fh, ensure_ascii=False)
    with open(out_png + ".html.sha256", "w", encoding="utf-8") as fh:
        fh.write(card_hash(html))
    return probe
