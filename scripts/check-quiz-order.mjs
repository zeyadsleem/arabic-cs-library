#!/usr/bin/env node
// Where do the answer keys sit? Per book: the split across the four positions, and
// how many pages give every question a different position.
//
//   node scripts/check-quiz-order.mjs               every book, fails on a defect
//   node scripts/check-quiz-order.mjs kinney ostep  one or more books
//
// Two defects, both about predictability rather than about balance:
//
//   1. A position carries 60% or more of a book's keys (books with at least 20
//      questions). A reader who always picks that position scores 60%+ without
//      reading anything.
//
//   2. Pages keep giving every question a different position. On a four-question
//      page the chance of that is 24/256 = 9.4%; on a two-question page, 3/4 = 75%.
//      Well above chance means the generator is arranging positions per page, and
//      then a reader sure of the other answers on the page gets the last one free.
//
// Both are judged on an exact binomial tail rather than a share alone: the check fails
// when the chance of seeing that many is under 0.001. Across 54 books a 0.05 threshold
// would raise about 2.7 false alarms every run, which is how a check gets ignored.
//
// Books under 20 questions cannot show a meaningful skew; they are listed and their
// shares are printed, but defects 1 and 2 are not judged on them.
import fs from 'node:fs';
import path from 'node:path';

const QUIZ_DIR = 'static/quiz/quizzes';
const MIN_QUESTIONS_FOR_SKEW = 20;
const SKEW_SHARE = 0.6;

if (!fs.existsSync(QUIZ_DIR)) {
  console.error(`${QUIZ_DIR} not found; run from the repository root`);
  process.exit(1);
}

const selected = new Set(process.argv.slice(2));
const books = new Map();

for (const file of fs.readdirSync(QUIZ_DIR).filter((f) => f.endsWith('.json')).sort()) {
  const data = JSON.parse(fs.readFileSync(path.join(QUIZ_DIR, file), 'utf8'));
  const book = data.id.split('/')[0];
  if (selected.size && !selected.has(book)) continue;
  if (!books.has(book)) {
    books.set(book, { book, questions: 0, positions: [0, 0, 0, 0], pages: 0, four: 0, fourDistinct: 0, two: 0, twoDistinct: 0 });
  }
  const row = books.get(book);
  const keys = data.questions.map((q) => Number(q.answer[0])).filter((i) => i >= 0 && i < 4);
  row.pages++;
  row.questions += keys.length;
  for (const i of keys) row.positions[i]++;
  if (keys.length === 4) {
    row.four++;
    if (new Set(keys).size === 4) row.fourDistinct++;
  }
  if (keys.length === 2) {
    row.two++;
    if (new Set(keys).size === 2) row.twoDistinct++;
  }
}

if (!books.size) {
  console.error(selected.size ? `no quiz files for: ${[...selected].join(', ')}` : 'no quiz files found');
  process.exit(1);
}

const chance = (n, p) => n * p;
const sd = (n, p) => Math.sqrt(n * p * (1 - p));

// P(X >= k) for X ~ Binomial(n, p).
function tail(n, k, p) {
  let logFact = [0];
  for (let i = 1; i <= n; i++) logFact[i] = logFact[i - 1] + Math.log(i);
  let sum = 0;
  for (let i = Math.max(k, 0); i <= n; i++) {
    const lp = logFact[n] - logFact[i] - logFact[n - i] + i * Math.log(p) + (n - i) * Math.log(1 - p);
    sum += Math.exp(lp);
  }
  return sum;
}
const MAX_CHANCE = 0.001;

const rows = [...books.values()].map((row) => {
  const shares = row.positions.map((c) => c / row.questions);
  const worst = Math.max(...shares);
  const fourExpected = chance(row.four, 24 / 256);
  const fourSd = sd(row.four, 24 / 256);
  const twoExpected = chance(row.two, 0.75);
  const twoSd = sd(row.two, 0.75);
  return { ...row, shares, worst, fourExpected, fourSd, twoExpected, twoSd };
});
rows.sort((a, b) => b.worst - a.worst || b.questions - a.questions);

const pct = (x) => `${(100 * x).toFixed(1)}%`.padStart(6);
console.log('book'.padEnd(30) + 'n'.padStart(5) + '  pos0  pos1  pos2  pos3' + '  4q pages distinct'.padEnd(20) + '  2q pages distinct');
for (const r of rows) {
  const four = r.four ? `${r.fourDistinct}/${r.four} (chance ${r.fourExpected.toFixed(0)})`.padEnd(20) : '-'.padEnd(20);
  const two = r.two ? `${r.twoDistinct}/${r.two} (chance ${r.twoExpected.toFixed(0)})` : '-';
  console.log(r.book.padEnd(30) + String(r.questions).padStart(5) + r.shares.map(pct).join(' ') + '  ' + four + '  ' + two);
}

const total = rows.reduce((acc, r) => {
  for (let i = 0; i < 4; i++) acc.positions[i] += r.positions[i];
  acc.questions += r.questions;
  acc.four += r.four;
  acc.fourDistinct += r.fourDistinct;
  acc.two += r.two;
  acc.twoDistinct += r.twoDistinct;
  return acc;
}, { positions: [0, 0, 0, 0], questions: 0, four: 0, fourDistinct: 0, two: 0, twoDistinct: 0 });
console.log(
  'TOTAL'.padEnd(30) + String(total.questions).padStart(5) +
  total.positions.map((c) => pct(c / total.questions)).join(' ') +
  `  ${total.fourDistinct}/${total.four} (chance ${chance(total.four, 24 / 256).toFixed(0)})`.padEnd(20) +
  `  ${total.twoDistinct}/${total.two} (chance ${chance(total.two, 0.75).toFixed(0)})`,
);

const defects = [];
for (const r of rows) {
  if (r.questions < MIN_QUESTIONS_FOR_SKEW) continue;
  const worst = Math.max(...r.positions);
  if (worst / r.questions >= SKEW_SHARE && tail(r.questions, worst, 0.25) < MAX_CHANCE) {
    defects.push(`${r.book}: ${worst} of ${r.questions} keys sit at position ${r.positions.indexOf(worst)} (${(100 * worst / r.questions).toFixed(1)}%, chance ${(r.questions / 4).toFixed(0)})`);
  }
  if (r.four && tail(r.four, r.fourDistinct, 24 / 256) < MAX_CHANCE) {
    defects.push(`${r.book}: ${r.fourDistinct} of ${r.four} four-question pages give four distinct positions (chance ${r.fourExpected.toFixed(1)})`);
  }
  if (r.two && tail(r.two, r.twoDistinct, 0.75) < MAX_CHANCE) {
    defects.push(`${r.book}: ${r.twoDistinct} of ${r.two} two-question pages give two distinct positions (chance ${r.twoExpected.toFixed(1)})`);
  }
}

const small = rows.filter((r) => r.questions < MIN_QUESTIONS_FOR_SKEW);
if (small.length) {
  console.log(`\nunder ${MIN_QUESTIONS_FOR_SKEW} questions, listed but not judged: ${small.map((r) => `${r.book} (${r.questions})`).join(', ')}`);
}

if (defects.length) {
  console.log('\nDEFECTS');
  for (const d of defects) console.log(`  ${d}`);
  process.exit(1);
}
console.log('\nno position or per-page pattern to exploit');
