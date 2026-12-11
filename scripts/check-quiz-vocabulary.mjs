#!/usr/bin/env node
// Find quiz options that are not claims about the page at all.
//
//   node scripts/check-quiz-vocabulary.mjs                every book, summary
//   node scripts/check-quiz-vocabulary.mjs --list kinney  the flagged questions
//   node scripts/check-quiz-vocabulary.mjs --root /tmp/x run against another tree
//   node scripts/check-quiz-vocabulary.mjs --questions last+summary   narrower question set
//
// The defect: a wrong option can be plausible in weight and length and still be
// foreign to the page it sits on ("a blue shoe" as a rival to what a puzzle is about).
// A reader who knows the chapter's subject answers without reading the page, so the
// question tests nothing. Length and position checks cannot see this.
//
// The test: take the page the question belongs to, collect the words it uses, and ask
// whether each wrong option uses any of them. An option that shares no word with the
// page and none with the key is not a claim about the page. A question is reported when
// two or more of its three wrong options are like that.
//
// MEASURED, AND NOT A GATE. Run on 2026-12-11 against the whole library it flags 702 of
// 8,947 questions (7.8%) with --scope page and 82 (0.9%) with --scope course (698 and 81 after
// the nine audit fixes, which replaced four foils that had counted as foreign). Hand-reading
// 20 of the page-scope flags found one genuine foreign foil and nineteen legitimate ones
// (precision about 5%); the course-scope flags were almost all legitimate. Calibrated on
// discrete-math, where 90 of 176 questions had been rewritten for exactly this defect,
// page scope found 21 of the 90 (recall 23%) and also flagged 14 questions that were fine;
// course scope found 1 of 90. A variant that flags foils using another chapter's words
// (not exposed as a flag here) found 3 of 90.
//
// MEASURED AGAIN, ON THE POSITION. The 530-question audit draw of 2026-12-11 found that 8 of
// its 9 failures were the last question on their page: 4.0% of last questions failed (8 of
// 199) against 0.3% of the rest (1 of 331). Narrowing the screen to that position does not
// make it usable, measured on the same draw before those nine were fixed. Page scope with
// --questions last flagged 17 of the drawn questions and 1 was real (precision 5.9%, recall
// 1 of 9), a lift of about 1.5x over the 4.0% base rate for that position. --min 1 at that
// scope: 40 flags, 3 real (7.5%, recall 3 of 9). Course scope with --questions last: 33 flags
// in the whole library, 1 of 6 real (16.7%) but recall 1 of 9, and 6 flags is too few to
// trust. So the position says where to read by hand; the vocabulary screen still does not
// find the defect, at any scope.
//
// So: vocabulary overlap does not separate this defect from an ordinary paraphrased foil.
// Arabic morphology and translation mean a legitimate foil rarely reuses the page's words,
// while a genuinely foreign one is often a short phrase that also shares nothing. Use this
// to find candidates to read, never to fail a build, and do not read the per-book shares as
// defect rates.
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const flag = (name, fallback = null) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : fallback;
};
const ROOT = flag('--root', '.');
const LIST = flag('--list');
const MIN_FOREIGN_FOILS = Number(flag('--min', '2'));
const SCOPE = flag('--scope', 'course'); // course: words anywhere in the book; page: only this page
// Which questions to examine. all: every question. last: only the last question on each
// page, in reading order. That scope exists because the defect is not spread evenly: of
// the nine failures a 530-question audit draw found on 2026-12-11, seven were the last
// question on their page. Question ids cannot be used to find the last one, since 2,254 of
// 2,780 pages use descriptive ids instead of qN.
const QUESTIONS = flag('--questions', 'all');

const DIACRITICS = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;
const PREFIXES = ['وال', 'بال', 'كال', 'فال', 'لل', 'ال', 'و', 'ف', 'ب', 'ل', 'ك'];
const SUFFIXES = ['ات', 'ون', 'ين', 'ها', 'هم', 'هن', 'كم', 'نا', 'ة'];

