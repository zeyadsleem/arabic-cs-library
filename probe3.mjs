import { chromium } from '@playwright/test';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await ctx.newPage();
await page.goto('http://127.0.0.1:4179/arabic-cs-library/book/hono/getting-started/index/', { waitUntil: 'networkidle' });
await page.waitForTimeout(600);
const out = await page.evaluate(() => {
  const t = document.querySelector('.reader-content table');
  const broken = [];
  const walker = document.createTreeWalker(t, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = walker.nextNode())) {
    const txt = n.nodeValue;
    if (!txt || !txt.trim()) continue;
    const re = /\S+/g;
    let m;
    while ((m = re.exec(txt))) {
      const r = document.createRange();
      r.setStart(n, m.index);
      r.setEnd(n, m.index + m[0].length);
      const rects = [...r.getClientRects()].filter((x) => x.width > 0.5);
      if (rects.length > 1) {
        broken.push({ word: m[0], rects: rects.map((x) => Math.round(x.width)), cell: n.parentElement.closest('td,th')?.innerText.slice(0, 30) });
      }
    }
  }
  const codeEl = [...t.querySelectorAll('code')].slice(0, 3).map((c) => ({ ws: getComputedStyle(c).whiteSpace, w: Math.round(c.getBoundingClientRect().width), h: Math.round(c.getBoundingClientRect().height), parentTag: c.parentElement.tagName, parentWs: getComputedStyle(c.parentElement).whiteSpace, parentOvW: getComputedStyle(c.parentElement).overflowWrap }));
  return { broken, codeEl, tableSW: t.scrollWidth, tableCW: t.clientWidth, scrollLeft: t.scrollLeft, dir: getComputedStyle(t).direction };
});
console.log(JSON.stringify(out, null, 1));
await browser.close();
