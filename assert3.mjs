import fs from 'node:fs';
import path from 'node:path';

const ENT = { '&lt;': '<', '&gt;': '>', '&amp;': '&', '&quot;': '"', '&#8217;': '’', '&#8594;': '→', '&nbsp;': ' ' };
const plain = (html) => html
  .replace(/<[^>]+>/g, ' ')
  .replace(/&(?:lt|gt|amp|quot|nbsp);|&#8217;|&#8594;/g, (m) => ENT[m] || m)
  .replace(/\s+/g, ' ')
  .trim();
const codeIn = (html) => [...html.matchAll(/<(?:code|pre)\b[^>]*>([\s\S]*?)<\/(?:code|pre)>/g)].map((m) => plain(m[1])).join(' | ');
const cells = (rowHtml) => [...rowHtml.matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/g)].map((c) => c[1]);
const rowsOf = (tableHtml) => [...tableHtml.matchAll(/<tr\b[\s\S]*?<\/tr>/g)].map((x) => x[0]);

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

const chapters = process.argv.slice(2);
let pass = 0, fail = 0, skip = 0;
for (const chapter of chapters) {
  const file = `src/lib/generated/sections/dive-into-systems__${chapter}--index.json`;
  if (!fs.existsSync(file)) continue;
  const page = JSON.parse(fs.readFileSync(file, 'utf8'));
  for (const m of page.html.matchAll(/<table[^>]*id="([^"]+)"[\s\S]*?<\/table>/g)) {
    const id = m[1];
    const src = sourceTable(chapter, id);
    if (src === undefined) { console.log('SKIP', chapter, id, '(no source table with that id)'); skip++; continue; }
    const sRows = rowsOf(src), lRows = rowsOf(m[0]);
    const problems = [];
    if (sRows.length !== lRows.length) problems.push(`rows ${lRows.length} vs source ${sRows.length}`);
    const n = Math.min(sRows.length, lRows.length);
    for (let r = 0; r < n; r++) {
      const sC = cells(sRows[r]), lC = cells(lRows[r]);
      if (sC.length !== lC.length) { problems.push(`row ${r + 1}: ${lC.length} cells vs source ${sC.length}`); continue; }
      for (let c = 0; c < sC.length; c++) {
        const sCode = codeIn(sC[c]), lCode = codeIn(lC[c]);
        if (sCode !== lCode) problems.push(`row ${r + 1} cell ${c + 1} code: page "${lCode.slice(0, 50)}" vs source "${sCode.slice(0, 50)}"`);
        if (sCode === '' && plain(sC[c]).length > 0 && plain(lC[c]).length === 0) problems.push(`row ${r + 1} cell ${c + 1}: empty on page, source has "${plain(sC[c]).slice(0, 40)}"`);
      }
    }
    if (problems.length) { fail++; console.log('FAIL', chapter, id); for (const p of problems.slice(0, 4)) console.log('   ', p); }
    else { pass++; console.log('PASS', chapter, id); }
  }
}
console.log(`\n${pass} pass, ${fail} fail, ${skip} skip`);
