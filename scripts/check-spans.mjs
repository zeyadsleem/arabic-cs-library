#!/usr/bin/env node
// Damage that the existing checks cannot see.
//
// The Latin-token check treats a URL, an inline code span and a bold gloss as
// places where Latin is deliberate, so it looks away from them entirely. That is
// right for counting pasted English words, and it is exactly why a translated
// URL survives every gate: https://docs.kernel.org/scheduler/sched-eevdf.html
// came out of a pass as https://docs.نواة.org/مجدول/sched-eevdf.html, a host that
// does not exist, with the pass reporting its span check clean.
//
// Three checks, each one a shape the other gates do not cover:
//
//   url    a non-ASCII character in the host of an http(s) URL, or one wedged
//          inside the path between two ASCII URL characters.
//   span   Arabic inside an inline code span. A code span is an identifier or a
//          command; Arabic in it means a translation ran over it.
//   word   one word carrying an Arabic run of three letters or more next to a
//          Latin run of two or more, such as "الأولويies", which is أولوي with
//          an English plural left attached. "الـnonce" is not a hit: the Arabic
//          side is the article and a tatweel, the library's own way of writing
//          a Latin term, so tatweel and harakat do not count as letters.
//   tatweel a tatweel followed by a space and then an Arabic word, the shape the
//          weld-spacing pass left behind: "لـ عملية" where the tatweel belongs
//          before a Latin token ("لـ MLFQ") and the Arabic word wants "لعملية".
//          Nothing else looks at tatweels, so a later pass can re-add the space
//          silently.
//
// Usage: node scripts/check-spans.mjs [--all | <course> ...] [--json] [--gate] [--limit N]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const contentDir = path.join(root, 'content');

const flags = { all: false, json: false, gate: false, limit: 20 };
const courses = [];
const args = process.argv.slice(2);
for (let i = 0; i < args.length; i += 1) {
  const arg = args[i];
  if (arg === '--all') flags.all = true;
  else if (arg === '--json') flags.json = true;
  else if (arg === '--gate') flags.gate = true;
  else if (arg === '--limit') { flags.limit = Number(args[(i += 1)]); }
  else if (arg.startsWith('--')) {
    console.error(`unknown option ${arg}`);
    process.exit(2);
  } else courses.push(arg);
}

