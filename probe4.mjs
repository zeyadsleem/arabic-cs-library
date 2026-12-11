import { chromium } from '@playwright/test';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await ctx.newPage();
await page.goto('http://127.0.0.1:4179/arabic-cs-library/book/hono/getting-started/index/', { waitUntil: 'networkidle' });
await page.waitForTimeout(500);
const out = await page.evaluate(() => {
  const t = document.querySelector('.reader-content table');
  const cell = [...t.querySelectorAll('td')].find((c) => c.innerText.trim().startsWith('Cloudflare D1'));
  const code = cell.querySelector('code');
  const pick = (el) => { const cs = getComputedStyle(el); return { tag: el.tagName, cls: el.className, w: Math.round(el.getBoundingClientRect().width), h: Math.round(el.getBoundingClientRect().height), ws: cs.whiteSpace, wb: cs.wordBreak, ow: cs.overflowWrap, hy: cs.hyphens, disp: cs.display, ff: cs.fontFamily.slice(0, 30), fs: cs.fontSize, lh: cs.lineHeight, pad: cs.padding, text: el.textContent }; };
  const chain = [];
  let el = code;
  while (el && el !== t) { chain.push(pick(el)); el = el.parentElement; }
  chain.push(pick(t));
  // test: force nowrap on the code
  let s = document.createElement('style'); s.textContent = '.reader-content :is(td,th) code{white-space:nowrap !important; word-break:normal !important; overflow-wrap:normal !important}'; document.head.appendChild(s);
  const after = { cellW: Math.round(cell.getBoundingClientRect().width), codeW: Math.round(code.getBoundingClientRect().width), codeH: Math.round(code.getBoundingClientRect().height), tableSW: t.scrollWidth, tableCW: t.clientWidth, cellSW: cell.scrollWidth, cellCW: cell.clientWidth };
  return { chain, after };
});
console.log(JSON.stringify(out, null, 1));
await browser.close();
