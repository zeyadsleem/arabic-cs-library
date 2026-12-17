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
// plural, taken as one plural: a term and its own plural reach one key whatever
// the plural's ending, so "address space" does not collide with "address
// spaces", and the spaces inside a compound, so hash table, hash-table and
// hashtable are one term and displayName meets display name. The English folds
// live in scripts/lib/english-fold.mjs and are imported here, because this gate
// kept a second copy of them once and that copy turned a term against its own
// plural into a collision. Arabic number is not folded: مُسند and مُسندات are one
// term in two numbers, not two terms, and they are already separate entries on
// purpose.
//
// Two kinds of decision can stop a collision counting, and they are kept apart
// because the reasons are different.
//
// A collision that is deliberate can be excused by an entry in
// scripts/term-collision-allowlist.json (course, ar, en pair, reason). Excused
// collisions are printed, never silent. Only true synonyms belong there: one
// concept the source itself names two ways, never a collision that "looks
// fine".
//
// A homonym is the other case: two different English terms that legitimately
// share one Arabic name in one book, where both renderings are right and no
// page writes a second name to move one of them to. That decision lives in
// scripts/term-collision-homonyms.json (course, ar, en list, one-line reason),
// which is the only place it can live: a record in a commit message is not read
// by anything, and inventing an Arabic name no page uses turns a glossary
// ambiguity into a drift site. A record excuses exactly the pair it names, so a
// third English term arriving under the same Arabic name brings the collision
// back rather than hiding under the old record. Recorded homonyms are printed
// with their reason, never silent. --homonyms <file> points the run at another
// record, which is how the tests exercise it.
//
// The library starts with a backlog, so the gate is baseline-based. With
// --against <ref> every glossary is read twice, once from the working tree and
// once at that commit, and only a collision that is not already in the base
// fails the run. The base's collisions are printed as a backlog with a count,
// so they stay visible and shrink as courses are fixed. Without --against every
// collision counts, which is the right mode for the one course you are cleaning
// up.
//
// Usage:
//   node scripts/check-term-collisions.mjs <course> [<course>...]
//   node scripts/check-term-collisions.mjs --all [--against <ref>] [--json]
//   node scripts/check-term-collisions.mjs <course> --glossary <file>
//
// Exit code is 1 when an unexcused, non-baseline collision exists in the
// selected scope, so it can gate a push.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { englishCompoundKey } from './lib/english-fold.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const contentRoot = path.join(root, 'content');
const sourceRoot = path.join(root, 'content-src');
const allowlistPath = path.join(root, 'scripts/term-collision-allowlist.json');
const homonymPath = path.join(root, 'scripts/term-collision-homonyms.json');

function usage(message) {
  if (message) console.error(message + '\n');
  console.error(`Usage: node scripts/check-term-collisions.mjs <course> [<course>...] [--glossary <file>] [--homonyms <file>] [--against <ref>] [--json] [--summary]
       node scripts/check-term-collisions.mjs --all [--homonyms <file>] [--against <ref>] [--json] [--summary]`);
  process.exit(2);
}

const args = process.argv.slice(2);
const flags = { json: false, all: false, summary: false, glossary: null, homonyms: null, against: null };
const positional = [];
for (let i = 0; i < args.length; i += 1) {
  const arg = args[i];
  if (arg === '--json') flags.json = true;
  else if (arg === '--summary') flags.summary = true;
  else if (arg === '--all') flags.all = true;
  else if (arg === '--glossary') flags.glossary = args[++i];
  else if (arg === '--homonyms') flags.homonyms = args[++i];
  else if (arg === '--against') flags.against = args[++i];
  else if (arg.startsWith('-')) usage(`Unknown option ${arg}`);
  else positional.push(arg);
}
if (!flags.all && positional.length === 0) usage('Give one or more course names, or --all.');

