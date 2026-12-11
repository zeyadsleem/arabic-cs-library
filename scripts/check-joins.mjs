#!/usr/bin/env node
// Join integrity across the library.
//
// The churn this checks for is not inside a page: it is the seam between a page
// and the things that point at it. A page gets retitled, moved, or rebuilt from a
// different source layer, and the quiz, the quiz map, the glossary row or the
// chapter's section list keeps pointing at the old name. Every one of those
// failures is silent: the site still builds, the page still renders, and the only
// symptom is a quiz that never appears or a glossary link that lands nowhere.
//
// Five joins, each reported with its own count and its offenders:
//
//   quiz-file-orphan      a file in static/quiz/quizzes that no quiz-map entry
//                         names, so nothing can ever load it
//   quiz-map-missing-file a quiz-map entry naming a file that is not on disk
//   quiz-map-bad-page     a quiz-map key whose course/chapter/slug has no
//                         generated section, so the quiz hangs off nothing
//   glossary-bad-page     a glossary row whose firstPage is not a generated
//                         section of its own course
//   section-orphan        a generated section that its course's structure file
//                         does not list, so no chapter links to it
//   section-missing       a section the structure file lists with no generated
//                         file behind it
//   section-empty         a generated section with no text and no headings
//
// And one that is deliberately a warning, because it can only be a heuristic:
//
//   glossary-section-unverified  a glossary row whose firstSection names a
//                         number the page does not show in any heading. The
//                         column holds free text ("lecture 8 · slide 28",
//                         "1.1", "recitation 9"), so this check can say a
//                         reference is not visible on the page; it cannot say
//                         the reference is wrong.
//
// Usage: node scripts/check-joins.mjs [--json] [--course NAME] [--limit N]
// Exit 1 when any non-warning class has an offender.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const flags = { json: false, course: null, limit: 12 };
for (let i = 0; i < args.length; i += 1) {
  const arg = args[i];
  if (arg === '--json') flags.json = true;
  else if (arg === '--course') flags.course = args[(i += 1)];
  else if (arg === '--limit') flags.limit = Number(args[(i += 1)]);
  else { console.error('unknown option ' + arg); process.exit(2); }
}

const readJson = (file) => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
const exists = (file) => fs.existsSync(path.join(root, file));

const sectionDir = 'src/lib/generated/sections';
const sectionFiles = fs.readdirSync(path.join(root, sectionDir)).filter((f) => f.endsWith('.json'));

// course -> Set of "<chapter>--<slug>"
const sectionsByCourse = new Map();
// course -> chapter -> Set of slug
const structureByCourse = new Map();
for (const file of sectionFiles) {
  const match = file.match(/^(.+?)__(.+)\.json$/);
  if (!match) continue;
  const [, course, key] = match;
  if (!sectionsByCourse.has(course)) sectionsByCourse.set(course, new Set());
  sectionsByCourse.get(course).add(key);
}

const structureFiles = fs.readdirSync(path.join(root, 'content')).filter((f) => f.endsWith('-structure.json'));
for (const file of structureFiles) {
  const course = file.replace(/-structure\.json$/, '');
  const data = readJson('content/' + file);
  const chapters = new Map();
  for (const chapter of data.chapters || []) {
    chapters.set(chapter.key, new Set((chapter.sections || []).map((s) => s.slug)));
  }
  structureByCourse.set(course, chapters);
}

// A tour has no content/<course>-structure.json: its chapter list is the lessons
// file the tour builder reads, with the first page of each module named "index".
if (exists('src/lib/tour/lessons.json')) {
  const lessons = readJson('src/lib/tour/lessons.json');
  const chapters = new Map();
  for (const module of lessons) {
    const slugs = new Set((module.pages || []).map((_, index) => (index === 0 ? 'index' : 'p' + (index + 1))));
    chapters.set(module.id, slugs);
  }
  structureByCourse.set('go-tour', chapters);
  structureFiles.push('go-tour (src/lib/tour/lessons.json)');
}

const results = [];
const add = (course, kind, detail) => results.push({ course, kind, detail });