function normalize(word) {
  let w = word.replace(DIACRITICS, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي');
  for (const p of PREFIXES) {
    if (w.length > p.length + 2 && w.startsWith(p)) {
      w = w.slice(p.length);
      break;
    }
  }
  for (const s of SUFFIXES) {
    if (w.length > s.length + 2 && w.endsWith(s)) {
      w = w.slice(0, -s.length);
      break;
    }
  }
  return w;
}

function vocabulary(text) {
  const out = new Set();
  for (const raw of text.split(/[^\p{L}\p{N}]+/u)) {
    if (raw.length < 3) continue;
    out.add(normalize(raw.toLowerCase()));
  }
  return out;
}

function contentWords(text) {
  const out = [];
  for (const raw of text.split(/[^\p{L}\p{N}]+/u)) {
    if (raw.length < 3) continue;
    const w = normalize(raw.toLowerCase());
    if (w.length >= 3) out.push(w);
  }
  return out;
}

const QUIZ_DIR = path.join(ROOT, 'static/quiz/quizzes');
const SECTIONS = path.join(ROOT, 'src/lib/generated/sections');

// The rendered page text, extracted the same way check-quiz.mjs does, so both checks
// read the page a reader sees.
function sectionText(book, chapter, slug) {
  const file = path.join(SECTIONS, `${book}__${chapter}--${slug}.json`);
  const d = JSON.parse(fs.readFileSync(file, 'utf8'));
  let h = d.html;
  h = h.replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/g, '');
  h = h.replace(/<br\s*\/?>/g, '\n');
  h = h.replace(/<\/(p|div|li|h[1-6]|pre|blockquote|tr|figcaption)>/g, '\n');
  h = h.replace(/<[^>]+>/g, '');
  h = h.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&#x27;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
  return h;
}
if (!fs.existsSync(QUIZ_DIR)) {
  console.error(`${QUIZ_DIR} not found; run from the repository root or pass --root`);
  process.exit(1);
}

const courseVocab = new Map();
const books = new Map();
let missingPages = 0;
const flagged = [];

for (const file of fs.readdirSync(QUIZ_DIR).filter((f) => f.endsWith('.json')).sort()) {
  const data = JSON.parse(fs.readFileSync(path.join(QUIZ_DIR, file), 'utf8'));
  const [course, chapter, page] = data.id.split('/');
  if (!books.has(course)) books.set(course, { course, questions: 0, flagged: 0 });
  const book = books.get(course);

  let pageText = '';
  try {
    pageText = sectionText(course, chapter, page);
  } catch {
    missingPages++;
  }
  const pageVocab = pageText ? vocabulary(pageText) : null;
  if (!courseVocab.has(course)) courseVocab.set(course, new Set());
  if (pageVocab) for (const w of pageVocab) courseVocab.get(course).add(w);
  const known = SCOPE === 'page' ? pageVocab : courseVocab.get(course);

  const lastIndex = data.questions.length - 1;

  for (const [qi, q] of data.questions.entries()) {
    if (QUESTIONS === 'last' && qi !== lastIndex) continue;
    if (QUESTIONS !== 'all' && QUESTIONS !== 'last') throw new Error(`unknown --questions ${QUESTIONS}`);
    book.questions++;
    const at = Number(q.answer[0]);
    const key = q.options[at];
    const keyVocab = vocabulary(key);
    let foreign = 0;
    const foreignFoils = [];
    for (const [i, opt] of q.options.entries()) {
      if (i === at) continue;
      const words = contentWords(opt);
      if (!words.length) continue;
      const inScope = words.some((w) => keyVocab.has(w) || (known && known.has(w)));
      if (!inScope) {
        foreign++;
        foreignFoils.push(opt);
      }
    }
    if (foreign >= MIN_FOREIGN_FOILS) {
      book.flagged++;
      flagged.push({ course, id: data.id, qid: q.id, prompt: q.prompt, key, foils: foreignFoils, noPage: !pageVocab });
    }
  }
}

const rows = [...books.values()].sort((a, b) => b.flagged / b.questions - a.flagged / a.questions);
const total = rows.reduce((acc, r) => ({ questions: acc.questions + r.questions, flagged: acc.flagged + r.flagged }), { questions: 0, flagged: 0 });

if (args.includes('--json')) {
  console.log(JSON.stringify(flagged));
} else if (LIST) {
  for (const f of flagged.filter((x) => x.course === LIST)) {
    console.log(`${f.id} ${f.qid}: ${f.prompt}`);
    console.log(`   key: ${f.key}`);
    for (const foil of f.foils) console.log(`   foreign: ${foil}`);
  }
} else {
  console.log('book'.padEnd(30) + 'questions'.padStart(10) + 'flagged'.padStart(9) + 'share'.padStart(8));
  for (const r of rows) {
    console.log(r.course.padEnd(30) + String(r.questions).padStart(10) + String(r.flagged).padStart(9) + `${(100 * r.flagged / r.questions).toFixed(1)}%`.padStart(8));
  }
  console.log('TOTAL'.padEnd(30) + String(total.questions).padStart(10) + String(total.flagged).padStart(9) + `${(100 * total.flagged / total.questions).toFixed(1)}%`.padStart(8));
  if (missingPages) console.log(`(${missingPages} quiz files had no page file and were compared against the key only)`);
}
