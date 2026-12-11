import { chromium } from '@playwright/test';
const browser = await chromium.launch();
const pages = [
  ['hono/getting-started', 'hono'],
  ['db-design/chapter-12', 'db'],
  ['hpbn/mobile-networks', 'hpbn'],
];
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
for (const [slug, name] of pages) {
  const page = await ctx.newPage();
  await page.goto(`http://127.0.0.1:4179/arabic-cs-library/book/${slug}/index/`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);
  const m = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const docSW = document.documentElement.scrollWidth;
    const t = document.querySelector('.reader-content table');
    let table = null, broken = [], chips = [];
    if (t) {
      const r = t.getBoundingClientRect();
      const cells = [...t.querySelectorAll('tr')].slice(0, 2).map((tr) => [...tr.children].map((c) => { const b = c.getBoundingClientRect(); return { x: Math.round(b.left), w: Math.round(b.width) }; }));
      const walker = document.createTreeWalker(t, NodeFilter.SHOW_TEXT);
      let n;
      while ((n = walker.nextNode())) {
        const txt = n.nodeValue;
        if (!txt || !txt.trim()) continue;
        const re = /\S+/g; let mm;
        while ((mm = re.exec(txt))) {
          const rr = document.createRange(); rr.setStart(n, mm.index); rr.setEnd(n, mm.index + mm[0].length);
          const rects = [...rr.getClientRects()].filter((x) => x.width > 0.5);
          if (rects.length > 1) broken.push(mm[0]);
        }
      }
      chips = [...t.querySelectorAll('code')].slice(0, 3).map((c) => { const b = c.getBoundingClientRect(); return { text: c.textContent.slice(0, 22), w: Math.round(b.width), h: Math.round(b.height), ws: getComputedStyle(c).whiteSpace, ow: getComputedStyle(c).overflowWrap }; });
      const cs = getComputedStyle(t);
      table = { x: Math.round(r.left), w: Math.round(r.width), sw: t.scrollWidth, cw: t.clientWidth, ovx: cs.overflowX, cls: t.className, scrollLeft: t.scrollLeft, cells,
                maxScroll: t.scrollWidth - t.clientWidth };
    }
    const units = [...document.querySelectorAll('.latin-unit')];
    const uws = units.map((u) => Math.round(u.getBoundingClientRect().width));
    const wideUnits = units.filter((u) => u.getBoundingClientRect().width > u.parentElement.getBoundingClientRect().width + 1).length;
    return { vw, docSW, table, broken: broken.slice(0, 6), brokenCount: broken.length, chips, unitCount: units.length, widestUnit: uws.length ? Math.max(...uws) : 0, wideUnits };
  });
  console.log(name, JSON.stringify(m));
  await page.close();
}
await browser.close();
