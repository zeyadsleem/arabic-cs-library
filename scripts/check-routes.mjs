#!/usr/bin/env node
/** Route smoke test: does every route a reader can reach actually render a page?
 *
 *   node scripts/check-routes.mjs             every course, every route
 *   node scripts/check-routes.mjs go-production   one course
 *   node scripts/check-routes.mjs --summary   one line, for pnpm verify
 *
 * The other checkers read the source tree or the generated section files. None
 * of them looks at what the site publishes, which is how a page that was written
 * and translated sat with no route at all until someone happened to notice.
 *
 * What this asserts, against the manifest the site builds its routes from:
 *   - every route in the manifest has a section file, a title, and visible text
 *     in its body (an empty shell is the defect class this exists for);
 *   - every section file on disk is a route in the manifest, so nothing is
 *     published that no reader can reach;
 *   - every course in the library has at least one route, so no landing page is
 *     dead;
 *   - every section a course's structure file names resolves to a route.
 *
 * Exit code 1 when any of those fails. Reads JSON only, so it costs about a
 * second over the whole library.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const generated = path.join(root, 'src/lib/generated');
const sectionsDir = path.join(generated, 'sections');
const manifestPath = path.join(generated, 'manifest.json');
const args = process.argv.slice(2);
const summaryOnly = args.includes('--summary');
const only = args.filter((arg) => !arg.startsWith('-'));

if (!fs.existsSync(manifestPath)) {
  console.error('check-routes: no manifest at src/lib/generated/manifest.json; run pnpm content first');
  process.exit(2);
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const routes = manifest.sections ?? [];
const books = manifest.books ?? [];
const courseFilter = new Set(only);

const visible = (html) =>
  html
    .replace(/<(script|style|pre|code)[^>]*>[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

// A page with a title and a heading but no prose is an empty shell: the reader
// lands on it and finds nothing to read.
const MIN_TEXT = 25;

const problems = [];
const perCourse = new Map();
const sectionFile = (route) => path.join(sectionsDir, `${route.book}__${route.chapter}--${route.slug}.json`);
const known = new Set();

for (const route of routes) {
  if (courseFilter.size && !courseFilter.has(route.book)) continue;
  const stats = perCourse.get(route.book) ?? { routes: 0, empty: 0, missing: 0 };
  stats.routes += 1;
  const file = sectionFile(route);
  known.add(file);
  if (!fs.existsSync(file)) {
    stats.missing += 1;
    problems.push(`${route.book}/${route.chapter}/${route.slug}: route in the manifest has no section file`);
    perCourse.set(route.book, stats);
    continue;
  }
  const section = JSON.parse(fs.readFileSync(file, 'utf8'));
  const text = visible(section.html ?? '');
  if (!section.title || !String(section.title).trim()) {
    stats.empty += 1;
    problems.push(`${route.book}/${route.chapter}/${route.slug}: route renders no title`);
  } else if (text.length < MIN_TEXT) {
    stats.empty += 1;
    problems.push(`${route.book}/${route.chapter}/${route.slug}: route renders ${text.length} characters of text, under the ${MIN_TEXT} an empty shell has`);
  }
  perCourse.set(route.book, stats);
}

// Nothing published that no reader can reach.
for (const name of fs.readdirSync(sectionsDir).sort()) {
  if (!name.endsWith('.json')) continue;
  const file = path.join(sectionsDir, name);
  if (known.has(file)) continue;
  const book = name.split('__')[0];
  if (courseFilter.size && !courseFilter.has(book)) continue;
  problems.push(`${book}: ${name} is a section file with no route in the manifest`);
}

// No dead landing page: a course in the library with nothing to open.
for (const book of books) {
  if (courseFilter.size && !courseFilter.has(book.id)) continue;
  // A book the library lists as a link to its own site publishes no local
  // routes, and is not a dead page.
  if (!Array.isArray(book.chapters) || !book.chapters.length) continue;
  const stats = perCourse.get(book.id);
  if (!stats || !stats.routes) problems.push(`${book.id}: the course has no route at all`);
}

// No nav entry pointing at a route that does not exist.
for (const name of fs.readdirSync(path.join(root, 'content')).sort()) {
  if (!name.endsWith('-structure.json')) continue;
  const book = name.replace('-structure.json', '');
  if (courseFilter.size && !courseFilter.has(book)) continue;
  const structure = JSON.parse(fs.readFileSync(path.join(root, 'content', name), 'utf8'));
  for (const chapter of structure.chapters ?? []) {
    for (const section of chapter.sections ?? []) {
      const file = path.join(sectionsDir, `${book}__${chapter.key}--${section.slug}.json`);
      if (!fs.existsSync(file)) {
        problems.push(`${book}: the structure file lists ${chapter.key}/${section.slug}, which has no route`);
      }
    }
  }
}

const courses = [...perCourse.entries()].sort((a, b) => a[0].localeCompare(b[0]));
const totalRoutes = courses.reduce((sum, [, stats]) => sum + stats.routes, 0);
const empty = courses.reduce((sum, [, stats]) => sum + stats.empty, 0);
const missing = courses.reduce((sum, [, stats]) => sum + stats.missing, 0);

if (summaryOnly) {
  console.log(
    `routes: ${totalRoutes} route(s) in ${courses.length} course(s), ${empty} empty, ${missing} missing, ${problems.length} problem(s)`,
  );
} else {
  for (const [book, stats] of courses) {
    const flag = stats.empty || stats.missing ? 'PROBLEM' : 'ok     ';
    console.log(`${flag} ${book.padEnd(30)} ${String(stats.routes).padStart(4)} routes  ${stats.empty} empty  ${stats.missing} missing`);
  }
  console.log(`\nroutes: ${totalRoutes} route(s) in ${courses.length} course(s), ${problems.length} problem(s)`);
  for (const problem of problems.slice(0, 40)) console.log(`  ${problem}`);
  if (problems.length > 40) console.log(`  ... ${problems.length - 40} more`);
}

process.exit(problems.length ? 1 : 0);
