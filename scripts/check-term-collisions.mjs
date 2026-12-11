#!/usr/bin/env node
// Checks the other direction from check-term-variants.mjs.
//
// That tool asks whether one English term keeps one Arabic name. This one asks
// whether one Arabic name is doing duty for more than one English term, and it
// ranks what it finds by whether the two terms ever meet on a page, because
// that is what separates a defect a reader meets from two books that happen to
// use the same word differently.
//
//   - Two terms under one name that are glossed on the same page are a
//     COLLISION: a reader on that page meets one Arabic word for two things.
//     They fail the run.
//   - The same name across courses that never share a page is a NOTE. It is
//     printed as a list and does not fail. Two books may legitimately differ;
//     the library has not ruled on the word yet.
//
// The evidence printed for a collision is the page and the two English terms,
// the way the pointer audit prints the word it matched. Nothing here edits a
// page: the tool reports, and a pass is a separate decision.
//
// Extraction, folding and the gloss-site definition are the same as
// check-term-variants.mjs: a bold `**english term (الاسم العربي)**` in prose,
// italic pairs, and headings with --headings. English identity folds case, the
// article, hyphens and the plural; Arabic identity folds diacritics, the hamza
// forms, ة/ه, ى/ي, the article and its clitics, and the sound plurals.
//
// Usage:
//   node scripts/check-term-collisions.mjs <course>          # e.g. mit-6100l
//   node scripts/check-term-collisions.mjs <course> --headings
//   node scripts/check-term-collisions.mjs <course> --json
//   node scripts/check-term-collisions.mjs --all             # every course
//
// Options:
//   --headings        count headings as gloss sites (off by default, as there)
//   --min-sites N     ignore names seen fewer than N times (default 2)
//   --limit N         rows printed per section (default 25; 0 prints all)
//   --json            machine-readable output
//   --pages DIR       read pages from DIR instead of content/<course>/
//
// Exit codes: 0 nothing collides, 1 at least one name collides on a page,
// 2 usage error, 3 no pages found (a checker that passes vacuously is worse
// than no checker).

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const contentRoot = path.join(root, 'content');
const sourceRoot = path.join(root, 'content-src');

const ARABIC = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
const LATIN = /[A-Za-z]/;

const flags = { headings: false, json: false, all: false, pages: null, minSites: 2, limit: 25 };
const positional = [];
{
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === '--headings') flags.headings = true;
    else if (arg === '--json') flags.json = true;
    else if (arg === '--all') flags.all = true;
    else if (arg === '--pages') flags.pages = args[++i];
    else if (arg === '--min-sites') flags.minSites = Number(args[++i]);
    else if (arg === '--limit') flags.limit = Number(args[++i]);
    else if (arg.startsWith('-')) usage(`Unknown option ${arg}`);
    else positional.push(arg);
  }
}
if (!flags.all && positional.length !== 1) usage('Give one course name, or --all.');

function usage(message) {
  if (message) console.error(message + '\n');
  console.error(`Usage: node scripts/check-term-collisions.mjs <course> [--headings] [--json]
                                      [--pages <dir>] [--min-sites N] [--limit N]
       node scripts/check-term-collisions.mjs --all [--json]`);
  process.exit(2);
}

// ---------------------------------------------------------------- normalising

const DIACRITICS = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;