// --- quiz files and the quiz map ------------------------------------------------
const quizMap = readJson('src/lib/quiz-map.json');
const quizzes = quizMap.quizzes || {};
const courses = structureFiles.map((f) => f.replace(/-structure\.json$/, '')).sort((a, b) => b.length - a.length);
const courseOfFile = (file) => courses.find((c) => file.startsWith(c + '-')) || '(unknown)';
const referenced = new Set(Object.values(quizzes).map((v) => path.basename(String(v))));
const quizFiles = fs.readdirSync(path.join(root, 'static/quiz/quizzes')).filter((f) => f.endsWith('.json'));
for (const file of quizFiles) {
  if (!referenced.has(file)) add(courseOfFile(file), 'quiz-file-orphan', file);
}
for (const [pagePath, file] of Object.entries(quizzes)) {
  const course = pagePath.match(/^\/book\/([^/]+)\//)?.[1] || '(unparsed)';
  if (!exists('static/quiz/quizzes/' + path.basename(String(file)))) add(course, 'quiz-map-missing-file', pagePath + ' -> ' + file);
  const rest = pagePath.match(/^\/book\/[^/]+\/([^/]+)\/([^/]+)\/?$/);
  if (!rest) { add(course, 'quiz-map-bad-page', pagePath + ' (shape)'); continue; }
  const key = rest[1] + '--' + rest[2];
  if (!sectionsByCourse.get(course)?.has(key)) add(course, 'quiz-map-bad-page', pagePath);
}

// --- glossary rows --------------------------------------------------------------
const glossaryFiles = fs.readdirSync(path.join(root, 'content'), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name + '/glossary.json')
  .filter((file) => exists('content/' + file));
for (const file of glossaryFiles) {
  const course = file.split('/')[0];
  const data = readJson('content/' + file);
  const known = sectionsByCourse.get(course);
  for (const term of data.terms || []) {
    const raw = String(term.firstPage || '');
    const resolves = raw.includes('--') ? known?.has(raw) : known?.has(raw + '--index');
    if (!resolves) { add(course, 'glossary-bad-page', term.en + ' -> ' + raw); continue; }
    // Only a slide reference can be checked against a page: the column's other
    // shapes ("2.4.2", "13", "recitation 9") name a place in the source book, not
    // an anchor this site emits, so checking them would invent failures.
    const number = String(term.firstSection || '').match(/slide\s*(\d+)/i)?.[1];
    if (!number) continue;
    const key = raw.includes('--') ? raw : raw + '--index';
    const section = readJson(sectionDir + '/' + course + '__' + key + '.json');
    const headings = (section.headings || []).map((h) => String(h.text || '')).join(' ');
    if (!new RegExp('slide\\s*' + number + '\\b', 'i').test(headings)) {
      add(course, 'glossary-section-unverified', term.en + ' -> ' + raw + ' @ ' + term.firstSection);
    }
  }
}

// --- sections against their structure file --------------------------------------
for (const [course, keys] of sectionsByCourse) {
  const chapters = structureByCourse.get(course);
  if (!chapters) { add(course, 'section-orphan', '(no structure file) ' + keys.size + ' sections'); continue; }
  for (const key of keys) {
    const [chapter, slug] = key.split('--');
    if (!chapters.get(chapter)?.has(slug)) add(course, 'section-orphan', key);
  }
  for (const [chapter, slugs] of chapters) {
    for (const slug of slugs) {
      if (!keys.has(chapter + '--' + slug)) add(course, 'section-missing', chapter + '--' + slug);
    }
  }
}

// --- empty sections -------------------------------------------------------------
for (const file of sectionFiles) {
  const match = file.match(/^(.+?)__(.+)\.json$/);
  if (!match) continue;
  const section = readJson(sectionDir + '/' + file);
  const html = String(section.html || '');
  const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const headings = (section.headings || []).length;
  const visuals = /<img\b|<svg\b|<video\b|<iframe\b/i.test(html);
  if (!text && !headings && !visuals) add(match[1], 'section-empty', match[2]);
}

// --- report ---------------------------------------------------------------------
const WARNINGS = new Set(['glossary-section-unverified']);
const kinds = [...new Set(results.map((r) => r.kind))].sort();
const scoped = flags.course ? results.filter((r) => r.course === flags.course) : results;
const byCourse = new Map();
for (const row of scoped) {
  if (!byCourse.has(row.course)) byCourse.set(row.course, new Map());
  const counts = byCourse.get(row.course);
  counts.set(row.kind, (counts.get(row.kind) || 0) + 1);
}
const ranked = [...byCourse.entries()].sort((a, b) => {
  const total = (m) => [...m.values()].reduce((x, y) => x + y, 0);
  return total(b[1]) - total(a[1]);
});

const summary = {};
for (const kind of kinds) summary[kind] = scoped.filter((r) => r.kind === kind).length;

if (flags.json) {
  console.log(JSON.stringify({
    courses: ranked.length,
    sections: sectionFiles.length,
    quizzes: quizFiles.length,
    summary,
    coursesRanked: ranked.map(([course, counts]) => ({ course, counts: Object.fromEntries(counts) })),
    offenders: scoped,
  }, null, 2));
} else {
  console.log('checked ' + sectionFiles.length + ' sections, ' + quizFiles.length + ' quiz files, ' + glossaryFiles.length + ' glossaries, ' + structureFiles.length + ' structure files');
  console.log('--- counts');
  for (const kind of kinds) console.log('  ' + kind.padEnd(28) + String(summary[kind]).padStart(5) + (WARNINGS.has(kind) ? '   (warning: heuristic)' : ''));
  console.log('--- worst course first');
  for (const [course, counts] of ranked.slice(0, flags.limit)) {
    const total = [...counts.values()].reduce((x, y) => x + y, 0);
    console.log('  ' + course.padEnd(30) + String(total).padStart(5) + '  ' + JSON.stringify(Object.fromEntries(counts)));
  }
  console.log('--- offenders (first ' + flags.limit + ' per class)');
  for (const kind of kinds) {
    const rows = scoped.filter((r) => r.kind === kind).slice(0, flags.limit);
    if (!rows.length) continue;
    console.log('  ' + kind + ':');
    for (const row of rows) console.log('    ' + row.course + ' :: ' + row.detail);
  }
}

const failures = scoped.filter((r) => !WARNINGS.has(r.kind)).length;
if (failures) console.error(failures + ' join failure(s)');
process.exit(failures ? 1 : 0);