// Arabic: the differences that are spelling rather than naming.
//
// The definite article comes off every word, not only the first. It used to come
// off the string's start alone, so المسح التسلسلي and مسح تسلسلي were two keys
// and eight real collisions across the library were invisible to this gate. One
// article per word and never two: a form-VIII masdar opens with the same two
// letters (التزام, التقاط), and eating a second one would fold a name onto a
// shorter, different name. That is the one thing the fold must not do, and
// tests/term-collision-fold.test.mjs holds both halves.
function arabicKey(value) {
  return String(value ?? '')
    .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
    .replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627')
    .replace(/\u0649/g, '\u064A')
    .replace(/\u0629/g, '\u0647')
    .split(/\s+/)
    // The article only. A preposition is a different phrase, not a spelling of
    // the same name: folding بالقيمة onto قيمة invented a collision between
    // "by value" and "value" and made a real pair look like three terms. If a
    // row ever reads بالمصفوفة where the term is المصفوفة, that row is wrong and
    // the gate should say so rather than fold it away.
    .map((word) => word.replace(/^(?:ال|لل)/, ''))
    .join(' ')
    .trim();
}

// English: the fold from scripts/lib/english-fold.mjs, shared with
// check-term-variants so the two gates cannot drift apart again. It takes case, a
// leading article, punctuation and hyphens against spaces, a simple plural as one
// plural, and the spaces inside a compound, so hash table and hashtable are one
// term. When this gate kept its own copy of the idea it reported "address space"
// against "address spaces" as a collision between two terms, and the pairs were
// closed with records instead of being fixed.
const englishKey = englishCompoundKey;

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

function parseEntries(data, file) {
  let parsed;
  try {
    parsed = typeof data === 'string' ? JSON.parse(data) : data;
  } catch (error) {
    console.error(`could not read ${file}: ${error.message}`);
    return [];
  }
  const terms = Array.isArray(parsed) ? parsed : parsed.terms ?? parsed.entries ?? [];
  const entries = [];
  for (const term of terms) {
    if (!term || typeof term.en !== 'string' || typeof term.ar !== 'string') continue;
    entries.push({ en: term.en, ar: term.ar, firstPage: term.firstPage ?? null });
  }
  return entries;
}

function readEntries(files) {
  const entries = [];
  for (const file of files) entries.push(...parseEntries(fs.readFileSync(file, 'utf8'), file));
  return entries;
}

