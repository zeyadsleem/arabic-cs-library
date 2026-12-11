import { chromium } from '@playwright/test';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await ctx.newPage();
await page.goto('http://127.0.0.1:4179/arabic-cs-library/book/hono/getting-started/index/', { waitUntil: 'networkidle' });
await page.waitForTimeout(500);
const variants = {
  base: '',
  noBreakWord: '.reader-content :is(td, th) { overflow-wrap: normal }',
  pad8: '.reader-content :is(td, th) { padding-left: 8px; padding-right: 8px }',
  both: '.reader-content :is(td, th) { overflow-wrap: normal; padding-left: 8px; padding-right: 8px }',
  both6: '.reader-content :is(td, th) { overflow-wrap: normal; padding-left: 6px; padding-right: 6px }',
};
const measure = async (css) => {
  return await page.evaluate((cssText) => {
    let s = document.getElementById('probe-style');
    if (!s) { s = document.createElement('style'); s.id = 'probe-style'; document.head.appendChild(s); }
    s.textContent = cssText;
    const t = document.querySelector('.reader-content table');
    const cs = getComputedStyle(t.querySelector('td'));
    const broken = [];
    const walker = document.createTreeWalker(t, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = walker.nextNode())) {
      const txt = n.nodeValue;
      if (!txt || !txt.trim()) continue;
      const re = /\S+/g; let m;
      while ((m = re.exec(txt))) {
        const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
        const rects = [...r.getClientRects()].filter((x) => x.width > 0.5);
        if (rects.length > 1) broken.push(m[0]);
      }
    }
    const cells = [...t.querySelectorAll('tr')].slice(0, 2).map((tr) => [...tr.children].map((c) => Math.round(c.getBoundingClientRect().width)));
    const first = t.querySelector('tr').children;
    return { sw: t.scrollWidth, cw: t.clientWidth, pad: cs.paddingLeft + '/' + cs.paddingRight, broken: broken.slice(0, 6), brokenCount: broken.length, cells };
  }, css);
};
for (const [k, v] of Object.entries(variants)) {
  const m = await measure(v);
  console.log(k, JSON.stringify(m));
}
await browser.close();
