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
    .split(/[^\u0621-\u064A]+/)
    .filter(Boolean)
    .map((word) => {
      let w = word
        // The feminine marker goes first, before the hamza folding and before
        // any ة to ه conversion, so a word that genuinely ends in ه keeps it:
        // موجّه must not fold to موج, or a masculine participle loses its last
        // radical and the row it belongs to reads as absent.
        .replace(/ة$/, '')
        .replace(/^(?:و|ف)ال/, '')
        .replace(/^ال/, '')
        .replace(/[أإآٱ]/g, 'ا')
        .replace(/ا$/, '')
        .replace(/ة/g, 'ه');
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
    // The sound plural and the broken plural both land on the same consonants
    // once the ending goes: هجمات and هجوم are both هجم, لقطات and لقطة both
    // لقط. Without this a real broken plural reads as an absent headword.
    .replace(/(?:ات|ون|ين|ان)$/, '')
    .replace(/[اأإآٱوىيءة]/g, '');
}

// Ratio of the longest common subsequence to the longer of the two strings.
// A word and its own plural keep most of their consonants in order; a different
// word that happens to share a root does not.
function withinOneEdit(a, b) {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i += 1;
      j += 1;
      continue;
    }
    edits += 1;
    if (edits > 1) return false;
    if (a.length > b.length) i += 1;
    else if (b.length > a.length) j += 1;
    else {
      i += 1;
      j += 1;
    }
  }
  if (i < a.length || j < b.length) edits += 1;
  return edits <= 1;
}

// The first and last consonant of a word survive its inflection: هجوم / هجمات
// both open on ه and close on م. A word that merely shares letters with another
// usually does not, which is what separates مخطّط from فخطوط.
function sameEnds(a, b) {
  if (!a.length || !b.length) return false;
  const end = (word) => {
    const last = word[word.length - 1];
    return last === 'ة' || last === 'ه' ? 'ت' : last;
  };
  return a[0] === b[0] && end(a) === end(b);
}

function similarity(a, b) {
  if (!a || !b) return 0;
  const rows = a.length + 1;
  const cols = b.length + 1;
  const table = Array.from({ length: rows }, () => new Array(cols).fill(0));
  for (let i = 1; i < rows; i += 1) {
    for (let j = 1; j < cols; j += 1) {
      table[i][j] = a[i - 1] === b[j - 1] ? table[i - 1][j - 1] + 1 : Math.max(table[i - 1][j], table[i][j - 1]);
    }
  }
  return table[rows - 1][cols - 1] / Math.max(a.length, b.length);
}

const INFLECTION = 0.6;