const ARABIC_SCRIPT = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/;
const ARABIC_LETTERS = '\\u0621-\\u063F\\u0641-\\u064A\\u066E-\\u06D3\\u06FA-\\u06FF';
const MIXED = new RegExp(`(?:[${ARABIC_LETTERS}]{3,}[A-Za-z]{2,}|[A-Za-z]{2,}[${ARABIC_LETTERS}]{3,})`);
const NON_ASCII = /[^\x00-\x7F]/;
const SPACED_TATWEEL = new RegExp(`\\u0640\\s+[${ARABIC_LETTERS}]`, 'g');
const URL_CHAR = /[A-Za-z0-9\-._~:/?#@!$&*+,;=%]/;
// Closing and opening punctuation that belongs to the sentence, not the link.
const PUNCTUATION = new Set([...'»،؛؟…»«)(][{}.,:;!?*‘’“”']);

/** Inline code spans, matched the way markdown matches them: a run of N
 * backticks opens, the next run of exactly N closes. */
function codeSpans(text) {
  const spans = [];
  let i = 0;
  while (i < text.length) {
    if (text[i] !== '`') { i += 1; continue; }
    let n = 0;
    while (text[i + n] === '`') n += 1;
    const close = text.indexOf('`'.repeat(n), i + n);
    if (close === -1) { i += n; continue; }
    if (text[close + n] === '`') { i = close; continue; }
    spans.push(text.slice(i + n, close));
    i = close + n;
  }
  return spans;
}

/** Table rows are checked cell by cell: a row is mostly pipes and prose, and
 * pairing backticks across cells invents spans that are not there. */
function proseSegments(line) {
  if (!line.trimStart().startsWith('|')) return [line];
  return line.split('|');
}

function checkLine(line) {
  const found = [];
  for (const segment of proseSegments(line)) {
    for (const token of segment.split(/\s+/)) {
      if (!/^https?:\/\//.test(token)) continue;
      // Trailing punctuation belongs to the sentence: http://ostep.org)، is a
      // link followed by a comma and a bracket, not a link with Arabic in it.
      const trimmed = token.replace(/[^A-Za-z0-9\-._~:/?#@!$&*+,;=%]+$/, '');
      const rest = trimmed.replace(/^https?:\/\//, '');
      const host = rest.split(/[/?#]/)[0];
      if (NON_ASCII.test(host)) found.push({ kind: 'url', text: token });
      else {
        const chars = [...rest];
        for (let i = 1; i < chars.length - 1; i += 1) {
          const c = chars[i];
          if (!NON_ASCII.test(c) || PUNCTUATION.has(c)) continue;
          if (URL_CHAR.test(chars[i - 1]) && URL_CHAR.test(chars[i + 1])) {
            found.push({ kind: 'url', text: token });
            break;
          }
        }
      }
    }
    for (const span of codeSpans(segment)) {
      // A span that reads as prose is a quote of Arabic, not an identifier a
      // translation ran over: only a span with no whitespace is a real hit.
      if (ARABIC_SCRIPT.test(span) && !/\s/.test(span)) found.push({ kind: 'span', text: span });
    }
    for (const word of segment.split(/[\s`"'«»()\[\]{}<>،؛.,:;!?…]+/)) {
      if (MIXED.test(word)) found.push({ kind: 'word', text: word });
    }
    SPACED_TATWEEL.lastIndex = 0;
    let spaced;
    while ((spaced = SPACED_TATWEEL.exec(segment)) !== null) {
      const from = Math.max(0, spaced.index - 20);
      found.push({ kind: 'tatweel', text: segment.slice(from, spaced.index + spaced[0].length + 10) });
    }
  }
  return found;
}

const listCourses = () => fs.readdirSync(contentDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .filter((name) => fs.readdirSync(path.join(contentDir, name)).some((file) => file.endsWith('.md')));

// A gate handed nothing must refuse to report clean. Running with no course
// and no --all used to sweep the library, which reads as a pass when the caller
// meant to check one course and got the argument wrong.
if (flags.gate && !courses.length && !flags.all) {
  console.error('check-spans --gate needs a course name or --all: refusing to report a clean run on nothing.');
  process.exit(2);
}

const selected = flags.all || !courses.length ? listCourses() : courses;
const results = [];
let total = 0;

for (const course of selected) {
  const dir = path.join(contentDir, course);
  if (!fs.existsSync(dir)) {
    console.error(`no such course: ${course}`);
    process.exit(2);
  }
  const hits = [];
  const walk = (current) => {
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith('.md')) {
        const lines = fs.readFileSync(full, 'utf8').split('\n');
        lines.forEach((line, index) => {
          for (const hit of checkLine(line)) {
            hits.push({ file: path.relative(root, full), line: index + 1, ...hit });
          }
        });
      }
    }
  };
  walk(dir);
  total += hits.length;
  results.push({ course, hits });
}

if (flags.json) {
  console.log(JSON.stringify({ courses: results.map(({ course, hits }) => ({ course, hits })), total }, null, 1));
} else {
  for (const { course, hits } of results) {
    if (!hits.length) continue;
    const byKind = hits.reduce((acc, hit) => ({ ...acc, [hit.kind]: (acc[hit.kind] ?? 0) + 1 }), {});
    console.log(`${course}: ${hits.length} (${Object.entries(byKind).map(([k, v]) => `${k} ${v}`).join(', ')})`);
    for (const hit of hits.slice(0, flags.limit)) {
      console.log(`  ${hit.kind.padEnd(4)} ${hit.file}:${hit.line}  ${hit.text.slice(0, 120)}`);
    }
    if (hits.length > flags.limit) console.log(`  ... ${hits.length - flags.limit} more`);
  }
  const clean = results.filter((r) => !r.hits.length).length;
  console.log(`${results.length} course(s): ${clean} clean, ${results.length - clean} with hits, ${total} hit(s)`);
  if (flags.gate) console.log(`gate: ${total ? 'fail' : 'pass'} (${results.length} course(s) checked)`);
}

process.exitCode = flags.gate && total ? 1 : 0;
