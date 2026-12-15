#!/usr/bin/env node
// Check quiz files against the pages they belong to.
//
// Authoring rules (write the distractors first, the key last; a foil of the key's
// weight; no padding, no containment, one defensible answer; positions independent
// rather than cycled): QUIZ.md.
//
//   node scripts/check-quiz.mjs                       every book that has quiz files
//   node scripts/check-quiz.mjs crafting-interpreters one book
//
// Errors (exit 1):
//   - a map entry whose quiz file is missing, or a quiz file with no map entry
//   - a quiz file that does not parse, or that breaks the repo's schema
//     (id, title, version, four distinct options, one answer in 0-3, explanation)
//   - an id that does not match the page path its map entry claims
//   - a «...» span in an explanation that does not appear verbatim in the page
//     text (diacritic- and Markdown-insensitive, so Arabic spelling variants match)
//   - a page path with no generated section file
//
// Warnings, because the older courses differ:
//   - quiz title that is not the page's own rendered title
//   - every question in a file sharing the same answer position, in files of five or
//     more questions: in a shorter file the pattern is ordinary chance (25% at two
//     questions, 6.25% at three, 1.56% at four)
//   - a correct option that is clearly longer than every distractor
//     (see LONGEST_MARGIN below: a strict "any character longer" rule
//     rewards padding distractors with filler, which is the same defect
//     wearing the other hat, so only a real margin is worth flagging)

import fs from 'node:fs';
import path from 'node:path';

const QUIZ_DIR = 'static/quiz/quizzes';
const MAP_PATH = 'src/lib/quiz-map.json';
const SECTIONS = 'src/lib/generated/sections';

const DIAC = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;

const norm = (s) => s.replace(/\s+/g, ' ').trim();

// Diacritic- and variant-insensitive form, so «أ»/«ا» and «ة»/«ه» compare equal.
function skel(s) {
  // A rendered page keeps a link's words and drops its target, and drops the
  // marks of headings, tables and emphasis. Compare on the same footing.
  s = s.replace(/\]\([^)]*\)/g, ']');
  let out = '';
  for (const ch of s.normalize('NFC')) {
    if (DIAC.test(ch)) continue;
    DIAC.lastIndex = 0;
    if ('`*#|[]'.includes(ch)) continue; // Markdown marks the renderer drops
    if ('أإآٱ'.includes(ch)) out += 'ا';
    else if (ch === 'ى') out += 'ي';
    else if (ch === 'ة') out += 'ه';
    else out += ch;
  }
  return norm(out);
}

function pageText(book, chapter, slug) {
  const file = path.join(SECTIONS, `${book}__${chapter}--${slug}.json`);
  const d = JSON.parse(fs.readFileSync(file, 'utf8'));
  let h = d.html;
  h = h.replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/g, '');
  h = h.replace(/<br\s*\/?>/g, '\n');
  h = h.replace(/<\/(p|div|li|h[1-6]|pre|blockquote|tr|figcaption)>/g, '\n');
  h = h.replace(/<[^>]+>/g, '');
  h = h.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&#x27;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
  return { text: norm(h), title: d.title };
}

const books = new Set(process.argv.slice(2));
const map = JSON.parse(fs.readFileSync(MAP_PATH, 'utf8'));
const entries = map.quizzes ?? {};
const selected = books.size ? books : new Set(Object.keys(entries).filter((k) => k.startsWith('/book/')).map((k) => k.split('/')[2]));

const errors = [];
const warnings = [];
const checked = new Map();
// Per-course shape of the answer: how often the correct option is the longest
// of the four, and how far it sits from the mean distractor length.
const shape = new Map();
const expectedFiles = new Set();
// A length tell that cannot be fixed without damaging the question: the key is
// literal notation the reader types or reads, so any distractor long enough to
// hide the length would have to be a token that does not exist. Those live in
// scripts/quiz-length-allowlist.json, one exact question and key text per entry
// with a one-line reason, and an entry excuses only that exact text: change the
// key and the warning comes back. Excused entries are printed, never silent.
const LENGTH_ALLOWLIST_PATH = path.join('scripts', 'quiz-length-allowlist.json');
let lengthAllowlist = [];
if (fs.existsSync(LENGTH_ALLOWLIST_PATH)) {
  try {
    lengthAllowlist = JSON.parse(fs.readFileSync(LENGTH_ALLOWLIST_PATH, 'utf8'));
  } catch (e) {
    console.error(`could not read ${LENGTH_ALLOWLIST_PATH}: ${e.message}`);
    lengthAllowlist = [];
  }
}
const excused = [];

