#!/usr/bin/env node
/**
 * One English headword must have one Arabic name across a course's glossary
 * slices.
 *
 * kinney's glossary is five files, and each pass that touches it reads one.
 * Nothing compared them, so the same English term could be named one way in
 * part2 and another way in part5, and whichever slice the build merged last
 * decided what the course called the term. That is a data defect, not a page
 * variant: no page-level check can see it, and a pass that reads the other
 * slice contradicts the pages without ever disagreeing with a page.
 *
 * The comparison is on spelling, not on phrasing: diacritics, tatweel, hamza
 * forms, ى/ي and ة/ه are folded, because those are the same name written two
 * ways. The article is NOT folded: لوحة تحكّم and لوحة التحكم are two headwords,
 * and a glossary that carries both is carrying two names.
 *
 *   node scripts/check-glossary-slices.mjs            # every course
 *   node scripts/check-glossary-slices.mjs kinney     # one course
 *   node scripts/check-glossary-slices.mjs --self-test
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourceRoot = path.join(root, 'content-src');
const DIACRITICS = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;

// The same name written two ways, folded: diacritics and tatweel dropped, the
// hamza forms written as a bare alif, ى as ي and ة as ه. The article stays.
export function arabicForm(text) {
  return String(text)
    .normalize('NFC')
    .replace(DIACRITICS, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/\s+/g, ' ')
    .trim();
}

export function englishKey(text) {
  return String(text).replace(/\s+/g, ' ').trim().toLowerCase();
}

// A course's slices are every <course>-glossary*.json beside its sources.
export function slicesFor(course) {
  const dir = sourceRoot;
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((name) => name.startsWith(`${course}-glossary`) && name.endsWith('.json'))
    .sort()
    .map((name) => path.join(dir, name));
}

function rowsOf(file) {
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (Array.isArray(data)) return data;
  return data.terms || data.entries || [];
}

// Every (english, arabic) pair in the course, with the file each came from.
export function pairsOf(course) {
  const pairs = [];
  for (const file of slicesFor(course)) {
    for (const row of rowsOf(file)) {
      const en = row && (row.en || row.english);
      const ar = row && (row.ar || row.arabic);
      if (!en || !ar) continue;
      pairs.push({
        en: englishKey(en),
        ar,
        form: arabicForm(ar),
        file: path.basename(file),
        page: row.firstPage || '',
      });
    }
  }
  return pairs;
}

// The defect: one English headword, two Arabic forms, anywhere in the course.
export function clashesOf(course) {
  const byEnglish = new Map();
  for (const pair of pairsOf(course)) {
    if (!byEnglish.has(pair.en)) byEnglish.set(pair.en, new Map());
    const forms = byEnglish.get(pair.en);
    if (!forms.has(pair.form)) forms.set(pair.form, []);
    forms.get(pair.form).push(pair);
  }
  const clashes = [];
  for (const [en, forms] of byEnglish) {
    if (forms.size < 2) continue;
    clashes.push({ en, forms: [...forms.entries()].map(([form, rows]) => ({ form, rows })) });
  }
  return clashes.sort((a, b) => a.en.localeCompare(b.en));
}

export function coursesWithSlices() {
  if (!fs.existsSync(sourceRoot)) return [];
  const names = new Set();
  for (const name of fs.readdirSync(sourceRoot)) {
    const match = /^(.+)-glossary.*\.json$/.exec(name);
    if (match) names.add(match[1]);
  }
  return [...names].sort();
}

function report(course) {
  const files = slicesFor(course).map((f) => path.basename(f));
  const clashes = clashesOf(course);
  if (files.length < 2) {
    console.log(`${course}: ${files.length} glossary file, nothing to compare`);
    return 0;
  }
  if (!clashes.length) {
    console.log(`${course}: ${files.join(', ')} agree on every English headword`);
    return 0;
  }
  console.log(`${course}: ${clashes.length} English headword(s) with two Arabic names across ${files.length} slices`);
  for (const clash of clashes) {
    console.log(`  "${clash.en}"`);
    for (const { form, rows } of clash.forms) {
      const where = [...new Set(rows.map((r) => r.file))].join(', ');
      console.log(`    ${form}  (${rows.length}x, ${where}${rows[0].page ? `, first at ${rows[0].page}` : ''})`);
    }
  }
  return clashes.length;
}

function selfTest() {
  const form = (a, b) => arabicForm(a) === arabicForm(b);
  const cases = [
    ['لوحة تحكّم', 'لوحة التحكم', false, 'the article is part of the headword'],
    ['المُبدّل', 'المبدل', true, 'diacritics are spelling, not a second name'],
    ['مستودع', 'مستودعات', false, 'a plural is a different headword'],
    ['واجهة', 'واجهه', true, 'ة and ه are the same letter written two ways'],
  ];
  let failed = 0;
  for (const [a, b, same, why] of cases) {
    const got = form(a, b);
    if (got !== same) {
      console.error(`SELF-TEST FAILED: ${a} vs ${b} should ${same ? 'match' : 'differ'} - ${why}`);
      failed += 1;
    }
  }
  if (failed) process.exit(1);
  console.log('self-test ok: article kept, diacritics and ة/ه folded');
  return 0;
}

const args = process.argv.slice(2);
if (args.includes('--self-test')) {
  selfTest();
  process.exit(0);
}

const courses = args.length ? args : coursesWithSlices();
let total = 0;
for (const course of courses) total += report(course);
if (total) {
  console.error(
    `\n${total} English headword(s) carry two Arabic names in one course's glossary. `
      + 'Pick one name per headword and make every slice say it, before a pass reads the other slice and contradicts the pages.',
  );
}
process.exit(total ? 1 : 0);