function pageInflection(pageText, headword) {
  const wanted = headword.split(' ').map(skeleton).filter((part) => part.length >= 2);
  if (!wanted.length) return null;
  // Diacritics come out before the split, the same order fold() uses. A word
  // like المُستقبِلَة otherwise shatters into الم, ستقب and لة, and the headword it
  // belongs to reads as absent.
  const words = String(pageText).replace(DIACRITICS, '').split(/[^\u0621-\u064A]+/).filter(Boolean);
  const plain = new Set(words.map((word) => word.replace(/[\u064B-\u0652\u0670\u0640]/g, '')));
  const folded = new Set(words.map(fold));
  // Every word of the headword has to have a counterpart on the page; they do
  // not have to be the same word, because an إضافة inflects on more than one
  // word at a time (قائمة مترابطة against القوائم المترابطة).
  if (folded.has(headword)) return null;
  // Two tiers. A word and another number of it share their consonants exactly
  // once the weak letters are gone (هجوم / هجمات, مسألة / مسائل, وسيط /
  // الوسائط), and that is closed. A word that only scores well on shared
  // letters may be a different word altogether (مخطّط against فخطوط, تجويع
  // against التجميع), so it is reported apart and named.
  const skeletons = new Map();
  for (const word of words) {
    const sk = skeleton(word);
    if (sk.length >= 2 && !skeletons.has(sk)) skeletons.set(sk, word);
  }
  const exactHits = [];
  const looseHits = [];
  const foldPairs = [];
  let weakest = 1;
  for (const part of wanted) {
    const exact = skeletons.get(part);
    if (exact) {
      exactHits.push(exact);
      looseHits.push(exact);
      foldPairs.push(`${part}=${skeleton(exact)}`);
      continue;
    }
    let best = null;
    let bestScore = 0;
    for (const word of words) {
      const sk = skeleton(word);
      if (!sameEnds(part, sk) || !withinOneEdit(part, sk)) continue;
      const score = similarity(part, sk);
      if (score > bestScore) {
        bestScore = score;
        best = word;
      }
    }
    if (!best || bestScore < INFLECTION) return null;
    weakest = Math.min(weakest, bestScore);
    looseHits.push(best);
  }
  const literal = headword
    .split(' ')
    .filter((part) => part.length >= 2)
    .every((part) => plain.has(part));
  return {
    words: looseHits.join(' '),
    exact: exactHits.length === wanted.length,
    literal,
    skeleton: foldPairs.join(' '),
    score: weakest,
  };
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
  const findings = { noFirstPage: [], pageMissing: [], stubPage: [], otherNumber: [], suspicious: [], headwordMissing: [] };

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
    if (inflection && inflection.exact)
      findings.otherNumber.push({
        row,
        raw,
        inflection: inflection.words,
        bySkeleton: !inflection.literal,
        skeleton: inflection.skeleton,
      });
    else if (inflection)
      findings.suspicious.push({ row, raw, inflection: inflection.words, score: inflection.score, literal: inflection.literal });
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
    findings.suspicious.length +
    findings.headwordMissing.length;
  console.log(
    `${course}: ${rows} rows, ${total} flagged — no firstPage ${findings.noFirstPage.length}, page missing ${findings.pageMissing.length}, stub page ${findings.stubPage.length}, other number ${findings.otherNumber.length}, suspicious ${findings.suspicious.length}, headword absent ${findings.headwordMissing.length}`,
  );
  for (const row of findings.noFirstPage) console.log(`  no firstPage      ${row.en} = ${row.ar}`);
  for (const { row, raw } of findings.pageMissing) console.log(`  page missing      ${row.en} = ${row.ar} -> ${raw}`);
  for (const { row, raw } of findings.stubPage) console.log(`  stub page         ${row.en} = ${row.ar} -> ${raw}`);
  for (const { row, raw, inflection, bySkeleton, skeleton } of findings.otherNumber)
    console.log(
      `  other number ${bySkeleton ? '[skeleton]' : '[form]    '} ${row.en} = ${row.ar} -> ${raw} (page has ${inflection})` +
        (bySkeleton ? ` [${skeleton}]` : ''),
    );
  for (const { row, raw, inflection, score, literal } of findings.suspicious)
    console.log(
      `  suspicious ${score.toFixed(2)} ${literal ? 'literal ' : 'nofull  '} ${row.en} = ${row.ar} -> ${raw} (page has ${inflection})`,
    );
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
      acc.bySkeleton += r.findings.otherNumber.filter((f) => f.bySkeleton).length;
      acc.suspicious += r.findings.suspicious.length;
      acc.headwordMissing += r.findings.headwordMissing.length;
      return acc;
    },
    { rows: 0, noFirstPage: 0, pageMissing: 0, stubPage: 0, otherNumber: 0, bySkeleton: 0, suspicious: 0, headwordMissing: 0 },
  );
  console.log(
    `\nall: ${results.length} courses, ${totals.rows} rows — no firstPage ${totals.noFirstPage}, page missing ${totals.pageMissing}, stub page ${totals.stubPage}, other number ${totals.otherNumber} (${totals.bySkeleton} by skeleton), suspicious ${totals.suspicious}, headword absent ${totals.headwordMissing}`,
  );
}

const failed = results.some(
  (r) =>
    r.findings.noFirstPage.length ||
    r.findings.pageMissing.length ||
    r.findings.headwordMissing.length,
);
process.exit(failed ? 1 : 0);
