#!/usr/bin/env node
// Give every quiz question its own option order, from a seed.
//
//   node scripts/respread-quiz-options.mjs                     every book
//   node scripts/respread-quiz-options.mjs --dry               report, write nothing
//   node scripts/respread-quiz-options.mjs --only kinney,ostep one or more books
//   node scripts/respread-quiz-options.mjs --seed other-seed   a different spread
//
// Why: most books were generated with a fixed relationship between the questions on
// a page and the positions of their keys (a permutation of 0-3 per four-question page,
// two distinct positions per two-question page). Book-level percentages looked ideal,
// but inside a page the positions never repeated, so a reader sure of three answers
// got the fourth for free.
//
// How: each question's options are ordered by sha256(file + question id + seed +
// option text). That is a total order fixed by the seed and the content, so:
//   - every question gets an independent order, decided by its own text, not by its
//     neighbours on the page or by where the file sits in the run;
//   - the order does not depend on the order it finds, so running the script again is
//     a no-op. `--dry` on a clean tree reports 0 changes, which is how you check that
//     the repository is still in the state this process produces.
// The question id alone is not enough as a key: 2,277 questions share ids such as q1
// across pages.
//
// The correct option moves with its text and the answer index follows it. Nothing
// else is touched, and each question is asserted before the file is written: same
// option multiset, same correct option text, one answer index still in range.
//
// Measure the result with `node scripts/check-quiz-order.mjs`.
import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';

const QUIZ_DIR = 'static/quiz/quizzes';
const DEFAULT_SEED = 'respread-2026-12-11';

const args = process.argv.slice(2);
const flag = (name, fallback = null) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : fallback;
};
const seed = flag('--seed', DEFAULT_SEED);
const dry = args.includes('--dry');
const only = flag('--only');
const books = only ? new Set(only.split(',')) : null;

const sortKey = (file, id, text) =>
  crypto.createHash('sha256').update(`${file}\u0000${id}\u0000${seed}\u0000${text}`, 'utf8').digest('hex');

if (!fs.existsSync(QUIZ_DIR)) {
  console.error(`${QUIZ_DIR} not found; run from the repository root`);
  process.exit(1);
}

let files = 0;
let reordered = 0;
let alreadyOrdered = 0;
let skipped = 0;
const perBook = new Map();

for (const file of fs.readdirSync(QUIZ_DIR).filter((f) => f.endsWith('.json')).sort()) {
  const full = path.join(QUIZ_DIR, file);
  const raw = fs.readFileSync(full, 'utf8');
  const newline = raw.endsWith('\n') ? '\n' : '';
  const data = JSON.parse(raw);
  const book = data.id.split('/')[0];
  if (books && !books.has(book)) continue;

  let changed = false;
  for (const q of data.questions) {
    if (!Array.isArray(q.options) || q.options.length < 2) {
      skipped++;
      continue;
    }
    if (!Array.isArray(q.answer) || q.answer.length !== 1) {
      skipped++;
      continue;
    }
    const at = Number(q.answer[0]);
    if (!(at >= 0 && at < q.options.length)) {
      skipped++;
      continue;
    }
    const before = q.options.slice();
    const key = before[at];
    const after = before
      .map((text, i) => ({ text, i, k: sortKey(file, q.id, text) }))
      .sort((a, b) => (a.k < b.k ? -1 : a.k > b.k ? 1 : a.i - b.i))
      .map((o) => o.text);
    const nextAt = after.indexOf(key);

    // Assert the two invariants the whole transformation rests on.
    if (after.length !== before.length) throw new Error(`${file} ${q.id}: option count changed`);
    if (JSON.stringify([...before].sort()) !== JSON.stringify([...after].sort())) {
      throw new Error(`${file} ${q.id}: option text changed`);
    }
    if (after[nextAt] !== key) throw new Error(`${file} ${q.id}: correct option moved wrong`);

    if (JSON.stringify(after) === JSON.stringify(before)) {
      alreadyOrdered++;
    } else {
      q.options = after;
      q.answer = [String(nextAt)];
      changed = true;
    }
    reordered++;
    perBook.set(book, (perBook.get(book) ?? 0) + 1);
  }

  if (changed && !dry) fs.writeFileSync(full, JSON.stringify(data, null, 2) + newline);
  if (changed) files++;
}

console.log(`${dry ? 'would reorder' : 'reordered'} ${files} files; ${reordered} questions examined across ${perBook.size} books`);
console.log(`${alreadyOrdered} questions were already in their seeded order`);
if (skipped) console.log(`${skipped} questions skipped (not four options with one answer index)`);
