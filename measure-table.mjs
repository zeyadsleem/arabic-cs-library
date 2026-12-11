import { chromium } from '@playwright/test';
const label = process.argv[2] || 'after7';
const BASE = 'http://127.0.0.1:4179/arabic-cs-library';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await ctx.newPage();

// hono table: cell minimums, column widths, whether words break mid-word
await page.goto(BASE + '/book/hono/getting-started/index/', { waitUntil: 'networkidle' });
await page.waitForTimeout(350);
const table = await page.evaluate(() => {
  const t = [...document.querySelectorAll('.reader-content table')].find((x) => x.textContent.includes('authentication and authorization'));
  if (!t) return { found: false };
  const cells = [...t.querySelectorAll('td, th')];
  const unit = [...t.querySelectorAll('.latin-unit')].find((u) => u.textContent.includes('authentication and authorization'));
  const midWord = [];
  for (const cell of cells) {
    const r = document.createRange();
    r.selectNodeContents(cell);
    const rects = [...r.getClientRects()];
    // a line box narrower than the longest word means the word was broken
    const words = cell.textContent.trim().split(/\s+/).filter((w) => w.length > 4);
    const longest = words.reduce((a, b) => (b.length > a.length ? b : a), '');
    const widest = rects.reduce((m, x) => Math.max(m, x.width), 0);
    if (longest && widest < longest.length * 4) midWord.push({ longest, widest: Math.round(widest) });
  }
  return {
    found: true,
    tableScroll: { scrollWidth: Math.round(t.scrollWidth), clientWidth: Math.round(t.clientWidth) },
    cellWidths: cells.slice(0, 6).map((c) => Math.round(c.getBoundingClientRect().width)),
    unitWidth: unit ? Math.round(unit.getBoundingClientRect().width) : null,
    unitCell: unit ? Math.round(unit.closest('td').getBoundingClientRect().width) : null,
    midWord: midWord.slice(0, 5),
    rows: t.querySelectorAll('tr').length,
  };
});
console.log(label, 'hono table', JSON.stringify(table));
await page.evaluate(() => {
  const t = [...document.querySelectorAll('.reader-content table')].find((x) => x.textContent.includes('authentication and authorization'));
  if (t) window.scrollTo(0, t.getBoundingClientRect().top + window.scrollY - 80);
});
await page.waitForTimeout(250);
await page.screenshot({ path: `/home/sandbox/work/shots/${label}-hono-getting-started-390-table.png` });

// pgsql12: the 12.1.2 heading size and which rule sets it
await page.goto(BASE + '/book/postgres-internals/pgsql12/index/', { waitUntil: 'networkidle' });
await page.waitForTimeout(350);
const heading = await page.evaluate(() => {
  const h = [...document.querySelectorAll('.reader-content h2, .reader-content h3')].find((x) => /12\.1\.2/.test(x.textContent));
  if (!h) return { found: false };
  const cs = getComputedStyle(h);
  const r = h.getBoundingClientRect();
  return { found: true, tag: h.tagName, text: h.textContent.slice(0, 60), fontSize: cs.fontSize, lineHeight: cs.lineHeight, height: Math.round(r.height), width: Math.round(r.width) };
});
console.log(label, 'pgsql12 heading', JSON.stringify(heading));
await page.evaluate(() => {
  const h = [...document.querySelectorAll('.reader-content h2, .reader-content h3')].find((x) => /12\.1\.2/.test(x.textContent));
  if (h) window.scrollTo(0, h.getBoundingClientRect().top + window.scrollY - 120);
});
await page.waitForTimeout(250);
await page.screenshot({ path: `/home/sandbox/work/shots/${label}-pgsql12-390-heading.png` });
await browser.close();
