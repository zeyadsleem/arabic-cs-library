#!/usr/bin/env node
/**
 * Every row's object name must name that row's own page.
 *
 * check:video asks whether the object a row names exists in its item, and a
 * shuffled mapping passes that perfectly: swap two rows and every named object
 * still exists. Nothing we ran asked whether the object belongs to the page it is
 * attached to, which is the same shape as a licence gate that passes a card with no
 * marker - a check that asks whether the thing exists and never whether it is the
 * right thing.
 *
 * The name carries the page; a sha does not. So this asserts that the object name
 * carries the page's own slug as a whole segment of the name, never as a substring:
 * sql-where-clause is a substring of sql-where-clause-functions, and a substring
 * test would pass a row pointing at the wrong page.
 *
 * The tree writes names three ways and all three are legitimate, so the test accepts
 * all three rather than forcing a rename:
 *   book--chapter--slug-v2      the pipeline's own form
 *   book-chapter--slug-v2       the older form, book and chapter joined by one dash
 *   book-slug-v2                same, for a page that is its own chapter
 * The slug compared against is the page's last path segment, or the chapter for an
 * index page, because `index` is a page name rather than a subject.
 *
 * A name that carries no book prefix at all cannot be tested this way. Those are
 * listed in EXEMPT by exact name with the reason, not matched by a pattern, so
 * adding one is a deliberate act rather than a shape a name happens to fit.
 *
 * No network and no item listing: this runs when the archive is unreachable.
 *
 * Usage: node scripts/check-row-objects.mjs [--json]
 */
import { readFileSync } from 'node:fs';

const MAP = 'src/lib/video-map.json';

// Exact object names that carry no book prefix. Each one is a hand-made asset whose
// page cannot be recovered from the name; the row's url is the only thing that says
// which page it belongs to, and that is what this check exists to distrust, so these
// stay listed and reviewed rather than inferred.
const EXEMPT = new Map([
  ['hello-algo-algorithms-are-everywhere-v4.mp4',
    'hand-made: drops the chapter segment (chapter_introduction) from the name; same shape as the -v2 and -v3 it replaces, renamed only by version'],
  ['utl--leaf.mp4', 'hand-made shorthand for use-the-index-luke sql-anatomy-the-leaf-nodes'],
  ['utl--tree.mp4', 'hand-made shorthand for use-the-index-luke sql-anatomy-the-tree'],
  ['utl--cc.mp4', 'hand-made shorthand for use-the-index-luke sql-where-clause-the-equals-operator-concatenated-keys'],
  ['utl--si2.mp4', 'hand-made shorthand for use-the-index-luke sql-where-clause-the-equals-operator-slow-indexes-part-ii'],
]);

const stripSuffix = (s) => {
  let prev;
  do {
    prev = s;
    s = s
      .replace(/-v\d+$/, '')
      .replace(/-[0-9a-f]{8}$/, '')
      .replace(/-cc$/, '')
      .replace(/-hdr\d+$/, '')
      .replace(/-lufs\d+$/, '');
  } while (s !== prev);
  return s;
};

function targetsFor(page) {
  const parts = page.split('/').filter(Boolean);
  const book = parts[1] ?? '';
  const chapter = parts[2] ?? '';
  const slug = parts[parts.length - 1] ?? '';
  return { book, chapter, slug, targets: slug === 'index' ? [chapter] : [slug] };
}

function nameCarriesPage(page, name) {
  const { book, targets } = targetsFor(page);
  const base = name.replace(/\.(mp4|m4a|webm)$/, '');
  const segments = base.split('--').map(stripSuffix);
  for (const t of targets) {
    if (!t) continue;
    if (segments.includes(t)) return true;
    if (segments[0] === `${book}-${t}`) return true;
    if (base.startsWith(`${book}-`) && stripSuffix(base.slice(book.length + 1)) === t) return true;
  }
  return false;
}

const map = JSON.parse(readFileSync(MAP, 'utf8'));
const rows = map.videos ?? {};
const problems = [];
let checked = 0;
let exempt = 0;

for (const [page, row] of Object.entries(rows)) {
  const name = (row?.src ?? '').split('/').pop() ?? '';
  if (EXEMPT.has(name)) { exempt += 1; continue; }
  checked += 1;
  if (!nameCarriesPage(page, name)) problems.push({ page, name });
}

// An exemption is a claim about a row: this name is wrong for its page but the row
// needs it. When no row names it any more, the exemption is dead, and an exception
// that outlives its reason is a lie the gate tells. Fail, naming it.
for (const name of EXEMPT.keys()) {
  const named = Object.values(rows).some((row) => String(row?.src ?? '').split('/').pop() === name);
  if (!named) problems.push({ page: '(no row)', name, stale: 'no row points at this exempt name any more; remove the exemption' });
}

if (process.argv.includes('--json')) {
  console.log(JSON.stringify({ checked, exempt, problems }, null, 1));
} else {
  console.log(`check:row-objects: ${checked} row(s) checked, ${exempt} exempt, ${problems.length} problem(s)`);
  for (const p of problems) {
    if (p.stale) { console.log(`  STALE EXEMPTION ${p.name}`); console.log(`    ${p.stale}`); continue; }
    console.log(`  WRONG PAGE ${p.page}`);
    console.log(`    object ${p.name}`);
  }
}
process.exit(problems.length ? 1 : 0);
