import { chromium } from '@playwright/test';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await ctx.newPage();
await page.goto('http://127.0.0.1:4179/arabic-cs-library/book/hono/getting-started/index/', { waitUntil: 'networkidle' });
await page.waitForTimeout(600);
const out = await page.evaluate(() => {
  const vw = document.documentElement.clientWidth;
  const tables = [...document.querySelectorAll('.reader-content table')];
  const res = { vw, docSW: document.documentElement.scrollWidth, tableCount: tables.length, tables: [] };
  tables.forEach((t, ti) => {
    const tr = t.getBoundingClientRect();
    const chain = [];
    let el = t;
    while (el && el !== document.documentElement) {
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      chain.push({
        tag: el.tagName.toLowerCase(),
        cls: (el.className || '').toString().slice(0, 60),
        cw: el.clientWidth, sw: el.scrollWidth,
        x: Math.round(r.left), w: Math.round(r.width),
        ovx: cs.overflowX, ws: cs.whiteSpace, dir: cs.direction,
      });
      el = el.parentElement;
    }
    const firstRow = t.querySelector('tr');
    const cells = firstRow ? [...firstRow.children].map((c) => {
      const r = c.getBoundingClientRect();
      return { tag: c.tagName.toLowerCase(), x: Math.round(r.left), w: Math.round(r.width), text: c.innerText.slice(0, 40).replace(/\n/g, ' | ') };
    }) : [];
    res.tables.push({ ti, x: Math.round(tr.left), w: Math.round(tr.width), chain, cells });
  });
  const wide = [];
  document.querySelectorAll('*').forEach((el) => {
    if (el.scrollWidth > el.clientWidth + 1 && el.clientWidth > 0) {
      wide.push({ tag: el.tagName.toLowerCase(), cls: (el.className || '').toString().slice(0, 50), cw: el.clientWidth, sw: el.scrollWidth, ovx: getComputedStyle(el).overflowX });
    }
  });
  res.wide = wide.slice(0, 12);
  // find the cell whose text starts with cloudfl
  const hit = [...document.querySelectorAll('td, th')].find((c) => /cloudfl/i.test(c.innerText));
  if (hit) {
    const inner = [...hit.querySelectorAll('*')].map((e) => ({ tag: e.tagName.toLowerCase(), cls: (e.className||'').toString().slice(0,50), ws: getComputedStyle(e).whiteSpace, ww: getComputedStyle(e).wordBreak, ovw: getComputedStyle(e).overflowWrap, text: e.innerText.slice(0,30) }));
    res.chipCell = { html: hit.innerHTML.slice(0, 400), text: hit.innerText, inner, cw: hit.clientWidth, sw: hit.scrollWidth };
  }
  return res;
});
console.log(JSON.stringify(out, null, 1));
await browser.close();
