#!/usr/bin/env node
// Check that every glossary row points at a page that exists and that the page
// actually carries the row's Arabic headword.
//
//   node scripts/check-glossary-pointers.mjs <course> [--json]
//   node scripts/check-glossary-pointers.mjs --all
//
// Page resolution follows scripts/check-joins.mjs: a firstPage containing "--"
// names the file, one without it names the slug and the file is <slug>--index.md.
//
// Categories are kept apart on purpose: a row pointing at a page that does not
// exist is a different defect from a page that exists but does not carry the
// headword, and a page that is a stub cannot establish absence at all.
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const contentDir = path.join(root, 'content');

// Stub pages carry too little Arabic for absence to mean anything.
const STUB_BYTES = 2000;
const STUB_ARABIC = 400;

const DIACRITICS = /[\u064B-\u0652\u0640]/g;

// Normalize for comparison. Order matters: diacritics come out before the text
// is split, or a word like مُعامَل splits into three tokens. Article stripping
// happens before hamza folding, or ألوان folds to الوان and looks definite.
function fold(text) {
  return String(text)
    .replace(DIACRITICS, '')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .split(/[^\u0621-\u064A]+/)
    .filter(Boolean)
    .map((word) => {
      let w = word
        .replace(/^(?:و|ف)ال/, '')
        .replace(/^ال/, '')
        .replace(/[أإآٱ]/g, 'ا')
        .replace(/ا$/, '')
        .replace(/ه$/, '');
      // Sound plurals only. Broken plurals are a different word and are
      // handled by the skeleton check, reported apart.
      if (w.length - 2 >= 3 && w.endsWith('ات')) w = w.slice(0, -2);
      else if (w.length - 2 >= 3 && (w.endsWith('ون') || w.endsWith('ين'))) w = w.slice(0, -2);
      return w;
    })
    .filter(Boolean)
    .join(' ');
}

// Consonantal skeleton, for telling "the same name in another number" from a
// name the page does not carry. Weak letters and the feminine ending carry the
// number in Arabic, so removing them leaves the root letters: شجرة and الأشجار
// both reduce to شجر, كومة and الأكوام to كوم.
function skeleton(word) {
  return String(word)
    .replace(DIACRITICS, '')
    .replace(/^(?:و|ف)?ال/, '')
    .replace(/[اأإآٱوىيءة]/g, '');
}

function pageInflection(pageText, headword) {
  const wanted = headword.split(' ').map(skeleton).filter((part) => part.length >= 2);
  if (!wanted.length) return null;
  const words = pageText.split(/[^\u0621-\u064A]+/).filter(Boolean);
  const folded = new Set(words.map(fold));
  // Every word of the headword has to have a counterpart on the page; they do
  // not have to be the same word, because an إضافة inflects on more than one
  // word at a time (قائمة مترابطة against القوائم المترابطة).
  const hits = [];
  for (const part of wanted) {
    const hit = words.find((word) => {
      const sk = skeleton(word);
      return sk.length >= 2 && (sk.includes(part) || part.includes(sk));
    });
    if (!hit) return null;
    hits.push(hit);
  }
  return folded.has(headword) ? null : hits.join(' ');
}

function arabicLetterCount(text) {
  return (String(text).match(/[\u0621-\u064A]/g) || []).length;
}

function resolvePage(course, raw) {
  const candidates = raw.includes('--') ? [`${raw}.md`] : [`${raw}--index.md`, `${raw}.md`];
  for (const name of candidates) {
    const file = path.join(contentDir, course, name);
    if (fs.existsSync(file)) return file;
  }
  return null;
}

function coursesWithGlossaries() {
  if (!fs.existsSync(contentDir)) return [];
  return fs
    .readdirSync(contentDir)
    .filter((entry) => fs.existsSync(path.join(contentDir, entry, 'glossary.json')))
    .sort();
}

