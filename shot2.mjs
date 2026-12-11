import { chromium } from '@playwright/test';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await ctx.newPage();
await page.goto('http://127.0.0.1:4179/arabic-cs-library/book/hono/getting-started/index/', { waitUntil: 'networkidle' });
await page.waitForTimeout(700);
await page.evaluate(() => { const t = document.querySelector('.reader-content table'); t.scrollIntoView({ block: 'start' }); window.scrollBy(0, -60); });
await page.waitForTimeout(400);
const geo = await page.evaluate(() => { const t = document.querySelector('.reader-content table'); const r = t.getBoundingClientRect(); return { top: Math.round(r.top), h: Math.round(r.height) }; });
const clipH = Math.min(geo.h + 40, 844 - Math.max(0, geo.top) - 10);
await page.screenshot({ path: '/home/sandbox/work/shots/after12-hono-390-rest.png', clip: { x: 0, y: Math.max(0, geo.top - 10), width: 390, height: clipH } });
// scroll the table to its end
const st = await page.evaluate(() => { const t = document.querySelector('.reader-content table'); t.scrollLeft = -(t.scrollWidth - t.clientWidth); return { scrollLeft: t.scrollLeft, max: t.scrollWidth - t.clientWidth, cls: t.className }; });
await page.waitForTimeout(400);
await page.screenshot({ path: '/home/sandbox/work/shots/after12-hono-390-end.png', clip: { x: 0, y: Math.max(0, geo.top - 10), width: 390, height: clipH } });
console.log(JSON.stringify({ geo, st, clipH }));
await browser.close();