// The same glossaries as they were at a commit, so a course's existing
// collisions can be told apart from the ones this push adds.
function readEntriesAt(ref, files) {
  const entries = [];
  for (const file of files) {
    const rel = path.relative(root, file).split(path.sep).join('/');
    let data;
    try {
      data = execFileSync('git', ['show', `${ref}:${rel}`], {
        cwd: root,
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
      });
    } catch {
      continue; // a course or a glossary that does not exist at the base
    }
    entries.push(...parseEntries(data, `${ref}:${rel}`));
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

// A homonym record is only a decision when it carries its reason: the reason is
// what a reviewer checks the next time the pair is questioned. A record with no
// reason, or with a single English term, is not read at all.
function loadHomonyms(file) {
  const target = file ? path.resolve(file) : homonymPath;
  if (!fs.existsSync(target)) return [];
  try {
    const data = JSON.parse(fs.readFileSync(target, 'utf8'));
    const list = Array.isArray(data) ? data : data.records ?? [];
    return list.filter(
      (item) =>
        item &&
        typeof item.course === 'string' &&
        typeof item.ar === 'string' &&
        Array.isArray(item.en) &&
        item.en.length >= 2 &&
        typeof item.reason === 'string' &&
        item.reason.trim().length > 0,
    );
  } catch (error) {
    console.error(`could not read ${target}: ${error.message}`);
    return [];
  }
}

const allowlist = loadAllowlist();
const homonyms = loadHomonyms(flags.homonyms);

function excused(course, arKey, enKeys) {
  return allowlist.find(
    (item) =>
      item.course === course &&
      arabicKey(item.ar) === arKey &&
      Array.isArray(item.en) &&
      enKeys.every((en) => item.en.map(englishKey).includes(en)),
  );
}

// The record describes one collision, not a name: every English term the
// collision carries has to be in it, and it may not carry more. A pair that
// gains a third term is a new question and goes back to failing.
function homonymFor(course, arKey, enKeys) {
  return homonyms.find(
    (item) =>
      item.course === course &&
      arabicKey(item.ar) === arKey &&
      item.en.length === enKeys.length &&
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

function collisionsOf(course, entries) {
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
    collisions.push({
      id: `${course}\u0000${arKey}\u0000${englishKeys.join('|')}`,
      course,
      arKey,
      ar: [...english.values()][0].ar,
      terms: [...english.values()]
        .map((value) => ({
          en: value.en,
          ar: value.ar,
          firstPage: [...value.pages].sort()[0] ?? null,
        }))
        .sort((a, b) => a.en.localeCompare(b.en)),
      excused: excused(course, arKey, englishKeys)?.reason ?? null,
      homonym: homonymFor(course, arKey, englishKeys)?.reason ?? null,
    });
  }
  return collisions.sort((a, b) => b.terms.length - a.terms.length || a.ar.localeCompare(b.ar));
}

if (flags.against) {
  try {
    execFileSync('git', ['rev-parse', '--verify', '--quiet', `${flags.against}^{commit}`], {
      cwd: root,
      stdio: ['ignore', 'ignore', 'ignore'],
    });
  } catch {
    usage(`--against ${flags.against} is not a commit in this repository`);
  }
}

function scan(course) {
  const files = glossaryFiles(course);
  const entries = readEntries(files);
  const collisions = collisionsOf(course, entries);
  let baseline = null;
  if (flags.against) {
    const baselineIds = new Set(collisionsOf(course, readEntriesAt(flags.against, files)).map((item) => item.id));
    baseline = collisions.filter((item) => baselineIds.has(item.id));
    for (const item of collisions) item.isNew = !baselineIds.has(item.id);
  }
  return { course, files, terms: entries.length, collisions, baseline };
}

const selected = flags.all ? courses() : positional;
const results = selected.map(scan);
const isFailing = (item) => !item.excused && !item.homonym && (!flags.against || item.isNew);
const failing = results.filter((result) => result.collisions.some(isFailing));
const backlog = results.reduce((sum, result) => sum + (result.baseline?.length ?? 0), 0);
const added = results.reduce((sum, result) => sum + result.collisions.filter((item) => item.isNew).length, 0);

if (flags.json) {
  console.log(
    JSON.stringify(
      {
        against: flags.against,
        courses: results.map((result) => ({
          course: result.course,
          terms: result.terms,
          collisions: result.collisions,
        })),
        backlog,
        added,
        failing: failing.map((result) => result.course),
      },
      null,
      2,
    ),
  );
} else if (flags.summary) {
  // One line for a chain log, where a hundred lines of per-course detail is
  // noise and the detail is one command away.
  const totalCollisions = results.reduce((n, result) => n + result.collisions.length, 0);
  const open = results.reduce(
    (n, result) => n + result.collisions.filter((item) => !item.excused && !item.homonym).length,
    0,
  );
  console.log(
    `term collisions: ${totalCollisions} shared Arabic name(s) across ${results.length} course(s), ${open} open, ${totalCollisions - open} recorded${flags.against ? `, ${added} new in this tree` : ''}`,
  );
  for (const result of results) {
    for (const item of result.collisions.filter(isFailing)) {
      const terms = item.terms.map((term) => term.en).join(' / ');
      console.log(`  ${result.course}: ${item.ar} ← ${terms}`);
    }
  }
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
    const newCount = result.collisions.filter((item) => item.isNew).length;
    const homonymCount = result.collisions.filter((item) => item.homonym).length;
    const head = flags.against
      ? `${result.terms} terms, ${result.collisions.length} shared Arabic name(s), ${newCount} not in ${flags.against}`
      : `${result.terms} terms, ${result.collisions.length} shared Arabic name(s)`;
    console.log(`${result.course}: ${head}${homonymCount ? `, ${homonymCount} recorded homonym(s)` : ''}`);
    for (const item of result.collisions) {
      const mark = item.homonym ? 'hom ' : item.excused ? 'ok  ' : item.isNew === false ? 'base' : 'NEW ';
      const terms = item.terms.map((term) => `${term.en}${term.firstPage ? ` (${term.firstPage})` : ''}`).join(' / ');
      const note = item.homonym ?? item.excused;
      console.log(`  ${mark} ${item.ar} ← ${terms}${note ? `  [${note}]` : ''}`);
    }
  }
  if (flags.against) {
    console.log(`\nbacklog at ${flags.against}: ${backlog} collision(s) across the courses read; ${added} new in this tree.`);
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
