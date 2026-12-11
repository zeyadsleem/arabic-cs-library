import fs from 'node:fs';
import path from 'node:path';

const ENT = { '&lt;': '<', '&gt;': '>', '&amp;': '&', '&quot;': '"', '&#8217;': '’', '&#8594;': '→', '&nbsp;': ' ' };
const plain = (html) => html
  .replace(/<[^>]+>/g, ' ')
  .replace(/&(?:lt|gt|amp|quot|nbsp);|&#8217;|&#8594;/g, (m) => ENT[m] || m)
  .replace(/\s+/g, ' ')
  .trim();

function sourceRow(chapter, id) {
  for (const f of fs.readdirSync(path.join('content-src/dive-into-systems', chapter))) {
    if (!f.endsWith('.html')) continue;
    const t = fs.readFileSync(path.join('content-src/dive-into-systems', chapter, f), 'utf8');
    const m = t.match(new RegExp(`<table[^>]*id="${id}"[\\s\\S]*?</table>`));
    if (!m) continue;
    const rows = [...m[0].matchAll(/<tr\b[\s\S]*?<\/tr>/g)].map((x) => x[0]);
    if (rows.length < 2) return null;
    return [...rows[1].matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/g)].map((c) => plain(c[1]));
  }
  return null;
}

const chapters = process.argv.slice(2);
for (const chapter of chapters) {
  const page = JSON.parse(fs.readFileSync(`src/lib/generated/sections/dive-into-systems__${chapter}--index.json`, 'utf8'));
  for (const m of page.html.matchAll(/<table[^>]*id="([^"]+)"[\s\S]*?<\/table>/g)) {
    const id = m[1];
    const expected = sourceRow(chapter, id);
    if (!expected) { console.log('SKIP', chapter, id, '(no source table)'); continue; }
    const rows = [...m[0].matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map((r) => [...r[1].matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/g)].map((c) => plain(c[1])));
    const landed = rows[1] ?? [];
    const ok = expected.every((cell, i) => (landed[i] ?? '').startsWith(cell.slice(0, 40)));
    console.log(ok ? 'PASS' : 'FAIL', chapter, id, '| expected:', expected[0].slice(0, 30), '| landed:', (landed[0] ?? '').slice(0, 30));
  }
}
