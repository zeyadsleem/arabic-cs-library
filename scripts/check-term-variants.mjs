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
import { loadSenseSplits, splitCovers } from './lib/gloss-shapes.mjs';
import { englishPhraseKey, englishMatchKey } from './lib/english-fold.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const contentRoot = path.join(root, 'content');
const sourceRoot = path.join(root, 'content-src');

const ARABIC = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
const LATIN = /[A-Za-z]/;

function usage(message) {
  if (message) console.error(message + '\n');
  console.error(`Usage: node scripts/check-term-variants.mjs <course> [--raw] [--headings] [--strict] [--json] [--baseline <file>]
                                      node scripts/check-term-variants.mjs --all [--json] [--baseline <file>] [--update-baseline]
                                      [--glossary <file>] [--pages <dir>]
                                      [--max-words N] [--limit N]
       node scripts/check-term-variants.mjs --all [--json]`);
  process.exit(2);
}

const flags = {
  raw: false,
  strict: false,
  baseline: path.join(root, 'scripts/term-baseline.json'),
  updateBaseline: false,
  json: false,
  all: false,
  headings: false,
  glossary: null,
  pages: null,
  maxWords: 5,
  limit: 20,
};
const positional = [];
{
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === '--raw') flags.raw = true;
    else if (arg === '--strict') flags.strict = true;
    else if (arg === '--baseline') flags.baseline = path.resolve(args[++i]);
    else if (arg === '--update-baseline') flags.updateBaseline = true;
    else if (arg === '--json') flags.json = true;
    else if (arg === '--all') flags.all = true;
    else if (arg === '--headings') flags.headings = true;
    else if (arg === '--glossary') flags.glossary = args[++i];
    else if (arg === '--pages') flags.pages = args[++i];
    else if (arg === '--max-words') flags.maxWords = Number(args[++i]);
    else if (arg === '--limit') flags.limit = Number(args[++i]);
    else if (arg.startsWith('-')) usage(`Unknown option ${arg}`);
    else positional.push(arg);
  }
}
if (!flags.all && positional.length !== 1) usage('Give one course name, or --all.');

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
  // A tanwin is also written after its alif rather than on the letter before it
  // (نصّاً, عدداً). The alif then arrives before the flag is set, so the word
  // keyed as نصا against the row's نص and the case ending read as drift. A case
  // ending is a case ending in either order, and the alif goes with it.
  if (tanwin && out.endsWith('ا')) out = out.slice(0, -1);
  return out
    // A slash joins two names rather than separating them: base/bounds,
    // التعليمة الواحدة/الخيوط المتعددة. Read as one token, the article on the
    // second half is never stripped and the pair drifts from its own row.
    .replace(/[،؛.,:!?()"'«»\[\]{}\/|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Longest first: وال before ال. Only the article and the clitics that carry it:
// a single ب or ك is also the first letter of ordinary words (بيئة, كائنات), so
// stripping it would fold names that only look alike.
const AR_PREFIXES = ['وال', 'فال', 'بال', 'كال', 'لل', 'ال'];

function arabicWordKey(word) {
  let w = word;
  // The article is stripped twice, as the shared key in
  // scripts/lib/gloss-shapes.mjs does. Normalising folds آ to ا, so الآلية
  // becomes الاليه and one strip leaves اليه, which still reads as an article.
  // Without the second pass the page form الآلية keys as اليه while the row's
  // آلية keys as يه, and two spellings of one name report as drift.
  for (let pass = 0; pass < 2; pass += 1) {
    let stripped = false;
    for (const prefix of AR_PREFIXES) {
      // The bare article is stripped down to two letters, because الصف is a
      // three-letter word; the longer clitics need three left behind.
      const floor = prefix === 'ال' ? 2 : 3;
      if (w.length - prefix.length >= floor && w.startsWith(prefix)) {
        w = w.slice(prefix.length);
        stripped = true;
        break;
      }
    }
    if (!stripped) break;
  }
  // Sound plurals: the feminine -ات (سجلات / سجل) and the masculine -ون / -ين
  // (متغيّرون / متغيّر). Broken plurals (أدوات / أداة, وكلاء / وكيل) are a
  // different word and are not folded; the docs say so.
  if (w.length - 2 >= 3 && w.endsWith('ات')) w = w.slice(0, -2);
  else if (w.length - 2 >= 3 && (w.endsWith('ون') || w.endsWith('ين'))) w = w.slice(0, -2);
  // A trailing alif is a case ending (أصولاً), not part of the name.
  if (w.length > 3 && w.endsWith('ا')) w = w.slice(0, -1);
  // A pronoun hanging off a preposition belongs to the sentence, not to the
  // name: معامَل عليها, المُعامَلين عليهما and المعامَل عليه are one term, and
  // whether the sentence needs a feminine plural or a dual is the sentence's
  // business. The preposition stays and the clitic goes, so the three meet.
  const AR_PREPOSITIONS = ['علي', 'في', 'من', 'الي', 'عن', 'ل', 'ب'];
  const AR_CLITICS = ['هما', 'هم', 'هن', 'ها', 'كم', 'كن', 'نا', 'ه', 'ك', 'ي'];
  for (const preposition of AR_PREPOSITIONS) {
    if (!w.startsWith(preposition)) continue;
    if (AR_CLITICS.includes(w.slice(preposition.length))) {
      w = preposition;
      break;
    }
  }
  return w;
}

function arabicKey(text) {
  return normalizeArabic(text)
    .split(' ')
    .filter(Boolean)
    .map(arabicWordKey)
    .join(' ');
}

// A dual is the same name in the other grammatical number, not a second name
// (docs/term-variants.md). It is read before the plural strip, because that
// strip eats the dual's own ending: الدالتين keys as دالت against داله.
const AR_DUAL_SUFFIXES = ['تان', 'تين', 'تا', 'تي'];

function isDualForm(text) {
  return normalizeArabic(text)
    .split(' ')
    .some((word) => {
      const bare = word.replace(/^(وال|فال|بال|كال|لل|ال)/, '');
      // The short endings need a longer word: بيتا (beta) is not a dual.
      return bare.length >= 5 && AR_DUAL_SUFFIXES.some((suffix) => bare.endsWith(suffix));
    });
}

// Pronouns are folded only against a name that already exists for the same
// term, never on their own: أصولك folds onto أصول when both are in the run, and
// فرعي stays فرعي when nothing says فرع. This is the difference between "the
// same name in a possessive" and "a different word that ends the same way".
const AR_PRONOUNS = ['ها', 'هم', 'هن', 'كم', 'كن', 'نا', 'ي', 'ك', 'ه'];

// A conjunction joins two names into one: قاعدة وحدود is قاعدة حدود with its و,
// and التقسيم والتغلب is تقسيم تغلب. It is folded only against a name that
// already exists for the same term, and never on the first word: وحدات and
// وصول begin with a و of their own, and a first word has nothing before it to
// be conjoined to. Without that guard the strip manufactured drift on
// اختبار الوحدات and turned the mac sense split into a variant.
function foldConjunction(key, known) {
  const words = key.split(' ');
  for (let index = 1; index < words.length; index += 1) {
    if (words[index].length < 4 || !words[index].startsWith('و')) continue;
    const candidate = [...words.slice(0, index), words[index].slice(1), ...words.slice(index + 1)].join(' ');
    if (known.has(candidate)) return candidate;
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

// The English folds live in scripts/lib/english-fold.mjs, shared with
// check-term-collisions. Two gates that fold English differently manufacture
// collisions out of their own rules: the collision gate reported a term against
// its own plural for months because of it.
const englishKey = englishPhraseKey;
const matchKey = englishMatchKey;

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
const BOLD_GLOSS = /\*\*\s*([^*\n]{1,120}?)\s*\(\s*([^()\n]{1,120}?)\s*\)[.,؛]?\s*\*\*/g;
// Italic is a gloss shape too: xv6 writes every pair as *العمليّة (process)*.
// Single asterisk and single underscore, matched after the bold spans and the
// inline code are taken out, so **bold** is not read a second time as italic.
const ITALIC_GLOSSES = [
  /(?<![*\w])\*([^*\n]{1,120}?)\*/g,
  /(?<![_\w])_([^_\n]{1,120}?)_(?!_)/g,
];
const HEADING = /^(#{1,6})\s+(.+?)\s*$/;

function splitGloss(left, right, maxWords) {
  const first = tidy(left.replace(/[*_`]/g, ''));
  const second = tidy(right.replace(/[*_`]/g, ''));
  if (!first || !second) return null;
  // Bold prose emphasis around a LaTeX variable is not a term pair:
  // **الحالة \(k\).** arrives as the two halves `الحالة \` and `k\`, and
  // **C (الالتزام)** is a single letter on the Latin side. A backslash means a
  // fragment of mathematics, and a Latin half that is one letter is a variable,
  // so neither names anything. Dropped here rather than renamed on the page.
  if (/\\/.test(first) || /\\/.test(second)) return null;
  const latinLetters = (text) => text.replace(/[^A-Za-z]/g, '');
  if (!ARABIC.test(first) && latinLetters(first).length === 1) return null;
  if (!ARABIC.test(second) && latinLetters(second).length === 1) return null;
  // A bold span holding a markdown link is a link whose text happens to be
  // Arabic, not a term pair: **[تضييق الأنواع](https://…)**.
  if (/\]\(|https?:|www\./.test(first) || /\]\(|https?:|www\./.test(second)) return null;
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

function extractSites(files, maxWords, withHeadings) {
  const sites = [];
  for (const file of files) {
    const lines = fs.readFileSync(file, 'utf8').split('\n');
    let fenced = false;
    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i];
      if (/^\s*(```|~~~)/.test(line)) {
        fenced = !fenced;
        continue;
      }
      if (fenced) continue;
      const where = { file: path.relative(root, file), line: i + 1 };
      const heading = HEADING.exec(line);
      if (heading) {
        if (!withHeadings) continue;
        const paren = /^(.*?)\s*\(\s*([^()]+?)\s*\)\s*$/.exec(heading[2]);
        if (!paren) continue;
        // A numbered heading leads with its section number: 1.1.6 Conditional…
        const english = paren[1].replace(/^[\d.]+\s+/, '');
        const gloss = splitGloss(english, paren[2], maxWords);
        if (gloss) sites.push({ ...gloss, ...where, kind: 'heading', dual: isDualForm(gloss.ar) });
        continue;
      }
      BOLD_GLOSS.lastIndex = 0;
      let match;
      let rest = line;
      while ((match = BOLD_GLOSS.exec(line))) {
        const gloss = splitGloss(match[1], match[2], maxWords);
        if (gloss) sites.push({ ...gloss, ...where, kind: 'prose', dual: isDualForm(gloss.ar) });
      }
      // Everything the bold pass has already read, plus inline code, comes out
      // before italics are looked for.
      rest = line.replace(BOLD_GLOSS, ' ').replace(/`[^`\n]*`/g, ' ');
      for (const pattern of ITALIC_GLOSSES) {
        pattern.lastIndex = 0;
        let italics;
        while ((italics = pattern.exec(rest))) {
          const paren = /^(.*?)\s*\(\s*([^()]+?)\s*\)\s*$/.exec(italics[1]);
          if (!paren) continue;
          const gloss = splitGloss(paren[1], paren[2], maxWords);
          if (gloss) sites.push({ ...gloss, ...where, kind: 'italic', dual: isDualForm(gloss.ar) });
        }
      }
    }
  }
  return sites;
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
    if (!bucket.has(name)) bucket.set(name, { count: 0, raws: new Map(), formSites: new Map(), sites: [] });
    const entry = bucket.get(name);
    entry.count += 1;
    const form = tidy(arabicOf(record));
    entry.raws.set(form, (entry.raws.get(form) || 0) + 1);
    if (!entry.formSites.has(form)) entry.formSites.set(form, []);
    if (whereOf) {
      const where = whereOf(record);
      entry.sites.push(where);
      entry.formSites.get(form).push(where);
    }
  }

  const groups = new Map();
  for (const [term, bucket] of raw) {
    const known = new Set(bucket.keys());
    const folded = new Map();
    for (const [name, entry] of bucket) {
      const target = foldPronoun(foldConjunction(name, known), known);
      if (!folded.has(target)) folded.set(target, { count: 0, raws: new Map(), formSites: new Map(), sites: [] });
      const into = folded.get(target);
      into.count += entry.count;
      into.sites.push(...entry.sites);
      for (const [form, count] of entry.raws) into.raws.set(form, (into.raws.get(form) || 0) + count);
      for (const [form, where] of entry.formSites) {
        if (!into.formSites.has(form)) into.formSites.set(form, []);
        into.formSites.get(form).push(...where);
      }
    }
    // One folded name can be written in several spellings: diacritics, a hamza
    // form, a pronoun suffix. Keeping only the commonest spelling and its total
    // hid the others inside a count, so the report printed a stray as part of a
    // majority it did not belong to. Every distinct spelling keeps its own count
    // and its own sites.
    const names = [...folded.entries()]
      .map(([key, value]) => {
        const forms = [...value.raws.entries()]
          .map(([form, count]) => ({ raw: form, count, sites: value.formSites.get(form) || [] }))
          .sort((a, b) => b.count - a.count || a.raw.localeCompare(b.raw, 'ar'));
        return {
          key,
          raw: forms[0] ? forms[0].raw : '',
          count: value.count,
          sites: value.sites,
          forms,
          // Only a name every one of whose sites writes the dual is a dual: a
          // name that appears in both numbers is not settled by a suffix.
          dual: value.sites.length > 0 && value.sites.every((site) => site.dual),
        };
      })
      .sort((a, b) => b.count - a.count || a.raw.localeCompare(b.raw, 'ar'));
    groups.set(term, names);
  }
  return groups;
}

function analyse(course) {
  const { dir: pagesDir, files } = resolvePages(course);
  const glossary = readGlossary(course);
  if (!files.length) throw new Error(`no pages found for ${course}`);

  const sites = extractSites(files, flags.maxWords, flags.headings);

  // A term whose two Arabic names are two settled senses is not a variant. The
  // table lives in docs/term-variants.md and is read here, so the doc and the
  // tool cannot disagree.
  const splitByTerm = new Map(loadSenseSplits(root).map((split) => [matchKey(split.en), split]));
  const splitRows = [];
  const settled = (en, names) => {
    const split = splitByTerm.get(matchKey(en));
    if (!splitCovers(split, names.map((name) => name.key))) return null;
    if (!splitRows.some((row) => row.en === en)) splitRows.push({ en, names, split });
    return split;
  };

  // 1. The glossary against itself. Two entries for one English term under two
  // Arabic names is the conflict; two entries that say the same thing in another
  // form (with or without the article) is housekeeping, counted apart.
  const glossaryGroups = groupNames(glossary.entries, (entry) => englishKey(entry.en, true), (entry) => entry.ar);
  const glossaryConflicts = [];
  const glossaryRepeats = [];
  for (const [en, names] of glossaryGroups) {
    const entries = names.reduce((n, name) => n + name.count, 0);
    if (names.length > 1 && !settled(en, names)) glossaryConflicts.push({ en, names });
    else if (entries > 1) glossaryRepeats.push({ en, ar: names[0].raw, entries });
  }

  // 2. The pages against each other.
  const pageGroups = groupNames(
    sites,
    (site) => englishKey(site.en),
    (site) => site.ar,
    (site) => ({ file: site.file, line: site.line, raw: tidy(site.ar), kind: site.kind, dual: site.dual }),
  );
  const pageVariants = [];
  const dualForms = [];
  for (const [en, names] of pageGroups) {
    if (names.length <= 1 || settled(en, names)) continue;
    const dual = names.filter((name) => name.dual);
    const rest = names.filter((name) => !name.dual);
    // A dual beside a plural or a singular is one name in another number. It
    // says nothing about which name the pages agree on, so it is not a variant;
    // it is listed apart with its own sites.
    if (dual.length && rest.length) dualForms.push({ en, names: dual });
    if (rest.length > 1) pageVariants.push({ en, names: rest });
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
    // The conjunction is on either side: the page may write القاعدة والحدود
    // against the row قاعدة وحدود, or the row may carry it against a bare page.
    // The row's own name is folded only against a name this term actually has.
    const knownForEntry = new Set([...entryNames, ...names.map((name) => name.key)]);
    const entryKeys = new Set(entryNames);
    for (const key of entryNames) entryKeys.add(foldConjunction(key, knownForEntry));
    const split = splitByTerm.get(matchKey(en));
    const strays = names.filter((name) => !entryKeys.has(foldConjunction(foldPronoun(name.key, entryKeys), entryKeys))
      && !(split && split.keys.has(name.key)));
    if (!strays.length) continue;
    const strayDual = strays.filter((name) => name.dual);
    const strayOther = strays.filter((name) => !name.dual);
    if (strayDual.length) dualForms.push({ en, entry: [...new Set(entries.map((entry) => entry.ar))], names: strayDual });
    if (!strayOther.length) continue;
    const row = {
      en,
      entry: [...new Set(entries.map((entry) => entry.ar))],
      names: strayOther,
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
  // A dual reaches this list twice: once from the page-variant group and once
  // from the drift group, which is the same site read two ways.
  const seenDual = new Set();
  const uniqueDual = dualForms.filter((row) => {
    const id = `${row.en}|${row.names.map((name) => name.raw).join('|')}`;
    if (seenDual.has(id)) return false;
    seenDual.add(id);
    return true;
  });
  dualForms.length = 0;
  dualForms.push(...uniqueDual);
  dualForms.sort(bySize);
  unglossed.sort(bySize);

  return {
    course,
    pagesDir: path.relative(root, pagesDir),
    pages: files.length,
    glossaryFiles: glossary.files,
    glossaryTerms: glossary.entries.length,
    glossSites: sites.length,
    proseSites: sites.filter((site) => site.kind === 'prose').length,
    italicSites: sites.filter((site) => site.kind === 'italic').length,
    headingSites: sites.filter((site) => site.kind === 'heading').length,
    arabicFirstSites: sites.filter((site) => site.order === 'arabic-first').length,
    glossaryConflicts,
    glossaryRepeats,
    pageVariants,
    senseSplits: splitRows,
    variantSites: pageVariants.reduce((n, row) => n + siteCount(row), 0),
    drift,
    driftSites: drift.reduce((n, row) => n + siteCount(row), 0),
    numberForms,
    numberSites: numberForms.reduce((n, row) => n + siteCount(row), 0),
    dualForms,
    dualSites: dualForms.reduce((n, row) => n + siteCount(row), 0),
    unglossed,
    conflict: glossaryConflicts.length > 0 || pageVariants.length > 0,
  };
}

// -------------------------------------------------------------------- printing

function printNames(names, withSites) {
  for (const name of names) {
    // Every distinct spelling is its own line with its own count. A name that
    // folded several spellings together used to print one of them with the total,
    // which read as one spelling written N times.
    const forms = name.forms && name.forms.length ? name.forms : [{ raw: name.raw, count: name.count, sites: name.sites || [] }];
    for (const form of forms) {
      console.log(`   ${String(form.count).padStart(3)}x  ${form.raw}`);
      if (withSites) {
        const where = form.sites.map((site) => `${site.file}:${site.line}`).join(', ');
        console.log(`         ${where}`);
      }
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
    + ` (${result.proseSites} bold, ${result.italicSites} italic, ${result.headingSites} heading,`
    + ` ${result.arabicFirstSites} written Arabic-first)`);
  console.log(result.glossaryTerms
    ? `glossary: ${result.glossaryTerms} terms from ${result.glossaryFiles.join(', ')}`
    : 'glossary: none found, so only the page variants are checked (a course with no glossary has nothing to drift from yet)');
  console.log(`glossary terms with 2+ names: ${result.glossaryConflicts.length} (plus ${result.glossaryRepeats.length} entered more than once with the same name)`);
  // A lower bound, and the line says so: only gloss-shaped sites are counted
  // (bold, italic, heading, written Arabic-first). A term that also appears in
  // running prose, which most do, has sites this check never sees, so a bare
  // count here has been read as a total and planned against as one.
  console.log(`english terms with 2+ arabic names on the pages: at least ${result.pageVariants.length} (${result.variantSites} sites; gloss sites only, prose not counted)`);
  if (result.glossaryTerms) console.log(`gloss sites that disagree with their glossary entry: ${result.driftSites} in ${result.drift.length} terms`);
  if (result.glossaryTerms) console.log(`  (plus ${result.numberSites} sites in ${result.numberForms.length} terms that write the entry's term in the other number, reported apart)`);
  if (result.dualSites) console.log(`  (plus ${result.dualSites} sites in ${result.dualForms.length} terms written in the dual, the same name in another number, reported apart)`);

  if (result.senseSplits.length) {
    console.log(`\nSENSES THAT SPLIT: ${result.senseSplits.length} term(s) with two names by decision (docs/term-variants.md)`);
    for (const row of result.senseSplits) {
      const senses = row.split.senses.map((sense) => `${sense.ar} (${sense.sense})`).join('  /  ');
      console.log(`   ${row.en}: ${senses}`);
      if (flags.raw) for (const name of row.names) console.log(`      ${String(name.count).padStart(3)}x  ${name.raw}`);
    }
  }
  printRows('GLOSSARY CONFLICTS: one term, two names', result.glossaryConflicts, flags.limit, false, false);
  printRows('PAGE VARIANTS: one term, two names', result.pageVariants, flags.limit, flags.raw, true);
  printRows('DRIFT: the pages name it something the glossary does not', result.drift, flags.limit, true, true);
  printRows('NUMBER FORMS: the entry\'s term written in the other number', result.numberForms, flags.limit, flags.raw, true);
  printRows('DUAL FORMS: the same name in the other number, not a second name', result.dualForms, flags.limit, true, true);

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
  // A committed baseline, the way the collision gate carries its records: a course
  // may not grow past the counts in this file, and a course that is not in it starts
  // at zero. Without a file the run is what it always was, a report.
  function readBaseline() {
    try {
      return JSON.parse(fs.readFileSync(flags.baseline, 'utf8'));
    } catch {
      return null;
    }
  }
  function baselineCounts(summary) {
    const courses = {};
    for (const row of summary) {
      if (row.error) continue;
      courses[row.course] = { driftSites: row.driftSites, numberSites: row.numberSites };
    }
    return { note: 'per-course counts the term gate allows; a course that grows past one of them fails the run. Regenerate with --update-baseline after a change that is meant to raise a number.', courses };
  }
  function overBaseline(summary, baseline) {
    if (!baseline || !baseline.courses) return [];
    const out = [];
    for (const row of summary) {
      if (row.error) continue;
      const allowed = baseline.courses[row.course] ?? { driftSites: 0, numberSites: 0 };
      const grew = [];
      if (row.driftSites > (allowed.driftSites ?? 0)) grew.push(`drift ${allowed.driftSites ?? 0} -> ${row.driftSites}`);
      if (row.numberSites > (allowed.numberSites ?? 0)) grew.push(`number forms ${allowed.numberSites ?? 0} -> ${row.numberSites}`);
      if (grew.length) out.push({ course: row.course, grew });
    }
    return out;
  }

  if (flags.all) {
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
      for (const row of summary) {
        if (row.error) {
          console.log(`${row.course.padEnd(24)} skipped: ${row.error}`);
          continue;
        }
        console.log(
          `${row.course.padEnd(24)} terms ${String(row.pageVariants.length).padStart(3)}`
          + `  sites ${String(row.variantSites).padStart(4)}`
          + `  drift ${String(row.driftSites).padStart(4)}`
          + `  glossary ${String(row.glossaryConflicts.length).padStart(2)}`
          + `  pages ${row.pages}`,
        );
      }
      // Number and dual forms are informational, so they must not vanish from a
      // run that reads green. A count on the green run is the whole point: the row
      // carries the singular and the page carries the number the English has, so a
      // page writing its term in another number is a reading list, never a failure.
      const totalOf = (pick) => summary.reduce((n, row) => n + (row.error ? 0 : pick(row)), 0);
      const numberSites = totalOf((row) => row.numberSites ?? 0);
      const numberTerms = totalOf((row) => row.numberForms.length);
      const dualSites = totalOf((row) => row.dualSites ?? 0);
      const dualTerms = totalOf((row) => row.dualForms.length);
      console.log('');
      console.log(
        `number forms: ${numberSites} site(s) in ${numberTerms} term(s) where a page writes its term in the other number than its row.`
        + ' The row carries the singular and the page the number the English has, so this is a reading list, not a failure'
        + ' (docs/term-variants.md, NUMBER FORMS).',
      );
      if (dualSites) {
        console.log(
          `dual forms: ${dualSites} site(s) in ${dualTerms} term(s) written in the dual, the same name in another number;`
          + ' informational, not a failure.',
        );
      }
    }
    const failed = summary.filter((row) => !row.error && row.conflict);
    const broken = summary.filter((row) => row.error);
    if (failed.length) console.error(`\n${failed.length} course(s) with one term under two names: ${failed.map((row) => row.course).join(', ')}`);
    if (broken.length) console.error(`${broken.length} course(s) could not be checked: ${broken.map((row) => row.course).join(', ')}`);

    if (flags.updateBaseline) {
      const next = baselineCounts(summary);
      fs.writeFileSync(flags.baseline, `${JSON.stringify(next, null, 2)}\n`);
      console.log(`baseline written: ${path.relative(root, flags.baseline)} (${Object.keys(next.courses).length} courses)`);
    }
    const baseline = flags.updateBaseline ? baselineCounts(summary) : readBaseline();
    const grew = overBaseline(summary, baseline);
    if (grew.length) {
      console.error(`\n${grew.length} course(s) grew past ${path.relative(root, flags.baseline)}:`);
      for (const row of grew) console.error(`  ${row.course}: ${row.grew.join(', ')}`);
      console.error('  Fix the page, or raise the baseline in a commit that says why: --update-baseline');
    }
    process.exitCode = failed.length || broken.length || grew.length ? 1 : 0;
  } else {
    const result = analyse(positional[0]);
    if (flags.json) console.log(JSON.stringify(result, null, 2));
    else printReport(result);
    if (!result.glossSites) {
      console.error(`\nno gloss sites found in ${result.pages} pages.`
        + ' Looked for bold (**english (عربي)**), italic (*english (عربي)* and _english (عربي)_),'
        + ' and the same two shapes written Arabic-first (**(عربي) english**).'
        + (flags.headings ? ' Headings were included.' : ' Headings were not included; --headings adds them.')
        + ' Either the course is not translated, or it glosses in a shape this tool does not read.');
      process.exitCode = 1;
    } else {
      // The baseline applies to one course too, so a fixture can exercise the same
      // comparison a whole-library run does: the course in the file, its counts, and
      // a failure when either grows.
      const one = readBaseline();
      const grew = one && one.courses && one.courses[result.course] ? overBaseline([result], one) : [];
      if (grew.length) {
        console.error(`\n${grew.length} course(s) grew past ${path.relative(root, flags.baseline)}:`);
        for (const row of grew) console.error(`  ${row.course}: ${row.grew.join(', ')}`);
      }
      process.exitCode = result.conflict || (flags.strict && result.driftSites > 0) || grew.length ? 1 : 0;
    }
  }
} catch (error) {
  console.error(`${positional[0] || ''}: ${error.message}`);
  process.exitCode = 2;
}
