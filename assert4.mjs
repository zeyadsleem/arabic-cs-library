import fs from 'node:fs';
import path from 'node:path';
const ENT = { '&lt;': '<', '&gt;': '>', '&amp;': '&', '&quot;': '"', '&#8217;': '’', '&#8594;': '→', '&nbsp;': ' ' };
const decode = (h) => h.replace(/&#x([0-9a-f]+);/gi, (_, c) => String.fromCodePoint(parseInt(c, 16))).replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d))).replace(/&(?:lt|gt|amp|quot|nbsp);/g, (m) => ENT[m] || m);
const plain = (h) => decode(h.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const codeIn = (h) => [...h.matchAll(/<(?:code|pre)\b[^>]*>([\s\S]*?)<\/(?:code|pre)>/g)].map((m) => plain(m[1])).join(' | ');
const proseIn = (h) => plain(h.replace(/<(?:code|pre)\b[^>]*>[\s\S]*?<\/(?:code|pre)>/g, ' ')).replace(/[|*()`]/g, ' ').replace(/\s+/g, ' ').trim();
const cells = (r) => [...r.matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/g)].map((c) => c[1]);
const rowsOf = (t) => [...t.matchAll(/<tr\b[\s\S]*?<\/tr>/g)].map((x) => x[0]);
function sourceTable(chapter, id) {
  const dir = path.join('content-src/dive-into-systems', chapter);
  if (!fs.existsSync(dir)) return undefined;
  for (const f of fs.readdirSync(dir)) {
    if (!f.endsWith('.html')) continue;
    const t = fs.readFileSync(path.join(dir, f), 'utf8');
    const m = t.match(new RegExp(`<table[^>]*id="${id}"[\\s\\S]*?</table>`));
    if (m) return m[0];
  }
  return undefined;
}
let pass = 0, fail = 0, skip = 0;
const only = process.env.ONLY ? new Set(process.env.ONLY.split(',')) : null;
for (const chapter of process.argv.slice(2)) {
  const file = `src/lib/generated/sections/dive-into-systems__${chapter}--index.json`;
  if (!fs.existsSync(file)) continue;
  const page = JSON.parse(fs.readFileSync(file, 'utf8'));
  for (const m of page.html.matchAll(/<table[^>]*id="([^"]+)"[\s\S]*?<\/table>/g)) {
    const id = m[1];
    if (only && !only.has(id)) continue;
    const src = sourceTable(chapter, id);
    if (src === undefined) { skip++; continue; }
    const sRows = rowsOf(src), lRows = rowsOf(m[0]);
    const problems = [];
    if (sRows.length !== lRows.length) problems.push(`rows ${lRows.length} vs source ${sRows.length}`);
    for (let r = 0; r < Math.min(sRows.length, lRows.length); r++) {
      const sC = cells(sRows[r]), lC = cells(lRows[r]);
      if (sC.length !== lC.length) { problems.push(`row ${r + 1}: ${lC.length} cells vs source ${sC.length}`); continue; }
      for (let c = 0; c < sC.length; c++) {
        const sCode = codeIn(sC[c]), lCode = codeIn(lC[c]);
        if (sCode !== lCode) problems.push(`row ${r + 1} cell ${c + 1} code: page "${lCode.slice(0, 60)}" vs source "${sCode.slice(0, 60)}"`);
        const sP = proseIn(sC[c]), lP = proseIn(lC[c]);
        if (sP.length > 12 && lP.length < 3) problems.push(`row ${r + 1} cell ${c + 1} prose missing: source "${sP.slice(0, 60)}"`);
      }
    }
    if (problems.length) { fail++; console.log('FAIL', chapter, id); for (const p of problems.slice(0, 6)) console.log('   ', p); }
    else pass++;
  }
}
console.log(`\n${pass} pass, ${fail} fail, ${skip} skip`);
