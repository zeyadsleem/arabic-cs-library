/**
 * Put the LPO book's own cross-reference ids back on the elements they name.
 *
 * The EPUB is a TeX4ht rendering, and every exercise and display equation in it
 * carries a stable anchor (`x25-260001r1` for exercise 10.1 of chapter 10, the
 * same id the prose links to). The import dropped those anchors when it turned
 * each `<a id='...'>` into nothing, so 88 ids the pages link to never reached
 * the Arabic markdown.
 *
 * This reads the anchors back out of the EPUB and writes them onto the element
 * the book attaches them to: an exercise anchor belongs on the paragraph that
 * opens with that exercise's number, an equation anchor on the equation table
 * whose label it carries. It never invents an id and never rewrites link or
 * heading text.
 *
 * usage: node scripts/import-lpo-ids.mjs [--dry]
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const id = 'learn-ocaml';
const sourceDir = path.join(root, 'content-src', id);
const unpackDir = path.join(sourceDir, 'OEBPS');
const contentDir = path.join(root, 'content', id);
const dry = process.argv.includes('--dry');

if (!fs.existsSync(unpackDir)) {
  execFileSync('unzip', ['-o', '-q', path.join(sourceDir, 'lpo.epub'), '-d', sourceDir]);
}

const files = fs.readdirSync(contentDir).filter((name) => name.endsWith('.md')).sort();

/** Every anchor the book itself carries, in one list: the chapter files are
 * named inconsistently (mainch10.html, main10.html, main27.html), so the
 * chapter a file holds is read from its content rather than its name.
 * @returns {Array<{id: string, kind: 'exercise'|'equation', label: string}>}
 */
const readAnchors = () => {
  const anchors = [];
  for (const name of fs.readdirSync(unpackDir).filter((file) => file.endsWith('.html'))) {
    const html = fs.readFileSync(path.join(unpackDir, name), 'utf8');
    for (const match of html.matchAll(/<a id='(x\d+-\d+[a-z]?\d*)'><\/a>/g)) {
      const tail = html.slice(match.index, match.index + 400);
      const exercise = tail.match(/ecbx-1095'>(\d+\.\d+)/);
      const equation = html.slice(Math.max(0, match.index - 600), match.index).match(/class='equation'[\s\S]*$/);
      const label = html.slice(match.index, match.index + 900).match(/class='equation-label'>\(([^)]+)\)/);
      if (equation && label) anchors.push({ id: match[1], kind: 'equation', label: label[1] });
      else if (exercise) anchors.push({ id: match[1], kind: 'exercise', label: exercise[1] });
    }
  }
  // An exercise is linked through its own `rN` anchor; the bare-number anchor
  // in front of the exercise block marks the block, and nothing links to it.
  // Keeping it would take the paragraph the exercise anchor needs.
  return anchors.filter((anchor) => /r\d+$/.test(anchor.id));
};

const anchors = readAnchors();
const pages = new Map(files.map((file) => [file, fs.readFileSync(path.join(contentDir, file), 'utf8')]));
const original = new Map(pages);
let placed = 0;
const problems = [];

const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

for (const anchor of anchors) {
  const label = escape(anchor.label);
  const pattern = anchor.kind === 'exercise'
    ? new RegExp(`^\\*\\*${label}\\*\\*`, 'm')
    : new RegExp(`^(\\|\\s*\\|\\s*\\(${label}\\)\\s*\\|\\n\\|[-\\s|]+\\|)$`, 'm');
  const hits = [];
  for (const [file, markdown] of pages) {
    if (markdown.includes(`{#${anchor.id}}`)) { hits.length = 0; hits.push({ file, done: true }); break; }
    const found = [...markdown.matchAll(new RegExp(pattern.source, 'gm'))];
    if (found.length) hits.push({ file, count: found.length });
  }
  if (hits.length === 1 && hits[0].done) continue;
  if (hits.length !== 1 || hits[0].count !== 1) {
    problems.push(`${anchor.id} (${anchor.kind} ${anchor.label}): ${hits.length} page match(es)`);
    continue;
  }
  const { file } = hits[0];
  const markdown = pages.get(file);
  pages.set(file, anchor.kind === 'exercise'
    ? markdown.replace(pattern, `{#${anchor.id}} **${anchor.label}**`)
    : markdown.replace(pattern, `$1\n\n{#${anchor.id}}`));
}

for (const [file, markdown] of pages) {
  if (markdown === original.get(file)) continue;
  placed += 1;
  if (!dry) fs.writeFileSync(path.join(contentDir, file), markdown);
}
console.log(`${dry ? 'would place' : 'placed'} anchors on ${placed} page(s)`);
for (const problem of problems) console.log(`  skip: ${problem}`);
