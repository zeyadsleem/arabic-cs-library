/**
 * Report in-page anchors that address nothing, per course.
 *
 * A page's prose links to its own tables and figures (`#Tab2.1`, `#Operands32`,
 * `#fig:api`). Every such link has to land on an element that exists, or the
 * reader clicks and nothing happens. This reads the generated sections, which
 * are what the site actually serves, so it measures the build's output rather
 * than the markdown it came from.
 *
 * Usage:
 *   node scripts/check-anchors.mjs            every course, exit 1 on any dead anchor
 *   node scripts/check-anchors.mjs dive-into-systems
 *   node scripts/check-anchors.mjs --json
 *   node scripts/check-anchors.mjs --summary  counts per course only
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const sectionsDir = path.join(root, 'src', 'lib', 'generated', 'sections');

const args = process.argv.slice(2);
const json = args.includes('--json');
const summary = args.includes('--summary');
const courses = args.filter((arg) => !arg.startsWith('--'));

/** @param {string} html @returns {Set<string>} */
const readIds = (html) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id));

/**
 * Fragments that name a control a component handles rather than an element on
 * the page. The link carries `data-tour-action`, and the tour player intercepts
 * the click and runs the action, so the fragment is never followed and there is
 * no id for it to reach. An entry is only honoured while the link still carries
 * `data-tour-action`; a plain `#tour-run` link with nothing wired to it is
 * reported like any other dead anchor.
 *
 * go-tour `#tour-run` and `#tour-format`: the Run and Format buttons of the tour
 * player in `src/lib/tour/GoLab.svelte`, which the welcome page's prose names
 * ("click the Run button now", "when you click on Format").
 */
const handledFragments = new Map([
  ['go-tour#tour-run', 'the tour player (src/lib/tour/GoLab.svelte) runs the code through data-tour-action="run"'],
  ['go-tour#tour-format', 'the tour player (src/lib/tour/GoLab.svelte) formats the code through data-tour-action="format"'],
]);

/**
 * Anchors the source links to that this library has no target for at all.
 *
 * Not the same as `handledFragments`: nothing handles these, and no element
 * anywhere in the book carries the id. They are listed rather than gated so a
 * real defect cannot hide behind a permanently red check, and they print on
 * every run so they cannot be forgotten either. Fix the link, then delete the
 * entry: the entry is what keeps the check honest, not what keeps it quiet.
 *
 * introtcs `#advancedpart`: the lecture's prose says the chapters of the
 * advanced part are independent and linked to the AsciiDoc anchor of that part
 * heading. The library publishes the lectures but has no part page and no
 * element with that id, so the link now points at the book's contents page
 * (`/book/introtcs`) and the fragment is gone from the prose. The entry stays as
 * the record of the finding and as the guard if the bare fragment comes back
 * through an import.
 */
const unmappedFragments = new Map([
  ['introtcs#advancedpart', 'no part page or element carries this id; the link now points at the book contents page instead'],
]);

/** @param {string} html @returns {string} */
const visibleText = (html) =>
  html
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();

const report = new Map();
const unmapped = [];
if (fs.existsSync(sectionsDir)) {
  for (const file of fs.readdirSync(sectionsDir).filter((name) => name.endsWith('.json')).sort()) {
    const page = JSON.parse(fs.readFileSync(path.join(sectionsDir, file), 'utf8'));
    if (courses.length && !courses.includes(page.book)) continue;
    const ids = readIds(page.html);
    const dead = [];
    for (const match of page.html.matchAll(/<a\b[^>]*\shref="#([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)) {
      const fragment = match[1];
      if (!fragment || ids.has(fragment) || ids.has(decodeURIComponent(fragment))) continue;
      if (handledFragments.has(`${page.book}#${fragment}`) && /\sdata-tour-action=/.test(match[0])) continue;
      if (unmappedFragments.has(`${page.book}#${fragment}`)) {
        unmapped.push({
          page: `${page.chapter}--${page.slug}`,
          fragment,
          reason: unmappedFragments.get(`${page.book}#${fragment}`),
        });
        continue;
      }
      dead.push({ fragment, text: visibleText(match[2]).slice(0, 80) });
    }
    if (!dead.length) continue;
    const entry = report.get(page.book) ?? { book: page.book, deadLinks: 0, deadIds: new Set(), pages: [] };
    entry.deadLinks += dead.length;
    for (const link of dead) entry.deadIds.add(link.fragment);
    entry.pages.push({ page: `${page.chapter}--${page.slug}`, file, links: dead });
    report.set(page.book, entry);
  }
}

const rows = [...report.values()]
  .map((entry) => ({
    book: entry.book,
    deadLinks: entry.deadLinks,
    deadIds: entry.deadIds.size,
    pages: entry.pages,
  }))
  .sort((a, b) => b.deadLinks - a.deadLinks || a.book.localeCompare(b.book));

const unmappedNote = () => {
  if (!unmapped.length) return;
  console.log(
    `\n${unmapped.length} known unmapped anchor(s) — no target in this library, reported but not gating:`
  );
  for (const entry of unmapped) console.log(`  ${entry.page}  #${entry.fragment}  ${entry.reason}`);
};

if (json) {
  console.log(JSON.stringify({ courses: rows, unmapped }, null, 2));
} else {
  for (const row of rows) {
    console.log(`${row.book}: ${row.deadLinks} dead link(s) to ${row.deadIds} missing id(s) on ${row.pages.length} page(s)`);
    if (summary) continue;
    for (const page of row.pages) {
      for (const link of page.links) {
        console.log(`  ${page.page}  #${link.fragment}  "${link.text}"`);
      }
    }
  }
  const totalLinks = rows.reduce((sum, row) => sum + row.deadLinks, 0);
  const totalIds = rows.reduce((sum, row) => sum + row.deadIds, 0);
  const tail = rows.length ? '.' : unmapped.length ? ' — no dead in-page anchor beyond the known unmapped ones below.' : ' — every in-page anchor resolves.';
  console.log(
    `\n${totalLinks} dead in-page link(s) to ${totalIds} missing id(s) across ${rows.length} course(s)` + tail
  );
  unmappedNote();
}

process.exit(rows.length ? 1 : 0);
