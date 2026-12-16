#!/usr/bin/env node
// The wiring between quiz files, the pages that embed them, and the ids they carry.
//
// Every quiz in static/quiz/quizzes/ has an `id` of the form <book>/<chapter>/<slug>,
// and the page it belongs to is /book/<id>/. Every page that shows a quiz embeds it
// as <div data-quiz="...">. Nothing checked either half, so a quiz whose page was
// renamed, or a page embedding a file that had been deleted, shipped quietly: the
// client fetches, the request 404s, and the reader sees no quiz where one was meant
// to be.
//
// Two checks, both against the built site:
//   - every quiz id names a page the build produces;
//   - every embedded quiz file exists in the build.
//
//   node scripts/check-quiz-wiring.mjs [--site build] [--json]
//
// Exit 1 on any mismatch. Needs a built site, so it runs after vite build.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const json = args.includes('--json');
const siteArg = args.indexOf('--site');
const site = path.resolve(root, siteArg >= 0 ? args[siteArg + 1] : 'build');

const quizDir = path.join(root, 'static', 'quiz', 'quizzes');
const bookDir = path.join(site, 'book');

if (!fs.existsSync(bookDir)) {
  console.error(`check-quiz-wiring: no built site at ${site} (run the build first)`);
  process.exit(1);
}

const quizFiles = fs.existsSync(quizDir) ? fs.readdirSync(quizDir).filter((f) => f.endsWith('.json')).sort() : [];
const problems = [];

// 1. every quiz id names a page the build produces
const idToFile = new Map();
for (const file of quizFiles) {
  let quiz;
  try {
    quiz = JSON.parse(fs.readFileSync(path.join(quizDir, file), 'utf8'));
  } catch (err) {
    problems.push(`${file}: not readable as JSON (${err.message})`);
    continue;
  }
  const id = String(quiz.id || '').trim();
  if (!id) { problems.push(`${file}: no id, so it names no page`); continue; }
  idToFile.set(id, file);
  const page = path.join(bookDir, id, 'index.html');
  if (!fs.existsSync(page)) {
    problems.push(`${file}: id "${id}" names /book/${id}/, which the build does not produce`);
  }
}

// 2. every embedded quiz file exists in the build
let pages = 0;
let embeds = 0;
const embedded = new Set();
const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) { walk(p); continue; }
    if (entry.name !== 'index.html') continue;
    pages += 1;
    const html = fs.readFileSync(p, 'utf8');
    const re = /data-quiz="([^"]+)"/g;
    let m;
    while ((m = re.exec(html))) {
      embeds += 1;
      const ref = m[1];
      const target = path.resolve(path.dirname(p), ref.split('?')[0]);
      embedded.add(path.basename(target));
      if (!fs.existsSync(target)) {
        problems.push(`${path.relative(site, p)}: embeds ${ref}, which is not in the build`);
      }
    }
  }
};
walk(bookDir);

// 3. a quiz file no page embeds is dead weight, and usually a renamed page
const unembedded = quizFiles.filter((f) => !embedded.has(f));

const report = {
  site: path.relative(root, site) || '.',
  quizFiles: quizFiles.length,
  pages,
  embeds,
  unembedded,
  problems,
};
if (json) {
  console.log(JSON.stringify(report, null, 1));
} else {
  console.log(`quiz files: ${quizFiles.length}, pages: ${pages}, embeds: ${embeds}`);
  if (unembedded.length) {
    console.log(`quiz files no page embeds (${unembedded.length}):`);
    for (const f of unembedded.slice(0, 10)) console.log(`  ${f}`);
  }
  for (const p of problems.slice(0, 20)) console.log(`  ${p}`);
  console.log(`${problems.length} problem(s)`);
}
process.exit(problems.length ? 1 : 0);
