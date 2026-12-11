#!/usr/bin/env node
// Checks that one Arabic name is not doing duty for two English terms inside a
// course.
//
// The terminology standard wants one name per term. The failure this looks for
// is the other direction from check-term-variants' "one English term, two
// Arabic names": here two different English terms share one Arabic name, so a
// reader cannot tell which the page means. use-the-index-luke shipped with
// statement and clause both called جملة, in a book whose subject is the
// structure of a statement and its clauses, which is exactly the damage this
// catches.
//
// The glossary is the course's own authority: content/<course>/glossary.json,
// else content-src/<course>-glossary*.json merged in file order. Both can be
// overridden with --glossary.
//
// Matching folds spelling, not naming: diacritics and tatweel, the hamza forms
// of alif, ى against ي, ة against ه, a leading article with its clitics (ال،
// وال، بال، كال، فال، لل), and for English case, a leading article and a simple
// plural. Number is not folded: مُسند and مُسندات are one term in two numbers,
// not two terms, and they are already separate entries on purpose.
//
// A collision that is deliberate can be excused by an entry in
// scripts/term-collision-allowlist.json (course, ar, en pair, reason). Excused
// collisions are printed, never silent.
//
// Usage:
//   node scripts/check-term-collisions.mjs <course>
//   node scripts/check-term-collisions.mjs --all [--json]
//   node scripts/check-term-collisions.mjs <course> --glossary <file>
//
// Exit code is 1 when an unexcused collision exists in the selected scope, so
// it can gate a push.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const contentRoot = path.join(root, 'content');
const sourceRoot = path.join(root, 'content-src');
const allowlistPath = path.join(root, 'scripts/term-collision-allowlist.json');

function usage(message) {
  if (message) console.error(message + '\n');
  console.error(`Usage: node scripts/check-term-collisions.mjs <course> [<course>...] [--glossary <file>] [--json]
       node scripts/check-term-collisions.mjs --all [--json]`);
  process.exit(2);
}

const args = process.argv.slice(2);
const flags = { json: false, all: false, glossary: null };
const positional = [];
for (let i = 0; i < args.length; i += 1) {
  const arg = args[i];
  if (arg === '--json') flags.json = true;
  else if (arg === '--all') flags.all = true;
  else if (arg === '--glossary') flags.glossary = args[++i];
  else if (arg.startsWith('-')) usage(`Unknown option ${arg}`);
  else positional.push(arg);
}
if (!flags.all && positional.length === 0) usage('Give one or more course names, or --all.');

