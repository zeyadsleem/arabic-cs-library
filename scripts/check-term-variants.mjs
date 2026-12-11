#!/usr/bin/env node
// Checks that one English term keeps one Arabic name across a course.
//
// Three questions, one run:
//
//   1. Does the glossary enter the same English term twice with different
//      Arabic names? (Two slices of a glossary, or two agents editing the same
//      file, produce this.)
//   2. Do the pages use more than one Arabic name for one English term?
//   3. Does a gloss site disagree with the course's own glossary entry?
//
// A "gloss site" is where the terminology standard puts the pair: a bold
// `**english term (الاسم العربي)**` in prose. Headings carry the same shape,
// but a heading is a translated title rather than a term, so they are off by
// default and --headings brings them in. Nothing outside those two shapes is
// counted: comparing free prose produces mostly noise, because a page says the
// same thing in many words and only the gloss is a claim about what the term is
// called.
//
// Matching folds the differences that are spelling, not naming:
//
//   - English: case, a leading article (a gate / gate), a possessive (prop's /
//     props), hyphen against space (tree-shaking / tree shaking). The plural is
//     folded only when looking a page's term up in the glossary, so a page that
//     glosses `instances` is still measured against the entry `instance`.
//   - Arabic: diacritics and tatweel, the hamza forms of alif, ى against ي, ة
//     against ه, the definite article and the clitics that carry it on every
//     word (وال، بال، كال، فال، لل، ال), the sound plurals -ات and -ون/-ين, and
//     a trailing alif case ending.
//   - A pronoun suffix is folded only when the word without it is already
//     another name for the same term in the same run: أصولك folds onto أصول,
//     while فرعي keeps its ي because nothing in the run says فرع.
//
// So التخزين المؤقت and تخزين مؤقت are one name. What is left is a real
// disagreement. --raw prints the strings the pages actually contain, so a
// reviewer can see what folding merged.
//
// A page that writes the entry's term in the other number (سلاسل الاستعلام for
// the entry `query string = سلسلة استعلام`) is the same name in another number,
// not a disagreement, and is reported apart without failing the run.
//
// The tool reports; it never edits. It exits 1 on a real conflict: two names for
// one term, in the glossary or on the pages. Drift against the glossary is
// reported but does not fail unless --strict, because the glossary's `note`
// field records exceptions the tool cannot judge, and a course halfway through a
// terminology pass should not lose its check suite. A course that resolves no
// glossary, or no gloss at all, exits 1: a checker that passes vacuously is
// worse than no checker.
//
// Usage:
//   node scripts/check-term-variants.mjs <course>            # e.g. kinney
//   node scripts/check-term-variants.mjs <course> --raw      # with the raw strings
//   node scripts/check-term-variants.mjs <course> --headings # headings count too
//   node scripts/check-term-variants.mjs <course> --strict   # drift also fails
//   node scripts/check-term-variants.mjs <course> --json
//   node scripts/check-term-variants.mjs --all               # every course, summary
//
// Pages come from content/<course>/, or content-src/<course>-translations/ when
// the course has no generated pages yet. The glossary is
// content/<course>/glossary.json, else content-src/<course>-glossary*.json
// merged in file order. Both can be overridden with --pages and --glossary.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// The repo the check runs against. Resolved from the script's own path unless
// --root says otherwise, so the file can be run from anywhere, including a copy
// that sits outside the worktree it is checking.
let root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let contentRoot = path.join(root, 'content');
let sourceRoot = path.join(root, 'content-src');

const ARABIC = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
const LATIN = /[A-Za-z]/;

function usage(message) {
  if (message) console.error(message + '\n');
  console.error(`Usage: node scripts/check-term-variants.mjs <course> [--raw] [--headings] [--strict] [--json]
                                      [--plain] [--root <repo>] [--glossary <file>] [--pages <dir>]
                                      [--max-words N] [--limit N]
       node scripts/check-term-variants.mjs --all [--json]`);
  process.exit(2);
}

const flags = {
  raw: false,
  strict: false,
  json: false,
  all: false,
  headings: false,
  plain: false,
  glossary: null,
  pages: null,
  root: null,
  maxWords: 5,
  limit: 20,
};
const positional = [];
let structurePatterns = null;
{
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === '--raw') flags.raw = true;
    else if (arg === '--strict') flags.strict = true;
    else if (arg === '--json') flags.json = true;
    else if (arg === '--all') flags.all = true;
    else if (arg === '--headings') flags.headings = true;
    else if (arg === '--plain') flags.plain = true;
    else if (arg === '--glossary') flags.glossary = args[++i];
    else if (arg === '--pages') flags.pages = args[++i];
    else if (arg === '--root') flags.root = args[++i];
    else if (arg === '--max-words') flags.maxWords = Number(args[++i]);
    else if (arg === '--limit') flags.limit = Number(args[++i]);
    else if (arg.startsWith('-')) usage(`Unknown option ${arg}`);
    else positional.push(arg);
  }
}
if (!flags.all && positional.length !== 1) usage('Give one course name, or --all.');
structurePatterns = loadStructurePatterns();
if (flags.root) {
  root = path.resolve(flags.root);
  contentRoot = path.join(root, 'content');
  sourceRoot = path.join(root, 'content-src');
  if (!fs.existsSync(contentRoot)) usage(`--root ${flags.root} has no content/ directory`);
}

