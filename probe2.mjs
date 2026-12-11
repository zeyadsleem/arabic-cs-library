import { chromium } from '@playwright/test';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await ctx.newPage();
await page.goto('http://127.0.0.1:4179/arabic-cs-library/book/hono/getting-started/index/', { waitUntil: 'networkidle' });
await page.waitForTimeout(600);
const out = await page.evaluate(() => {
  const t = document.querySelector('.reader-content table');
  const rows = [...t.querySelectorAll('tr')].map((tr) => [...tr.children].map((c) => {
    const r = c.getBoundingClientRect();
    const kids = [...c.querySelectorAll('*')].map((e) => ({ tag: e.tagName.toLowerCase(), w: Math.round(e.getBoundingClientRect().width), ws: getComputedStyle(e).whiteSpace, text: e.innerText.slice(0, 40) }));
    return { tag: c.tagName.toLowerCase(), x: Math.round(r.left), w: Math.round(r.width), sw: c.scrollWidth, cw: c.clientWidth, text: c.innerText.slice(0, 60).replace(/\n/g, ' | '), kids };
  }));
  const probe = document.createElement('div');
  probe.style.cssText = 'position:absolute;left:-9999px;top:0;visibility:hidden';
  document.body.appendChild(probe);
  const trs = [...t.querySelectorAll('tr')];
  const colCount = trs[0].children.length;
  const minByCol = [];
  for (let ci = 0; ci < colCount; ci++) {
    let mx = 0, who = '';
    for (const tr of trs) {
      const c = tr.children[ci];
      if (!c) continue;
      const d = document.createElement('div');
      d.style.cssText = 'width:min-content;position:absolute;white-space:normal';
      d.innerHTML = c.innerHTML;
      probe.appendChild(d);
      const w = d.getBoundingClientRect().width;
      if (w > mx) { mx = w; who = c.innerText.slice(0, 40); }
      probe.removeChild(d);
    }
    minByCol.push({ ci, minContent: Math.round(mx), who });
  }
  probe.remove();
  return { rows, minByCol };
});
console.log(JSON.stringify(out, null, 1));
await browser.close();
