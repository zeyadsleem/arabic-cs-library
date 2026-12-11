#!/usr/bin/env node
// Draw a random audit sample of quiz questions, ten per book, reproducibly.
//
//   node scripts/sample-quiz-audit.mjs                 the whole sample as TSV
//   node scripts/sample-quiz-audit.mjs --seed other    a different draw
//   node scripts/sample-quiz-audit.mjs --book kinney   one book
//
// The draw: every question in a book is hashed as sha256(book + question id + seed), the
// hashes are sorted, and the first ten are taken. Books with fewer than ten questions give
// their whole set. Nothing depends on file order or on the order questions were written,
// so anyone with the seed can reproduce the sample exactly and check the judgement.
import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';

const args = process.argv.slice(2);
const flag = (name, fallback = null) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : fallback;
};
const SEED = flag('--seed', 'audit-2026-12-11');
const ONLY = flag('--book');
const PER_BOOK = Number(flag('--per-book', '10'));

const QUIZ_DIR = 'static/quiz/quizzes';
const byBook = new Map();
for (const file of fs.readdirSync(QUIZ_DIR).filter((f) => f.endsWith('.json')).sort()) {
  const d = JSON.parse(fs.readFileSync(path.join(QUIZ_DIR, file), 'utf8'));
  const book = d.id.split('/')[0];
  if (!byBook.has(book)) byBook.set(book, []);
  for (const q of d.questions) byBook.get(book).push({ book, file, q });
}

const rows = [];
for (const book of [...byBook.keys()].sort()) {
  if (ONLY && book !== ONLY) continue;
  const all = byBook.get(book).map((item) => ({
    ...item,
    h: crypto.createHash('sha256').update(`${book}|${item.q.id}|${SEED}`).digest('hex'),
  }));
  all.sort((a, b) => (a.h < b.h ? -1 : a.h > b.h ? 1 : 0));
  for (const item of all.slice(0, PER_BOOK)) {
    const at = Number(item.q.answer[0]);
    const foils = item.q.options.filter((_, i) => i !== at);
    rows.push([book, item.q.id, item.q.prompt, item.q.options[at], ...foils].join('\t'));
  }
}

console.log(rows.join('\n'));