for (const [key, rel] of Object.entries(entries).sort(([a], [b]) => a.localeCompare(b))) {
  const parts = key.replace(/^\/|\/$/g, '').split('/');
  if (parts.length !== 4 || parts[0] !== 'book') {
    errors.push(`${key}: unexpected map key shape`);
    continue;
  }
  const [book, chapter, slug] = [parts[1], parts[2], parts[3]];
  if (!selected.has(book)) continue;

  const file = path.join(QUIZ_DIR, rel.split('/').pop());
  expectedFiles.add(path.basename(file));
  if (!fs.existsSync(file)) {
    errors.push(`${key}: map entry points at missing file ${rel}`);
    continue;
  }

  let quiz;
  try {
    quiz = JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (e) {
    errors.push(`${key}: does not parse (${e.message})`);
    continue;
  }

  let page;
  try {
    page = pageText(book, chapter, slug);
  } catch {
    errors.push(`${key}: no generated section for this page`);
    continue;
  }
  const pageBody = skel(page.text);

  const wantId = `${book}/${chapter}/${slug}`;
  if (quiz.id !== wantId) errors.push(`${key}: id is ${JSON.stringify(quiz.id)}, expected ${JSON.stringify(wantId)}`);
  if (quiz.version !== 1) errors.push(`${key}: version is ${JSON.stringify(quiz.version)}`);
  if (quiz.title !== page.title) warnings.push(`${key}: quiz title ${JSON.stringify(quiz.title)} is not the page title ${JSON.stringify(page.title)}`);

  const questions = quiz.questions ?? [];
  if (!questions.length) errors.push(`${key}: no questions`);
  const positions = [];

  questions.forEach((q, i) => {
    const where = `${key}#${i}`;
    const options = q.options ?? [];
    if (q.type !== 'multiple-choice') errors.push(`${where}: type is ${JSON.stringify(q.type)}`);
    if (!Number.isInteger(q.difficulty) || q.difficulty < 1 || q.difficulty > 5) errors.push(`${where}: difficulty is ${JSON.stringify(q.difficulty)}`);
    if (options.length !== 4) errors.push(`${where}: ${options.length} options`);
    if (new Set(options).size !== options.length) errors.push(`${where}: duplicate options`);
    const answer = q.answer;
    if (!(Array.isArray(answer) && answer.length === 1 && ['0', '1', '2', '3'].includes(answer[0]))) {
      errors.push(`${where}: answer is ${JSON.stringify(answer)}`);
    } else {
      const a = Number(answer[0]);
      positions.push(a);
      if (options.length === 4) {
        const others = options.filter((_, j) => j !== a).map((o) => o.length);
        // A correct option that is merely a character or two longer than its
        // distractors is not a tell. Flagging it invites padding the distractors
        // with filler words, which hides the real problem and reads badly, so
        // warn only when the answer is longer than every distractor by more than
        // LONGEST_MARGIN of its own length: that is a margin a reader can exploit.
        const longest = options[a].length;
        const LONGEST_MARGIN = 0.15;
        // A margin is only a tell when it is visible. Three characters on a
        // three-character option is a 100% margin nobody can use, so the
        // relative rule needs an absolute floor as well.
        const LENGTH_FLOOR = 5;
        const literal = lengthAllowlist.find(
          (e) => e.book === book && e.chapter === chapter && e.slug === slug && e.id === q.id && e.option === options[a],
        );
        if (literal) excused.push(`${where}: ${literal.reason}`);
        if (!literal && longest - Math.max(...others) > longest * LONGEST_MARGIN && longest - Math.max(...others) > LENGTH_FLOOR) {
          warnings.push(`${where}: correct option is ${Math.round(((longest - Math.max(...others)) / longest) * 100)}% longer than every distractor`);
        }
        // The mirror defect: a correct option that is clearly shorter than every
        // distractor is just as exploitable, so measure the other direction too.
        // A course can sit at zero warnings under the one-way rule and still have
        // the answer as the shortest option in a third of its questions.
        const shortestOther = Math.min(...others);
        if (!literal && shortestOther - longest > shortestOther * LONGEST_MARGIN && shortestOther - longest > LENGTH_FLOOR) {
          warnings.push(`${where}: correct option is ${Math.round(((shortestOther - longest) / shortestOther) * 100)}% shorter than every distractor`);
        }
      }
    }
    const explanation = q.explanation ?? '';
    if (explanation.length < 20) warnings.push(`${where}: explanation shorter than 20 characters`);
    for (const m of explanation.matchAll(/«([^»]+)»/g)) {
      const span = skel(m[1]);
      if (span && !pageBody.includes(span)) errors.push(`${where}: quoted span not in page text: ${JSON.stringify(m[1].slice(0, 50))}`);
    }
    const dump = JSON.stringify(q);
    for (const ch of ['“', '”', '’']) {
      if (dump.includes(ch)) errors.push(`${where}: curly quote in content`);
    }
  });

  // A shared position is expected by chance in a short file: with k questions the
  // chance that all k land on the same one of four positions is 4^(1-k), which is 25%
  // at k=2, 6.25% at k=3 and 1.56% at k=4 — about 26 files per run across the 1,656
  // four-question pages. Warn only where the pattern is improbable by chance, k >= 5
  // (0.39%).
  const SHARED_POSITION_MIN_QUESTIONS = 5;
  if (
    positions.length === questions.length &&
    questions.length >= SHARED_POSITION_MIN_QUESTIONS &&
    new Set(positions).size === 1
  ) {
    warnings.push(`${key}: every answer sits at position ${positions[0]}`);
  }
  checked.set(book, (checked.get(book) ?? 0) + questions.length);
  const sh = shape.get(book) ?? { n: 0, longest: 0, sum: 0 };
  for (const q of questions) {
    const opts = q.options;
    const ans = q.answer;
    if (!Array.isArray(opts) || opts.length !== 4) continue;
    if (!Array.isArray(ans) || ans.length !== 1) continue;
    const a = Number(ans[0]);
    if (!(a >= 0 && a < 4)) continue;
    const L = opts[a].length;
    const others = opts.filter((_, j) => j !== a).map((o) => o.length);
    const mean = others.reduce((x, y) => x + y, 0) / others.length;
    sh.n += 1;
    if (others.every((x) => L > x)) sh.longest += 1;
    sh.sum += L - mean;
  }
  shape.set(book, sh);
}

if (fs.existsSync(QUIZ_DIR)) {
  for (const f of fs.readdirSync(QUIZ_DIR).sort()) {
    if (expectedFiles.has(f)) continue;
    const book = [...selected].find((b) => f.startsWith(`${b}-`));
    if (book) errors.push(`${f}: quiz file with no map entry`);
  }
}

for (const book of [...selected].sort()) {
  console.log(`${book}: ${checked.get(book) ?? 0} questions checked`);
  // The length band is a proxy for a simpler tell: is the right answer
  // reliably the longest option? Chance is 25%. Print the measurement rather
  // than warn on it, so a course at chance is not nagged.
  const m = shape.get(book);
  if (m && m.n) {
    const share = Math.round((100 * m.longest) / m.n);
    const gap = (m.sum / m.n).toFixed(1);
    console.log(`${book}: answer is the longest option in ${m.longest} of ${m.n} questions (${share}%, chance is 25%); mean gap to the distractor mean ${gap > 0 ? '+' : ''}${gap} characters`);
  }
}
console.log(`errors: ${errors.length}`);
for (const e of errors) console.log(`  ERROR ${e}`);
console.log(`warnings: ${warnings.length}`);
for (const w of warnings) console.log(`  warn  ${w}`);
if (excused.length) {
  console.log(`excused: ${excused.length}`);
  for (const e of excused) console.log(`  excused  ${e}`);
}

process.exit(errors.length ? 1 : 0);