function checkCourse(course) {
  const glossaryPath = path.join(contentDir, course, 'glossary.json');
  const data = JSON.parse(fs.readFileSync(glossaryPath, 'utf8'));
  const rows = data.terms || [];
  const pageCache = new Map();
  const findings = { noFirstPage: [], pageMissing: [], stubPage: [], otherNumber: [], headwordMissing: [] };

  for (const row of rows) {
    const raw = String(row.firstPage || '').trim();
    if (!raw) {
      findings.noFirstPage.push(row);
      continue;
    }
    const file = resolvePage(course, raw);
    if (!file) {
      findings.pageMissing.push({ row, raw });
      continue;
    }
    if (!pageCache.has(file)) {
      const text = fs.readFileSync(file, 'utf8');
      pageCache.set(file, {
        raw: text,
        folded: fold(text),
        stub: Buffer.byteLength(text) < STUB_BYTES || arabicLetterCount(text) < STUB_ARABIC,
      });
    }
    const page = pageCache.get(file);
    const headword = fold(row.ar || '');
    if (!headword) continue;
    if (page.stub) {
      if (!page.folded.includes(headword)) findings.stubPage.push({ row, raw });
      continue;
    }
    if (page.folded.includes(headword)) continue;
    const inflection = pageInflection(page.raw, headword);
    if (inflection) findings.otherNumber.push({ row, raw, inflection });
    else findings.headwordMissing.push({ row, raw });
  }

  return { course, rows: rows.length, findings };
}

function printResult(result) {
  const { course, rows, findings } = result;
  const total =
    findings.noFirstPage.length +
    findings.pageMissing.length +
    findings.stubPage.length +
    findings.otherNumber.length +
    findings.headwordMissing.length;
  console.log(
    `${course}: ${rows} rows, ${total} flagged — no firstPage ${findings.noFirstPage.length}, page missing ${findings.pageMissing.length}, stub page ${findings.stubPage.length}, other number ${findings.otherNumber.length}, headword absent ${findings.headwordMissing.length}`,
  );
  for (const row of findings.noFirstPage) console.log(`  no firstPage      ${row.en} = ${row.ar}`);
  for (const { row, raw } of findings.pageMissing) console.log(`  page missing      ${row.en} = ${row.ar} -> ${raw}`);
  for (const { row, raw } of findings.stubPage) console.log(`  stub page         ${row.en} = ${row.ar} -> ${raw}`);
  for (const { row, raw, inflection } of findings.otherNumber)
    console.log(`  other number      ${row.en} = ${row.ar} -> ${raw} (page has ${inflection})`);
  for (const { row, raw } of findings.headwordMissing)
    console.log(`  headword missing  ${row.en} = ${row.ar} -> ${raw}`);
}

const args = process.argv.slice(2);
const json = args.includes('--json');
const requested = args.filter((arg) => !arg.startsWith('--'));
const courses = args.includes('--all') ? coursesWithGlossaries() : requested;

if (!courses.length) {
  console.error('usage: node scripts/check-glossary-pointers.mjs <course>... | --all [--json]');
  process.exit(2);
}

const results = courses.map(checkCourse);

if (json) {
  console.log(JSON.stringify(results, null, 2));
} else {
  results.forEach(printResult);
  const totals = results.reduce(
    (acc, r) => {
      acc.rows += r.rows;
      acc.noFirstPage += r.findings.noFirstPage.length;
      acc.pageMissing += r.findings.pageMissing.length;
      acc.stubPage += r.findings.stubPage.length;
      acc.otherNumber += r.findings.otherNumber.length;
      acc.headwordMissing += r.findings.headwordMissing.length;
      return acc;
    },
    { rows: 0, noFirstPage: 0, pageMissing: 0, stubPage: 0, otherNumber: 0, headwordMissing: 0 },
  );
  console.log(
    `\nall: ${results.length} courses, ${totals.rows} rows — no firstPage ${totals.noFirstPage}, page missing ${totals.pageMissing}, stub page ${totals.stubPage}, other number ${totals.otherNumber}, headword absent ${totals.headwordMissing}`,
  );
}

const failed = results.some(
  (r) =>
    r.findings.noFirstPage.length ||
    r.findings.pageMissing.length ||
    r.findings.headwordMissing.length,
);
process.exit(failed ? 1 : 0);