function normalizeArabic(text) {
  let out = '';
  let tanwin = false;
  for (const ch of text.normalize('NFC')) {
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

const AR_PREFIXES = ['وال', 'فال', 'بال', 'كال', 'لل', 'ال'];

function arabicWordKey(word) {
  let w = word;
  for (const prefix of AR_PREFIXES) {
    const floor = prefix === 'ال' ? 2 : 3;
    if (w.length - prefix.length >= floor && w.startsWith(prefix)) {
      w = w.slice(prefix.length);
      break;
    }
  }
  if (w.length - 2 >= 3 && w.endsWith('ات')) w = w.slice(0, -2);
  else if (w.length - 2 >= 3 && (w.endsWith('ون') || w.endsWith('ين'))) w = w.slice(0, -2);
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

const KEEP_PLURAL = new Set([
  'news', 'series', 'species', 'means', 'physics', 'mathematics', 'economics',
  'ethics', 'analysis', 'basis', 'crisis', 'status', 'always', 'business', 'process',
]);

function englishWordKey(word) {
  let w = word.toLowerCase();
  w = w.replace(/['’]s$/, '').replace(/s['’]$/, '');
  // A gerund names the same term as its verb (cloning / clones): fold it, so the
  // gate reports naming, not morphology.
  if (w.length > 6 && w.endsWith('ing')) w = w.slice(0, -3);
  if (w.length <= 3 || KEEP_PLURAL.has(w)) return w;
  if (w.endsWith('ies') && w.length > 4) return `${w.slice(0, -3)}y`;
  if (w.endsWith('ss')) return w;
  if (/(ses|ches|shes|xes|zes)$/.test(w)) return w.slice(0, -2);
  if (w.endsWith('us') || w.endsWith('is')) return w;
  if (w.endsWith('s')) w = w.slice(0, -1);
  // A silent final e carries no identity (cloning / clones / clone), and it is
  // folded last so the plural rule above sees the word as the page wrote it.
  if (w.length > 4 && w.endsWith('e')) w = w.slice(0, -1);
  return w;
}

// Identity of an English term for collision purposes: the plural folds, because
// `parameter` and `parameters` are one term and it would be noise to call that a
// collision. The raw form is kept for the report.
function englishKey(text) {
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
  while (words.length > 1 && ['a', 'an', 'the'].includes(words[0])) words.shift();
  return words.map(englishWordKey).join(' ');
}

const tidy = (text) => text.replace(/\s+/g, ' ').trim();
// Two Arabic spellings that differ only by harakat are the same shape on the
// page: مُخطِّط and مخطَّط read identically to a reader and mean different
// things. The gate folds them into one name (it must, or every diacritic
// variant reports), so the report says when the difference it folded was only
// the marks. The fix for that class is a different word, not a note.
const HARAKAT = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g;
function withoutHarakat(text) {
  return text.replace(HARAKAT, '').replace(/\s+/g, ' ').trim();
}


// Pairs that are one term written twice, not one name for two terms:
//
//   - an acronym beside its expansion (mcv / most common values, rsc / react
//     server components);
//   - a term and a longer title built on it, where every word of the shorter one
//     appears in the longer one in order (assignment / assignment statements,
//     recursion / recursive functions, constant time / constant-time
//     operations). A heading names a section, not a second term.
//
// A negation is NOT folded: hashable and unhashable sharing one Arabic phrase is
// a real defect, a dropped negation, and the report labels it as such.
const NEGATIONS = ['un', 'in', 'im', 'il', 'ir', 'non', 'dis', 'anti'];

function isNegationPair(a, b) {
  const wordsA = a.split(' ');
  const wordsB = b.split(' ');
  if (wordsA.length !== wordsB.length) return false;
  let differs = 0;
  for (let i = 0; i < wordsA.length; i += 1) {
    if (wordsA[i] === wordsB[i]) continue;
    const [short, long] = wordsA[i].length <= wordsB[i].length ? [wordsA[i], wordsB[i]] : [wordsB[i], wordsA[i]];
    const stem = long.slice(long.length - short.length);
    if (stem !== short) return false;
    if (!NEGATIONS.includes(long.slice(0, long.length - short.length))) return false;
    differs += 1;
  }
  return differs === 1;
}

// One term written short: int / integer, deploy / deployment, code / codebase.
function isPrefixPair(a, b) {
  const [short, long] = a.length <= b.length ? [a, b] : [b, a];
  if (short.length < 3) return false;
  if (!long.startsWith(short)) return false;
  return true;
}

function isExpansion(a, b) {
  if (isPrefixPair(a, b)) return true;
  const wordsA = a.split(' ').filter(Boolean);
  const wordsB = b.split(' ').filter(Boolean);
  // One word inside the other's words, in order, and the rest is a modifier.
  const shorter = wordsA.length <= wordsB.length ? wordsA : wordsB;
  const longer = wordsA.length <= wordsB.length ? wordsB : wordsA;
  if (shorter.length === 0) return false;
  let index = 0;
  for (const word of longer) {
    if (word === shorter[index]) index += 1;
    if (index === shorter.length) return true;
  }
  if (index === shorter.length) return true;
  // Initialisms: mcv / most common values.
  const short = shorter.join('');
  if (shorter.length === 1 && short.length <= 6 && longer.length > 1) {
    const initials = longer.map((word) => word[0]).join('');
    if (initials === short || initials.startsWith(short) || longer.join('').startsWith(short)) return true;
  }
  return false;
}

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

// ------------------------------------------------------------------ extraction

const BOLD_GLOSS_TEST = /\*\*[^*\n]{1,120}?\s*\(\s*[^()\n]{1,120}?\s*\)/
const BOLD_GLOSS = /\*\*\s*([^*\n]{1,120}?)\s*\(\s*([^()\n]{1,120}?)\s*\)[.,؛]?\s*\*\*/g;
const ITALIC_GLOSSES = [/(?<![*\w])\*([^*\n]{1,120}?)\*/g, /(?<![_\w])_([^_\n]{1,120}?)_(?!_)/g];
const HEADING = /^(#{1,6})\s+(.+?)\s*$/;
const MAX_WORDS = 5;

function splitGloss(left, right) {
  const first = tidy(left.replace(/[*_`]/g, ''));
  const second = tidy(right.replace(/[*_`]/g, ''));
  if (!first || !second) return null;
  if (/\]\(|https?:|www\./.test(first) || /\]\(|https?:|www\./.test(second)) return null;
  // A markdown link target, a path, or a math fragment is not a term: the bold
  // or italic span around it happened to contain parentheses.
  const notATerm = (text) => /[/\\]|^\[|\[.*\]|\(.*\)/.test(text);
  if (notATerm(first) || notATerm(second)) return null;
  // A person's name is not a term: an attribution line inside bold reads as a
  // gloss to the shape matcher and as noise to a reader.
  const isName = (text) => /^([A-Z][a-z]+ ){1,3}[A-Z][a-z]+$/.test(text.trim());
  if (isName(first) || isName(second)) return null;
  const clean = (text) => text.split(' ').length <= MAX_WORDS + 2;
  if (LATIN.test(first) && !ARABIC.test(first) && ARABIC.test(second) && !LATIN.test(second)) {
    if (first.split(' ').length > MAX_WORDS || !clean(second)) return null;
    return { en: first, ar: second };
  }
  if (ARABIC.test(first) && !LATIN.test(first) && LATIN.test(second) && !ARABIC.test(second)) {
    if (second.split(' ').length > MAX_WORDS || !clean(first)) return null;
    return { en: second, ar: first };
  }
  return null;
}

function extractSites(files, withHeadings) {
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
        const english = paren[1].replace(/^[\d.]+\s+/, '');
        const gloss = splitGloss(english, paren[2]);
        if (gloss) sites.push({ ...gloss, ...where });
        continue;
      }
      let rest = line;
      BOLD_GLOSS.lastIndex = 0;
      let match;
      while ((match = BOLD_GLOSS.exec(line))) {
        const gloss = splitGloss(match[1], match[2]);
        if (gloss) sites.push({ ...gloss, ...where });
      }
      rest = line.replace(BOLD_GLOSS, ' ').replace(/`[^`\n]*`/g, ' ');
      for (const pattern of ITALIC_GLOSSES) {
        pattern.lastIndex = 0;
        let italics;
        while ((italics = pattern.exec(rest))) {
          const paren = /^(.*?)\s*\(\s*([^()]+?)\s*\)\s*$/.exec(italics[1]);
          if (!paren) continue;
          const gloss = splitGloss(paren[1], paren[2]);
          if (gloss) sites.push({ ...gloss, ...where });
        }
      }
    }
  }
  return sites;
}


// Reads one line of a page, for the prose pass. Returns null when the file or the
// line is gone, so a stale example cannot invent a hit.
function readPage(file) {
  try {
    return fs.readFileSync(path.join(root, file), 'utf8').split('\n');
  } catch {
    return null;
  }
}

// Does this line name the term in English? Whole words, case-insensitive, and
// every word of the term has to be there: "hash functions" is named by a line
// that says hash functions, not by one that says hash table.
function lineNamesTerm(line, english) {
  const words = english
    .toLowerCase()
    .replace(/[^a-z0-9 ]+/g, ' ')
    .split(' ')
    .filter((word) => word.length > 1);
  if (!words.length) return false;
  const haystack = ` ${line.toLowerCase().replace(/[^a-z0-9 ]+/g, ' ')} `;
  return words.every((word) => haystack.includes(` ${word}`));
}

// ------------------------------------------------------------------- analysis

function analyse(courses) {
  // arabic key -> english key -> { raw, sites: [{course, file, line}] }
  const names = new Map();
  let siteCount = 0;
  const emptyCourses = [];
  for (const course of courses) {
    const { files } = resolvePages(course);
    if (!files.length) {
      emptyCourses.push(course);
      continue;
    }
    for (const site of extractSites(files, flags.headings)) {
      const ar = arabicKey(site.ar);
      const en = englishKey(site.en);
      if (!ar || !en) continue;
      siteCount += 1;
      if (!names.has(ar)) names.set(ar, new Map());
      const terms = names.get(ar);
      if (!terms.has(en)) terms.set(en, { raw: tidy(site.en), rawAr: tidy(site.ar), sites: [] });
      terms.get(en).sites.push({ course, file: site.file, line: site.line });
    }
  }

  const collisions = [];
  const notes = [];
  for (const [ar, terms] of names) {
    if (terms.size < 2) continue;
    const keys = [...terms.keys()];
    // Fold acronym-beside-expansion and any pair that is one term written twice.
    const kept = [];
    for (const key of keys) {
      if (kept.some((other) => isExpansion(other, key))) continue;
      kept.push(key);
    }
    let negation = false;
    for (let i = 0; i < kept.length && !negation; i += 1) {
      for (let j = i + 1; j < kept.length; j += 1) {
        if (isNegationPair(kept[i], kept[j])) negation = true;
      }
    }
    if (kept.length < 2) continue;
    const total = [...terms.values()].reduce((n, term) => n + term.sites.length, 0);
    if (total < flags.minSites) continue;

    // Pages where two of the terms are both glossed: the reader meets both
    // names for one word on that page.
    const byPage = new Map();
    for (const key of kept) {
      for (const site of terms.get(key).sites) {
        const id = `${site.course}|${site.file}`;
        if (!byPage.has(id)) byPage.set(id, { course: site.course, file: site.file, terms: new Map() });
        const page = byPage.get(id);
        if (!page.terms.has(key)) page.terms.set(key, []);
        page.terms.get(key).push(site.line);
      }
    }
    const samePage = [];
    for (const page of byPage.values()) {
      if (page.terms.size < 2) continue;
      const pairs = [];
      const present = [...page.terms.keys()];
      for (let i = 0; i < present.length; i += 1) {
        for (let j = i + 1; j < present.length; j += 1) {
          pairs.push([present[i], present[j]]);
        }
      }
      samePage.push({
        course: page.course,
        file: page.file,
        pairs: pairs.map(([a, b]) => ({
          a: terms.get(a).raw,
          b: terms.get(b).raw,
          lines: { [terms.get(a).raw]: page.terms.get(a), [terms.get(b).raw]: page.terms.get(b) },
        })),
      });
    }

    const raws = [...new Set(kept.map((key) => terms.get(key).rawAr))];
    // Pairwise: any two of the terms whose spellings differ only by harakat.
    let diacriticsOnly = false;
    for (let i = 0; i < raws.length && !diacriticsOnly; i += 1) {
      for (let j = i + 1; j < raws.length; j += 1) {
        if (raws[i] !== raws[j] && withoutHarakat(raws[i]) === withoutHarakat(raws[j])) {
          diacriticsOnly = true;
        }
      }
    }
    const record = {
      ar: [...terms.values()][0].rawAr,
      key: ar,
      terms: kept.map((key) => ({
        en: terms.get(key).raw,
        ar: terms.get(key).rawAr,
        examples: terms.get(key).sites.slice(0, 3).map((site) => `${site.file}:${site.line}`),
        sites: terms.get(key).sites.length,
        courses: [...new Set(terms.get(key).sites.map((site) => site.course))],
      })),
      sites: total,
      kind: negation ? 'negation' : 'collision',
      diacritics_only: diacriticsOnly,
      samePage,
    };
    // Three classes, and only the first is a defect a reader meets.
    //   page   - two terms glossed on the same page: the reader sees one word
    //            for two things in front of them.
    //   course - two terms in the same book on different pages: a real
    //            inconsistency inside one translation, worth fixing.
    //   cross  - the terms live in different books. That is spelling, not a
    //            collision; standardizing it across the library is a separate
    //            job nobody has scoped.
    const coursesOf = (key) => new Set(terms.get(key).sites.map((site) => site.course));
    let sameBook = false;
    for (let i = 0; i < kept.length && !sameBook; i += 1) {
      for (let j = i + 1; j < kept.length; j += 1) {
        const a = coursesOf(kept[i]);
        const b = coursesOf(kept[j]);
        if ([...a].some((course) => b.has(course))) sameBook = true;
      }
    }
    record.class = samePage.length ? 'page' : sameBook ? 'course' : 'cross';
    if (record.class === 'page') collisions.push(record);
    else notes.push(record);
  }

  // Second pass over the same-book notes: the two senses can meet in a page's
  // prose without both being glossed as the same string. aosabook's nosql page
  // glosses sharding as التجزئة and, twelve lines later, writes
  // hash functions (دوالّ التجزئة) - the name is inside a compound, so the gloss
  // map never matched, and a reader met the same word for two things anyway.
  // For each same-book name, look for the Arabic string on a page that glosses
  // one term while the line names the other term in English.
  for (const record of notes) {
    if (record.class !== 'course') continue;
    const hits = [];
    for (const term of record.terms) {
      const others = record.terms.filter((other) => other.en !== term.en);
      const pages = [...new Set(term.examples.map((where) => where.split(':')[0]))];
      const needle = withoutHarakat(term.ar);
      for (const file of pages) {
        const lines = readPage(file);
        if (!lines) continue;
        for (let i = 0; i < lines.length; i += 1) {
          if (!withoutHarakat(lines[i]).includes(needle)) continue;
          // Only a line that glosses something counts: the case worth reporting
          // is the other sense given the same Arabic name, not a sentence that
          // happens to use both words. hash functions (دوالّ التجزئة) on the page
          // that glosses sharding as التجزئة is that case.
          if (!BOLD_GLOSS_TEST.test(lines[i])) continue;
          BOLD_GLOSS.lastIndex = 0;
          for (const other of others) {
            if (!lineNamesTerm(lines[i], other.en)) continue;
            hits.push({ file, line: i + 1, term: term.en, other: other.en });
          }
        }
      }
    }
    if (hits.length) {
      record.prose_hits = hits;
      record.class = 'prose';
    }
  }
  const proseCollisions = notes.filter((record) => record.class === 'prose');

  const byWeight = (a, b) => b.samePage.length - a.samePage.length || b.sites - a.sites || a.key.localeCompare(b.key, 'ar');
  collisions.sort(byWeight);
  notes.sort((a, b) => b.sites - a.sites || a.key.localeCompare(b.key, 'ar'));
  return { siteCount, collisions, notes, emptyCourses };
}

// --------------------------------------------------------------------- report

function printRecord(record, { verbose }) {
  const terms = record.terms.map((term) => `${term.en} (${term.sites})`).join('  |  ');
  const tags = [];
  if (record.diacritics_only) tags.push('[diacritics only]');
  if (record.kind === 'negation') tags.push('[negation dropped]');
  const tag = tags.length ? `  ${tags.join(' ')}` : '';
  console.log(`  ${record.ar}${tag}`);
  console.log(`      ${terms}`);
  if (!verbose) return;
  for (const hit of record.prose_hits || []) {
    console.log(`      ${hit.file}:${hit.line}   ${hit.term} glossed there, ${hit.other} named on the line`);
  }
  for (const page of record.samePage) {
    for (const pair of page.pairs) {
      const lines = Object.entries(pair.lines)
        .map(([term, list]) => `${term}: line ${list.join(', ')}`)
        .join('; ');
      console.log(`      ${page.file}   ${lines}`);
    }
  }
}

function main() {
  const courses = flags.all
    ? fs
        .readdirSync(contentRoot, { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .map((entry) => entry.name)
        .sort()
    : positional;
  const { siteCount, collisions, notes, emptyCourses } = analyse(courses);
  if (emptyCourses.length === courses.length) {
    console.error(`no pages found for ${courses.join(', ')}`);
    process.exit(3);
  }

  const limit = flags.limit || Infinity;
  if (flags.json) {
    console.log(
      JSON.stringify(
        {
          courses,
          gloss_sites: siteCount,
          colliding_names: collisions.length,
          prose_names: notes.filter((record) => record.class === 'prose').length,
          same_book_names: notes.filter((record) => record.class === 'course').length,
          cross_course_names: notes.filter((record) => record.class === 'cross').length,
          names_with_two_terms: collisions.length + notes.length,
          collisions: collisions.slice(0, limit),
          notes: notes.slice(0, limit),
        },
        null,
        2,
      ),
    );
    process.exit(collisions.length ? 1 : 0);
  }

  console.log(
    `${courses.length} course(s), ${siteCount} gloss sites${flags.headings ? ' (headings counted)' : ''}`,
  );
  console.log('');
  console.log(`COLLISIONS: one Arabic name, two English terms, both on the same page (${collisions.length})`);
  if (!collisions.length) console.log('  none');
  for (const record of collisions.slice(0, limit)) printRecord(record, { verbose: true });
  if (collisions.length > limit) console.log(`  … ${collisions.length - limit} more`);
  console.log('');
  const prose = notes.filter((record) => record.class === 'prose');
  const sameBook = notes.filter((record) => record.class === 'course');
  const crossCourse = notes.filter((record) => record.class === 'cross');
  console.log(`SENSES THAT MEET IN THE PROSE OF ONE BOOK (${prose.length})`);
  if (!prose.length) console.log('  none');
  for (const record of prose.slice(0, limit)) printRecord(record, { verbose: true });
  if (prose.length > limit) console.log(`  … ${prose.length - limit} more`);
  console.log('');
  console.log(`TWO TERMS IN THE SAME BOOK, ON DIFFERENT PAGES (${sameBook.length})`);
  if (!sameBook.length) console.log('  none');
  for (const record of sameBook.slice(0, limit)) printRecord(record, { verbose: true });
  if (sameBook.length > limit) console.log(`  … ${sameBook.length - limit} more`);
  console.log('');
  console.log(`TWO TERMS IN DIFFERENT BOOKS: spelling, not a collision (${crossCourse.length})`);
  if (!crossCourse.length) console.log('  none');
  for (const record of crossCourse.slice(0, limit)) printRecord(record, { verbose: false });
  if (crossCourse.length > limit) console.log(`  … ${crossCourse.length - limit} more`);
  process.exit(collisions.length ? 1 : 0);
}

main();