// Arabic: the differences that are spelling rather than naming.
function arabicKey(value) {
  return String(value ?? '')
    .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
    .replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627')
    .replace(/\u0649/g, '\u064A')
    .replace(/\u0629/g, '\u0647')
    .replace(/^(?:و|ف|ب|ك|ل)?(?:ال|لل)/, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// English: case, a leading article, a simple plural.
function englishKey(value) {
  return String(value ?? '')
    .toLowerCase()
    .replace(/^\s*(?:a|an|the)\s+/, '')
    .replace(/\s+/g, ' ')
    .replace(/(?:es|s)$/, '')
    .trim();
}

function glossaryFiles(course) {
  if (flags.glossary) return [path.resolve(flags.glossary)];
  const canonical = path.join(contentRoot, course, 'glossary.json');
  if (fs.existsSync(canonical)) return [canonical];
  if (!fs.existsSync(sourceRoot)) return [];
  return fs
    .readdirSync(sourceRoot)
    .filter((name) => name.startsWith(`${course}-glossary`) && name.endsWith('.json'))
    .sort()
    .map((name) => path.join(sourceRoot, name));
}

function readEntries(files) {
  const entries = [];
  for (const file of files) {
    let data;
    try {
      data = JSON.parse(fs.readFileSync(file, 'utf8'));
    } catch (error) {
      console.error(`could not read ${file}: ${error.message}`);
      continue;
    }
    const terms = Array.isArray(data) ? data : data.terms ?? data.entries ?? [];
    for (const term of terms) {
      if (!term || typeof term.en !== 'string' || typeof term.ar !== 'string') continue;
      entries.push({ en: term.en, ar: term.ar, firstPage: term.firstPage ?? null });
    }
  }
  return entries;
}

function loadAllowlist() {
  if (!fs.existsSync(allowlistPath)) return [];
  try {
    const data = JSON.parse(fs.readFileSync(allowlistPath, 'utf8'));
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error(`could not read ${allowlistPath}: ${error.message}`);
    return [];
  }
}

const allowlist = loadAllowlist();
function excused(course, arKey, enKeys) {
  return allowlist.find(
    (item) =>
      item.course === course &&
      arabicKey(item.ar) === arKey &&
      Array.isArray(item.en) &&
      enKeys.every((en) => item.en.map(englishKey).includes(en)),
  );
}

function courses() {
  const names = new Set();
  if (fs.existsSync(contentRoot)) {
    for (const name of fs.readdirSync(contentRoot)) {
      if (fs.existsSync(path.join(contentRoot, name, 'glossary.json'))) names.add(name);
    }
  }
  if (fs.existsSync(sourceRoot)) {
    for (const name of fs.readdirSync(sourceRoot)) {
      const match = /^(.+?)-glossary.*\.json$/.exec(name);
      if (match) names.add(match[1]);
    }
  }
  return [...names].sort();
}

function scan(course) {
  const files = glossaryFiles(course);
  const entries = readEntries(files);
  const byArabic = new Map();
  for (const entry of entries) {
    const key = arabicKey(entry.ar);
    if (!key) continue;
    if (!byArabic.has(key)) byArabic.set(key, new Map());
    const english = byArabic.get(key);
    const enKey = englishKey(entry.en);
    if (!english.has(enKey)) english.set(enKey, { en: entry.en, ar: entry.ar, pages: new Set() });
    if (entry.firstPage) english.get(enKey).pages.add(entry.firstPage);
  }
  const collisions = [];
  for (const [arKey, english] of byArabic) {
    if (english.size < 2) continue;
    const englishKeys = [...english.keys()].sort();
    const item = {
      course,
      ar: [...english.values()][0].ar,
      terms: [...english.values()]
        .map((value) => ({
          en: value.en,
          ar: value.ar,
          firstPage: [...value.pages].sort()[0] ?? null,
        }))
        .sort((a, b) => a.en.localeCompare(b.en)),
    };
    const excuse = excused(course, arKey, englishKeys);
    if (excuse) item.excused = excuse.reason ?? true;
    collisions.push(item);
  }
  collisions.sort((a, b) => b.terms.length - a.terms.length || a.ar.localeCompare(b.ar));
  return { course, files, terms: entries.length, collisions };
}

const selected = flags.all ? courses() : positional;
const results = selected.map(scan);
const failing = results.filter((result) => result.collisions.some((item) => !item.excused));

if (flags.json) {
  console.log(
    JSON.stringify(
      {
        courses: results.map((result) => ({
          course: result.course,
          terms: result.terms,
          collisions: result.collisions,
        })),
        failing: failing.map((result) => result.course),
      },
      null,
      2,
    ),
  );
} else {
  for (const result of results) {
    if (result.terms === 0) {
      console.log(`${result.course}: no glossary entries read (${result.files.join(', ') || 'no glossary file'})`);
      continue;
    }
    if (result.collisions.length === 0) {
      console.log(`${result.course}: ${result.terms} terms, one Arabic name per English term`);
      continue;
    }
    console.log(`${result.course}: ${result.terms} terms, ${result.collisions.length} shared Arabic name(s)`);
    for (const item of result.collisions) {
      const mark = item.excused ? 'ok  ' : 'FAIL';
      const terms = item.terms.map((term) => `${term.en}${term.firstPage ? ` (${term.firstPage})` : ''}`).join(' / ');
      console.log(`  ${mark} ${item.ar} ← ${terms}${item.excused ? `  [${item.excused}]` : ''}`);
    }
  }
}

if (failing.length) {
  console.error(
    `\n${failing.length} course(s) give one Arabic name to more than one English term: ${failing
      .map((result) => result.course)
      .join(', ')}`,
  );
  process.exit(1);
}