// ---------------------------------------------------------------- normalising

const DIACRITICS = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;

function normalizeArabic(text) {
  let out = '';
  let tanwin = false;
  for (const ch of text.normalize('NFC')) {
    // A tanwin is written on the letter before its alif (صفًّا, أصولاً): the
    // alif belongs to the case ending, so it goes with the diacritic. A shadda
    // may sit between the two, so the flag survives other marks.
    if ('\u064B\u064C\u064D'.includes(ch)) {
      tanwin = true;
      continue;
    }
    DIACRITICS.lastIndex = 0;
    if (DIACRITICS.test(ch)) continue;
    if (tanwin && ch === 'ا') {
      tanwin = false;
      continue;
    }
    tanwin = false;
    if ('أإآٱ'.includes(ch)) out += 'ا';
    else if (ch === 'ى') out += 'ي';
    else if (ch === 'ة') out += 'ه';
    else if (ch === 'ؤ') out += 'و';
    else if (ch === 'ئ') out += 'ي';
    else out += ch;
  }
  return out
    .replace(/[،؛.,:!?()"'«»\[\]{}]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Longest first: وال before ال. Only the article and the clitics that carry it:
// a single ب or ك is also the first letter of ordinary words (بيئة, كائنات), so
// stripping it would fold names that only look alike.
const AR_PREFIXES = ['وال', 'فال', 'بال', 'كال', 'لل', 'ال'];

function arabicWordKey(word) {
  let w = word;
  for (const prefix of AR_PREFIXES) {
    // The bare article is stripped down to two letters, because الصف is a
    // three-letter word; the longer clitics need three left behind.
    const floor = prefix === 'ال' ? 2 : 3;
    if (w.length - prefix.length >= floor && w.startsWith(prefix)) {
      w = w.slice(prefix.length);
      break;
    }
  }
  // Sound plurals: the feminine -ات (سجلات / سجل) and the masculine -ون / -ين
  // (متغيّرون / متغيّر). Broken plurals (أدوات / أداة, وكلاء / وكيل) are a
  // different word and are not folded; the docs say so.
  if (w.length - 2 >= 3 && w.endsWith('ات')) w = w.slice(0, -2);
  else if (w.length - 2 >= 3 && (w.endsWith('ون') || w.endsWith('ين'))) w = w.slice(0, -2);
  // A trailing alif is a case ending (أصولاً), not part of the name.
  if (w.length > 3 && w.endsWith('ا')) w = w.slice(0, -1);
  return w;
}

function arabicKey(text) {
  return normalizeArabic(text)
    .split(' ')
    .filter(Boolean)
    .map(arabicWordKey)
    .join(' ');
}

// Pronouns are folded only against a name that already exists for the same
// term, never on their own: أصولك folds onto أصول when both are in the run, and
// فرعي stays فرعي when nothing says فرع. This is the difference between "the
// same name in a possessive" and "a different word that ends the same way".
const AR_PRONOUNS = ['ها', 'هم', 'هن', 'كم', 'كن', 'نا', 'ي', 'ك', 'ه'];

// A conjunction is part of an إضافة the pages write in full (زوج مفتاح وقيمة
// against زوج المفتاح والقيمة) while the glossary keeps the bare headword. و and
// ف are also the first letter of ordinary words (فيزيائية, ورقية), so they are
// stripped only when what is left is already another name for the same term in
// the same run, never on their own.
function foldConjunction(key, known) {
  if (known.has(key)) return key;
  const words = key.split(' ');
  for (let i = 0; i < words.length; i += 1) {
    for (const conjunction of ['و', 'ف']) {
      const word = words[i];
      if (word.length - 1 < 4 || !word.startsWith(conjunction)) continue;
      const candidate = [...words.slice(0, i), word.slice(1), ...words.slice(i + 1)].join(' ');
      if (known.has(candidate)) return candidate;
    }
  }
  return key;
}

function foldPronoun(key, known) {
  const words = key.split(' ');
  const last = words[words.length - 1];
  for (const pronoun of AR_PRONOUNS) {
    if (last.length - pronoun.length < 3 || !last.endsWith(pronoun)) continue;
    // The word left behind goes back through the same normalisation: a
    // possessive on a plural (عناوينها) has to meet عناوين, which folds to the
    // same key as العناوين.
    const candidate = [...words.slice(0, -1), arabicWordKey(last.slice(0, -pronoun.length))].join(' ');
    if (known.has(candidate)) return candidate;
  }
  return key;
}

const KEEP_PLURAL = new Set([
  'news', 'series', 'species', 'means', 'physics', 'mathematics', 'economics',
  'ethics', 'analysis', 'basis', 'crisis', 'status', 'always', 'business', 'process',
]);

function englishWordKey(word) {
  let w = word.toLowerCase();
  // Possessive: prop's, props', users’.
  w = w.replace(/['’]s$/, '').replace(/s['’]$/, '');
  if (w.length <= 3 || KEEP_PLURAL.has(w)) return w;
  if (w.endsWith('ies') && w.length > 4) return `${w.slice(0, -3)}y`;
  if (w.endsWith('ss')) return w;
  if (/(ses|ches|shes|xes|zes)$/.test(w)) return w.slice(0, -2);
  if (w.endsWith('us') || w.endsWith('is')) return w;
  if (w.endsWith('s')) return w.slice(0, -1);
  return w;
}

// The term as the page wrote it, with number kept: `variant` and `variants` are
// two terms, because a course may legitimately name them differently.
function englishKey(text, keepArticle = false) {
  const words = text
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[-_/]+/g, ' ')
    .replace(/[^a-z0-9'.#+\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean)
    .map((word) => word.replace(/^['"`]+|['"`.,;:!?]+$/g, ''))
    .filter(Boolean);
  if (!keepArticle) {
    while (words.length > 1 && ['a', 'an', 'the'].includes(words[0])) words.shift();
  }
  return words.join(' ');
}

// The key used to look a page's term up in the glossary: the same, with the
// plural folded. This is what catches a page that glosses `instances` or
// `prop's` against entries written `instance` and `props`.
function matchKey(text) {
  return englishKey(text).split(' ').filter(Boolean).map(englishWordKey).join(' ');
}

const tidy = (text) => text.replace(/\s+/g, ' ').trim();

// ------------------------------------------------------------------ discovery

function listMarkdown(dir) {
  const out = [];
  const walk = (current) => {
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith('.md')) out.push(full);
    }
  };
  walk(dir);
  return out.sort();
}

function resolvePages(course) {
  if (flags.pages) {
    const dir = path.resolve(flags.pages);
    return { dir, files: fs.existsSync(dir) ? listMarkdown(dir) : [] };
  }
  for (const dir of [path.join(contentRoot, course), path.join(sourceRoot, `${course}-translations`)]) {
    if (!fs.existsSync(dir)) continue;
    const files = listMarkdown(dir);
    if (files.length) return { dir, files };
  }
  return { dir: path.join(contentRoot, course), files: [] };
}

function resolveGlossaryFiles(course) {
  if (flags.glossary) return [path.resolve(flags.glossary)];
  const canonical = path.join(contentRoot, course, 'glossary.json');
  if (fs.existsSync(canonical)) return [canonical];
  return fs
    .readdirSync(sourceRoot)
    .filter((name) => name.startsWith(`${course}-glossary`) && name.endsWith('.json'))
    .sort()
    .map((name) => path.join(sourceRoot, name));
}

function readGlossary(course) {
  const files = resolveGlossaryFiles(course);
  const entries = [];
  for (const file of files) {
    let data;
    try {
      data = JSON.parse(fs.readFileSync(file, 'utf8'));
    } catch (error) {
      throw new Error(`${path.relative(root, file)}: ${error.message}`);
    }
    for (const term of data.terms || []) {
      if (!term || typeof term.en !== 'string' || typeof term.ar !== 'string') continue;
      entries.push({ en: term.en, ar: term.ar, file: path.relative(root, file) });
    }
  }
  return { files: files.map((file) => path.relative(root, file)), entries };
}

// ------------------------------------------------------------------ extraction

// The closing parenthesis may be followed by the sentence's full stop inside the
// bold: **الصياغة (Syntax).**
const BOLD_GLOSS = /\*\*\s*([^*\n]{1,120}?)\s*\(\s*([^()\n]{1,120}?)\s*\)([.,؛:])?\s*\*\*/g;
// Italic is a gloss shape too: xv6 writes every pair as *العمليّة (process)*.
// Single asterisk and single underscore, matched after the bold spans and the
// inline code are taken out, so **bold** is not read a second time as italic.
// Unemphasised pairs in running prose: الحالة العامة (global state). frontend-
// architecture writes every term this way. Off by default, because a bare
// parenthetical in Arabic prose is often a translation aside rather than a term.
const AR_WORD = '[\\u0600-\\u06FF][\\u0600-\\u06FF\\u064B-\\u0652\\u0670\\u06D6-\\u06ED-]*';
// One to five Arabic words sitting immediately before the parenthesis, so the
// left half is the term and not the sentence it is in.
// A source path is not a term: /docs/concepts/client (العميل) is the page's own
// address, and every course imported from a docs site carries a heading like it.
const SOURCE_PATH = /^\/[a-z0-9][a-z0-9\-_.\/]*$/i;

const FILE_NAME = /\b[a-z0-9-]+\.(png|jpe?g|gif|webp|avif|svg|ico|mp4|mov|webm|pdf|zip|tar|gz|js|mjs|ts|tsx|jsx|json|css|html|md|py|go|rs|java|rb|sh|txt|csv|ya?ml|toml|lock|woff2?|ttf|eot)\b/i;

const PLAIN_PAIR = new RegExp(`(${AR_WORD}(?:\\s+${AR_WORD}){0,4})\\s*\\(\\s*([^()\\n]{2,60}?)\\s*\\)`, 'g');

const ITALIC_GLOSSES = [
  /(?<![*\w])\*([^*\n]{1,120}?)\*/g,
  /(?<![_\w])_([^_\n]{1,120}?)_(?!_)/g,
];
const HEADING = /^(#{1,6})\s+(.+?)\s*$/;

// A section number in front of a name is the section's, not the term's:
// ٢٢.٢.١ إيجاد تعاود and إيجاد تعاود are one name.
const ENUMERATION = /^[\u0660-\u0669\u06F0-\u06F9\d]+(?:\.[\u0660-\u0669\u06F0-\u06F9\d]+)*\.?\s*/;

// Heading chrome: the label a textbook puts in front of a structural heading.
// قسم 1.2 الاستلزامات and الاستلزامات are the same name, and Try it 1.3.1 is not a
// term at all. The shared list lives in scripts/heading-structure-patterns.json;
// until it lands, these are the labels the field reports named.
const BUILTIN_STRUCTURE = [
  'قسم فرعي', 'قسم', 'الفصل', 'فصل', 'التمرين', 'تمرين', 'التمارين', 'الأمثلة', 'مثال',
  'شكل', 'الجدول', 'جدول', 'تعريف', 'مبرهنة', 'نتيجة', 'ملاحظة', 'تحذير', 'نشاط', 'الخلاصة',
  'chapter', 'section', 'subsection', 'part', 'exercises', 'exercise', 'try it', 'theorem',
  'lemma', 'corollary', 'definition', 'example', 'examples', 'figure', 'table', 'axiom',
  'proof', 'note', 'warning', 'summary', 'review questions', 'programming exercise',
];

function loadStructurePatterns() {
  const file = path.join(root, 'scripts/heading-structure-patterns.json');
  if (!fs.existsSync(file)) return null;
  try {
    const data = JSON.parse(fs.readFileSync(file, 'utf8'));
    const list = Array.isArray(data) ? data : data.patterns;
    return Array.isArray(list) && list.length ? list.map((item) => (typeof item === 'string' ? item : item.pattern)) : null;
  } catch {
    return null;
  }
}

function stripChrome(text) {
  let out = text;
  const patterns = structurePatterns || BUILTIN_STRUCTURE;
  for (const pattern of patterns) {
    if (!pattern) continue;
    const source = pattern.startsWith('^') ? pattern : `^\\s*(?:${pattern})\\b`;
    try {
      out = out.replace(new RegExp(source, 'iu'), '').trim();
    } catch {
      // A pattern the shared file wrote badly must not stop the run.
    }
  }
  out = out.replace(ENUMERATION, '').trim();
  // A trailing full stop or colon belongs to the sentence, not the name.
  return out.replace(/[.:،؛!?]+$/u, '').trim();
}

function splitGloss(left, right, maxWords) {
  const first = stripChrome(tidy(left.replace(/[*_`]/g, '')));
  const second = stripChrome(tidy(right.replace(/[*_`]/g, '')));
  // A single letter is a variable in a formula, not a term, and a backslash
  // means a LaTeX fragment got caught.
  if (first.length < 2 || second.length < 2) return null;
  if (/\\/.test(first) || /\\/.test(second)) return null;
  if (!first || !second) return null;
  // A bold span holding a markdown link is a link whose text happens to be
  // Arabic, not a term pair: **[تضييق الأنواع](https://…)**. A bolded index
  // entry is the same thing, and neither half of a term is ever bracketed.
  if (/[\[\]]/.test(first) || /[\[\]]/.test(second)) return null;
  // A file name is not a term: an image alt text or a link target shows up in a
  // bold span and looks like a pair to everything downstream.
  if (FILE_NAME.test(first) || FILE_NAME.test(second)) return null;
  if (SOURCE_PATH.test(first) || SOURCE_PATH.test(second)) return null;
  if (/https?:|www\./.test(first) || /https?:|www\./.test(second)) return null;
  const clean = (text) => text.split(' ').length <= maxWords + 2;
  // English on one side, Arabic on the other, and nothing of the other script
  // in either half: a bold Arabic sentence with an English parenthesis is a
  // note, not a gloss. The standard puts the English first, but ocaml-cs3110 is
  // authored Arabic prose and writes the pair the other way round
  // (**الصياغة (Syntax).**), so both orders are a gloss site.
  if (LATIN.test(first) && !ARABIC.test(first) && ARABIC.test(second) && !LATIN.test(second)) {
    if (first.split(' ').length > maxWords || !clean(second)) return null;
    return { en: first, ar: second, order: 'english-first' };
  }
  if (ARABIC.test(first) && !LATIN.test(first) && LATIN.test(second) && !ARABIC.test(second)) {
    if (second.split(' ').length > maxWords || !clean(first)) return null;
    return { en: second, ar: first, order: 'arabic-first' };
  }
  return null;
}

function extractSites(files, maxWords, withHeadings, withPlain) {
  const sites = [];
  const stats = { boldSpans: 0, italicSpans: 0, headingSpans: 0, plainSpans: 0, colonSpans: 0 };
  for (const file of files) {
    const lines = fs.readFileSync(file, 'utf8').split('\n');
    let fenced = false;
    for (let i = 0; i < lines.length; i += 1) {
      let line = lines[i];
      if (/^\s*(```|~~~)/.test(line)) {
        fenced = !fenced;
        continue;
      }
      if (fenced) continue;
      const where = { file: path.relative(root, file), line: i + 1 };
      // Generated courses go through a markdown-to-HTML conversion, so a gloss
      // that is bold in the source arrives as <strong>. The same text has to be
      // read either way, or a converted course reports clean because nobody can
      // see it.
      const rendered = line
        .replace(/<(strong|b)\b[^>]*>/gi, '**')
        .replace(/<\/(strong|b)>/gi, '**')
        .replace(/<(em|i)\b[^>]*>/gi, '*')
        .replace(/<\/(em|i)>/gi, '*');
      if (rendered !== line) line = rendered;
      const heading = HEADING.exec(line);
      if (heading) {
        if (!withHeadings) continue;
        const paren = /^(.*?)\s*\(\s*([^()]+?)\s*\)\s*$/.exec(heading[2]);
        if (!paren) continue;
        // A numbered heading leads with its section number: 1.1.6 Conditional…
        const english = paren[1].replace(/^[\d.]+\s+/, '');
        stats.headingSpans += 1;
        const gloss = splitGloss(english, paren[2], maxWords);
        if (gloss) sites.push({ ...gloss, ...where, kind: 'heading' });
        continue;
      }
      BOLD_GLOSS.lastIndex = 0;
      let match;
      let rest = line;
      while ((match = BOLD_GLOSS.exec(line))) {
        stats.boldSpans += 1;
        const gloss = splitGloss(match[1], match[2], maxWords);
        if (!gloss) continue;
        // **concurrency (التزامن):** reads the same to a reader as the colon
        // outside the bold. Counted apart so the library can see how much of
        // itself is written that way.
        if (match[3] === ':') stats.colonSpans += 1;
        sites.push({ ...gloss, ...where, kind: 'prose', colon: match[3] === ':' });
      }
      // Everything the bold pass has already read, plus inline code, comes out
      // before italics are looked for.
      rest = line.replace(BOLD_GLOSS, ' ').replace(/`[^`\n]*`/g, ' ');
      let afterItalics = rest;
      for (const pattern of ITALIC_GLOSSES) {
        pattern.lastIndex = 0;
        let italics;
        while ((italics = pattern.exec(rest))) {
          stats.italicSpans += 1;
          const paren = /^(.*?)\s*\(\s*([^()]+?)\s*\)\s*$/.exec(italics[1]);
          if (!paren) continue;
          const gloss = splitGloss(paren[1], paren[2], maxWords);
          if (gloss) sites.push({ ...gloss, ...where, kind: 'italic' });
        }
        afterItalics = afterItalics.replace(pattern, ' ');
      }
      if (!withPlain) continue;
      PLAIN_PAIR.lastIndex = 0;
      let plain;
      while ((plain = PLAIN_PAIR.exec(afterItalics))) {
        stats.plainSpans += 1;
        const gloss = splitGloss(plain[1], plain[2], maxWords);
        if (gloss) sites.push({ ...gloss, ...where, kind: 'plain' });
      }
    }
  }
  return { sites, stats };
}

// ------------------------------------------------------------------- analysis

// Groups records by a key, then folds a name onto an existing name for the same
// term when the only difference is a pronoun suffix. The raw form kept for a
// name is the one that occurs most often, so the report shows what the pages
// mostly write.
function groupNames(records, termOf, arabicOf, whereOf) {
  const raw = new Map();
  for (const record of records) {
    const term = termOf(record);
    if (!term) continue;
    if (!raw.has(term)) raw.set(term, new Map());
    const name = arabicKey(arabicOf(record));
    if (!name) continue;
    const bucket = raw.get(term);
    if (!bucket.has(name)) bucket.set(name, { count: 0, raws: new Map(), sites: [] });
    const entry = bucket.get(name);
    entry.count += 1;
    const form = tidy(arabicOf(record));
    entry.raws.set(form, (entry.raws.get(form) || 0) + 1);
    if (whereOf) entry.sites.push(whereOf(record));
  }

  const groups = new Map();
  for (const [term, bucket] of raw) {
    const known = new Set(bucket.keys());
    const folded = new Map();
    for (const [name, entry] of bucket) {
      const target = foldConjunction(foldPronoun(name, known), known);
      if (!folded.has(target)) folded.set(target, { count: 0, raws: new Map(), sites: [] });
      const into = folded.get(target);
      into.count += entry.count;
      into.sites.push(...entry.sites);
      for (const [form, count] of entry.raws) into.raws.set(form, (into.raws.get(form) || 0) + count);
    }
    const names = [...folded.entries()]
      .map(([key, value]) => ({
        key,
        raw: [...value.raws.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'ar'))[0][0],
        count: value.count,
        sites: value.sites,
      }))
      .sort((a, b) => b.count - a.count || a.raw.localeCompare(b.raw, 'ar'));
    groups.set(term, names);
  }
  return groups;
}

function analyse(course) {
  const { dir: pagesDir, files } = resolvePages(course);
  const glossary = readGlossary(course);
  if (!files.length) throw new Error(`no pages found for ${course}`);

  const { sites, stats } = extractSites(files, flags.maxWords, flags.headings, flags.plain);

  // 1. The glossary against itself. Two entries for one English term under two
  // Arabic names is the conflict; two entries that say the same thing in another
  // form (with or without the article) is housekeeping, counted apart.
  const glossaryGroups = groupNames(glossary.entries, (entry) => englishKey(entry.en, true), (entry) => entry.ar);
  const glossaryConflicts = [];
  const glossaryRepeats = [];
  for (const [en, names] of glossaryGroups) {
    const entries = names.reduce((n, name) => n + name.count, 0);
    if (names.length > 1) glossaryConflicts.push({ en, names });
    else if (entries > 1) glossaryRepeats.push({ en, ar: names[0].raw, entries });
  }

  // 2. The pages against each other.
  const pageGroups = groupNames(
    sites,
    (site) => englishKey(site.en),
    (site) => site.ar,
    (site) => ({ file: site.file, line: site.line, raw: tidy(site.ar), kind: site.kind }),
  );
  const pageVariants = [];
  for (const [en, names] of pageGroups) {
    if (names.length > 1) pageVariants.push({ en, names });
  }

  // 3. The pages against the glossary.
  const byMatchKey = new Map();
  const exactKeys = new Set();
  for (const entry of glossary.entries) {
    const key = matchKey(entry.en);
    if (!byMatchKey.has(key)) byMatchKey.set(key, []);
    byMatchKey.get(key).push(entry);
    exactKeys.add(englishKey(entry.en));
  }
  const drift = [];
  const numberForms = [];
  const glossed = new Set();
  for (const [en, names] of pageGroups) {
    const entries = byMatchKey.get(matchKey(en));
    if (!entries) continue;
    glossed.add(matchKey(en));
    const entryNames = new Set(entries.map((entry) => arabicKey(entry.ar)));
    const strays = names.filter((name) => !entryNames.has(foldConjunction(foldPronoun(name.key, entryNames), entryNames)));
    if (!strays.length) continue;
    const row = {
      en,
      entry: [...new Set(entries.map((entry) => entry.ar))],
      entryKeys: [...new Set(entries.map((entry) => arabicKey(entry.ar)))],
      names: strays,
    };
    // A page that writes the entry's term in the other number is answering a
    // different question: سلاسل الاستعلام for `query strings` does not disagree
    // with the entry `query string = سلسلة استعلام`.
    if (exactKeys.has(englishKey(en))) drift.push(row);
    else numberForms.push(row);
  }
  const unglossed = [];
  for (const [en, names] of pageGroups) {
    if (glossed.has(matchKey(en)) || byMatchKey.has(matchKey(en))) continue;
    unglossed.push({ en, names });
  }

  const siteCount = (row) => row.names.reduce((n, name) => n + name.count, 0);
  const bySize = (a, b) => b.names.length - a.names.length || siteCount(b) - siteCount(a);
  pageVariants.sort(bySize);
  glossaryConflicts.sort(bySize);
  drift.sort(bySize);
  numberForms.sort(bySize);
  unglossed.sort(bySize);

  return {
    course,
    pagesDir: path.relative(root, pagesDir),
    pages: files.length,
    glossaryFiles: glossary.files,
    glossaryTerms: glossary.entries.length,
    glossSites: sites.length,
    spanStats: stats,
    proseSites: sites.filter((site) => site.kind === 'prose').length,
    italicSites: sites.filter((site) => site.kind === 'italic').length,
    plainSites: sites.filter((site) => site.kind === 'plain').length,
    colonSites: sites.filter((site) => site.colon).length,
    headingSites: sites.filter((site) => site.kind === 'heading').length,
    arabicFirstSites: sites.filter((site) => site.order === 'arabic-first').length,
    glossaryConflicts,
    glossaryRepeats,
    pageVariants,
    variantSites: pageVariants.reduce((n, row) => n + siteCount(row), 0),
    drift,
    driftSites: drift.reduce((n, row) => n + siteCount(row), 0),
    numberForms,
    numberSites: numberForms.reduce((n, row) => n + siteCount(row), 0),
    unglossed,
    conflict: glossaryConflicts.length > 0 || pageVariants.length > 0,
  };
}

// -------------------------------------------------------------------- printing

function printNames(names, withSites) {
  for (const name of names) {
    console.log(`   ${String(name.count).padStart(3)}x  ${name.raw}`);
    if (withSites) {
      const where = name.sites.map((site) => `${site.file}:${site.line}`).join(', ');
      console.log(`         ${where}`);
    }
  }
}

function printRows(title, rows, limit, withSites, withEntry) {
  if (!rows.length) return;
  console.log(`\n${title}`);
  for (const row of rows.slice(0, limit)) {
    const entry = withEntry && row.entry ? `  [glossary: ${row.entry.join(' | ')}]` : '';
    console.log(`\n${row.en}${entry}`);
    printNames(row.names, withSites);
  }
  if (rows.length > limit) console.log(`\n... ${rows.length - limit} more`);
}

function printReport(result) {
  console.log(`${result.course}: ${result.pages} pages in ${result.pagesDir}/, ${result.glossSites} gloss sites`
    + ` (${result.proseSites} bold, ${result.italicSites} italic, ${result.plainSites} plain,`
    + ` ${result.headingSites} heading, ${result.arabicFirstSites} written Arabic-first,`
    + ` ${result.colonSites} with the colon inside the bold)`);
  console.log(result.glossaryTerms
    ? `glossary: ${result.glossaryTerms} terms from ${result.glossaryFiles.join(', ')}`
    : 'glossary: none found, so only the page variants are checked (a course with no glossary has nothing to drift from yet)');
  console.log(`glossary terms with 2+ names: ${result.glossaryConflicts.length} (plus ${result.glossaryRepeats.length} entered more than once with the same name)`);
  console.log(`english terms with 2+ arabic names on the pages: ${result.pageVariants.length} (${result.variantSites} sites)`);
  if (result.glossaryTerms) console.log(`gloss sites that disagree with their glossary entry: ${result.driftSites} in ${result.drift.length} terms`);
  if (result.glossaryTerms) console.log(`  (plus ${result.numberSites} sites in ${result.numberForms.length} terms that write the entry's term in the other number, reported apart)`);

  printRows('GLOSSARY CONFLICTS: one term, two names', result.glossaryConflicts, flags.limit, false, false);
  printRows('PAGE VARIANTS: one term, two names', result.pageVariants, flags.limit, flags.raw, true);
  printRows('DRIFT: the pages name it something the glossary does not', result.drift, result.drift.length, true, true);
  printRows('NUMBER FORMS: the entry\'s term written in the other number', result.numberForms, flags.limit, flags.raw, true);

  if (result.glossaryTerms && result.unglossed.length) {
    console.log(`\nNOT IN THE GLOSSARY: ${result.unglossed.length} glossed terms have no entry (a gap, not a conflict)`);
    if (flags.raw) {
      for (const row of result.unglossed.slice(0, flags.limit)) {
        console.log(`   ${row.en}: ${row.names.map((name) => `${name.raw} ${name.count}x`).join(' / ')}`);
      }
    }
  }
}

// ------------------------------------------------------------------------ main

function courseNames() {
  return fs
    .readdirSync(contentRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .filter((name) => {
      try {
        return listMarkdown(path.join(contentRoot, name)).length > 0;
      } catch {
        return false;
      }
    })
    .sort();
}

try {
  if (flags.all) {
    // Headings count here even though they are off for a single course: nearly
    // every gloss in tanstack-form, tanstack-router and better-auth is a
    // heading, and a library-wide table that reads those as zero is worse than
    // no table.
    const headingsForced = !flags.headings;
    flags.headings = true;
    const summary = [];
    for (const course of courseNames()) {
      try {
        summary.push(analyse(course));
      } catch (error) {
        summary.push({ course, error: error.message });
      }
    }
    if (flags.json) {
      console.log(JSON.stringify(summary, null, 2));
    } else {
      const pad = (value, width) => String(value).padStart(width);
      console.log(`${'course'.padEnd(24)}${pad('pages', 6)}${pad('glosses', 9)}${pad('terms', 7)}${pad('sites', 7)}${pad('drift', 7)}${pad('glossary', 10)}`);
      for (const row of summary) {
        if (row.error) {
          console.log(`${row.course.padEnd(24)} skipped: ${row.error}`);
          continue;
        }
        // A zero that means "I could not look" and a zero that means "I looked
        // and it is clean" must not print the same.
        const seen = row.glossSites > 0 ? row.glossSites : 'unseen';
        console.log(
          row.course.padEnd(24)
          + pad(row.pages, 6)
          + pad(seen, 9)
          + pad(row.pageVariants.length, 7)
          + pad(row.variantSites, 7)
          + pad(row.driftSites, 7)
          + pad(row.glossaryConflicts.length, 10),
        );
      }
      console.log('\nterms and sites: one English term under two Arabic names. drift: gloss sites that'
        + ' disagree with their entry. glossary: terms entered twice under two names.');
      console.log('unseen in the glosses column means no gloss site was found at all, so the course may'
        + ' be untranslated, or its pairs may be in a shape this tool does not read.');
      if (headingsForced) console.log('Headings are included in this table (--all implies --headings).');
    }
    const failed = summary.filter((row) => !row.error && row.conflict);
    const broken = summary.filter((row) => row.error);
    if (failed.length) console.error(`\n${failed.length} course(s) with one term under two names: ${failed.map((row) => row.course).join(', ')}`);
    if (broken.length) console.error(`${broken.length} course(s) could not be checked: ${broken.map((row) => row.course).join(', ')}`);
    process.exitCode = failed.length || broken.length ? 1 : 0;
  } else {
    const result = analyse(positional[0]);
    if (flags.json) console.log(JSON.stringify(result, null, 2));
    else printReport(result);
    if (!result.glossSites) {
      const st = result.spanStats || { boldSpans: 0, italicSpans: 0, headingSpans: 0 };
      const spans = st.boldSpans + st.italicSpans + st.headingSpans + st.plainSpans;
      const shapes = [
        `${st.boldSpans} bold`,
        `${st.italicSpans} italic`,
        `${st.plainSpans} plain`,
        flags.headings ? `${st.headingSpans} heading` : 'headings not read (--headings adds them)',
      ].join(', ');
      console.error(`\nno gloss sites in ${result.pages} page(s) under ${result.pagesDir}/.`
        + ` Read: ${result.pages} file(s), ${spans} emphasised span(s) (${shapes}).`);
      console.error(spans === 0
        ? '  There is no bold, italic or plain parenthetical here, so this course has no glosses in the shapes'
          + ' the tool reads: it is untranslated, or it pairs the terms some other way.'
        : '  Spans were found but none carried an english/arabic pair in parentheses. The pairs may be'
          + ' written differently, or every candidate may have been a link, a bracket, or longer than'
          + ' the word limit.'
          + (flags.plain ? '' : ' Unemphasised pairs are not read without --plain, and a course that'
            + ' glosses in plain prose (المصادقة (authentication)) reads as zero without it: try'
            + ' --plain before treating this as a failure.'));
      // Zero marked gloss sites is a statement about the course's shape, not a
      // failed check, so it is not an error exit.
      process.exitCode = 0;
    } else {
      process.exitCode = result.conflict || (flags.strict && result.driftSites > 0) ? 1 : 0;
    }
  }
} catch (error) {
  console.error(`${positional[0] || ''}: ${error.message}`);
  process.exitCode = 2;
}
