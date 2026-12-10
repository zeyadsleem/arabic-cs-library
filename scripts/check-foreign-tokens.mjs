#!/usr/bin/env node
// Finds Latin words pasted into Arabic sentences where the page's own source
// text never uses that word.
//
// A bad translation import does not leave a markdown defect: the line stays
// valid markdown, every link resolves, and the Arabic check sees the Arabic
// letters unchanged. What it leaves is a fragment of English sitting inside an
// Arabic sentence ("the procedure for ..." arriving as an Arabic sentence with
// a stump of "procedure" welded to it), which no other check looks for.
//
// The test is the one the gloss check already uses: the source is the
// authority for which English words belong on a page. A Latin token in Arabic
// prose that appears nowhere in the page's source text is either a fragment of
// a word the import broke or a term invented on the page.
//
// Report only. The output is a count, a per-course table and a sample; the
// exit code is 0 unless --gate is passed. Word order, sense and whether a term
// belongs are still a reviewer's call, and a page with no resolvable source
// contributes glued tokens only, since there is nothing to compare against.
//
// Usage:
//   node scripts/check-foreign-tokens.mjs --all            # every course, table + sample
//   node scripts/check-foreign-tokens.mjs <course>        # one course, every hit
//   node scripts/check-foreign-tokens.mjs --all --json
//   node scripts/check-foreign-tokens.mjs --all --summary # one line, for audit-content
//   node scripts/check-foreign-tokens.mjs --all --gate    # exit 1 when anything is found

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const contentRoot = path.join(root, 'content');

const sourceRoot = path.join(root, 'content-src');


const ARABIC = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;


// The same normalisation used by hand when auditing pages: case, quote and
// dash style, markdown emphasis, HTML tags, inline code and punctuation all
// vary between a page and its source without changing the term.
function normalize(text) {
  return text
    .toLowerCase()
    .replace(/[\u2018\u2019\u02BC]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, ' ')
    // Only real tags: a bare `<` in prose or code (a < b) would otherwise
    // swallow the text up to the next `>` and hide whole passages of source.
    .replace(/<\/?[a-zA-Z][^>]*>/g, ' ')
    .replace(/[`*_[\](){}<>#]/g, ' ')
    .replace(/[^a-z0-9'\-\s]/g, ' ')
    .replace(/-/g, ' ')
    .replace(/'/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// A gloss that differs from the source only in punctuation, hyphens, spacing or
// case is not a defect. Compare a stripped form before calling it a miss.
function loose(text) {
  return text.toLowerCase().replace(/[^a-z0-9\u0600-\u06FF]/g, '');
}

function naturalCompare(a, b) {
  return a.localeCompare(b, 'en', { numeric: true });
}


// A page and its source do not share a path shape across courses: some are
// flat (content-src/<course>/<slug>.md), some nest (content-src/<course>/<chapter>/<section>.md).
// Try the shapes that exist in the repo, and for a chapter index page also
// read the chapter's first section file, which the build merges into it.
// Some courses keep their English outside the tree in a shape no path rule can
// guess (mit-6100l extracts its sources to a gitignored directory). Those
// courses may commit content-src/<course>/source-map.json: either an object of
// page slug to source path, or a list of { page, source } entries. Keys are
// tried as the page path, the page base, the slug and the chapter name, and a
// value may be one path or a list of them.
const sourceMaps = new Map();

function sourceMapFor(course) {
  if (sourceMaps.has(course)) return sourceMaps.get(course);
  const mapPath = path.join(sourceRoot, course, 'source-map.json');
  const entries = new Map();
  if (fs.existsSync(mapPath)) {
    try {
      const raw = JSON.parse(fs.readFileSync(mapPath, 'utf8'));
      const add = (key, value) => {
        if (typeof key !== 'string' || !value) return;
        const paths = (Array.isArray(value) ? value : [value]).filter((item) => typeof item === 'string');
        if (paths.length) entries.set(key.replace(/\\/g, '/'), paths);
      };
      if (Array.isArray(raw)) {
        for (const entry of raw) {
          if (!entry || typeof entry !== 'object') continue;
          add(entry.page ?? entry.slug ?? entry.name, entry.source ?? entry.path ?? entry.sources);
        }
      } else if (raw && typeof raw === 'object') {
        for (const [key, value] of Object.entries(raw)) add(key, value);
      }
    } catch (error) {
      console.error(`Ignoring unreadable ${path.relative(root, mapPath)}: ${error.message}`);
    }
  }
  sourceMaps.set(course, entries);
  return entries;
}

function sourceFilesFor(course, pageFile) {
  const rel = path.relative(path.join(contentRoot, course), pageFile).replace(/\\/g, '/');
  const base = rel.replace(/\.md$/, '');
  const parts = base.split('--');
  const candidates = [];
  // Some courses keep their source as HTML (xv6), so try the same path with
  // that extension before giving up on it.
  const push = (candidate) => {
    const variants = candidate.endsWith('.md') ? [candidate, `${candidate.slice(0, -3)}.html`] : [candidate];
    for (const variant of variants) {
      if (fs.existsSync(variant) && !candidates.includes(variant)) candidates.push(variant);
    }
  };

  push(path.join(sourceRoot, course, `${base}.md`));
  // ostep keeps its English under content-src/<course>/src/<slug>.en.md.
  push(path.join(sourceRoot, course, 'src', `${base}.en.md`));
  for (let i = 1; i < parts.length; i += 1) {
    const dir = parts.slice(0, i).join('/');
    const rest = parts.slice(i).join('--');
    push(path.join(sourceRoot, course, dir, `${rest}.md`));
    push(path.join(sourceRoot, course, 'src', dir, `${rest}.en.md`));
  }
  if (parts.length > 1) {
    push(path.join(sourceRoot, course, `${parts[0]}.md`));
    push(path.join(sourceRoot, course, 'src', `${parts[0]}.en.md`));
    const chapterDir = path.join(sourceRoot, course, parts.slice(0, -1).join('/'));
    if (parts[parts.length - 1] === 'index' && fs.existsSync(chapterDir) && fs.statSync(chapterDir).isDirectory()) {
      push(path.join(chapterDir, 'index.md'));
      const sections = fs
        .readdirSync(chapterDir)
        .filter((name) => name.endsWith('.md') && name !== 'index.md')
        .sort(naturalCompare);
      if (sections.length) push(path.join(chapterDir, sections[0]));
    }
  }
  if (candidates.length) return candidates;

  // Last resort: the course's own source map.
  const map = sourceMapFor(course);
  if (map.size) {
    const keys = [rel, base, `${base}.md`, parts[parts.length - 1], parts[0]];
    for (const key of keys) {
      const mapped = map.get(key);
      if (!mapped) continue;
      for (const entry of mapped) {
        push(path.resolve(root, entry));
        push(path.resolve(sourceRoot, course, entry));
      }
      if (candidates.length) break;
    }
  }
  return candidates;
}


// Arabic letters only: the punctuation block (U+060C comma, U+061B, U+061F) and
// the Arabic-Indic digits sit in the same range and touch Latin words all the
// time without anything being wrong.
const ARABIC_LETTER =
  /[\u0621-\u063A\u0641-\u064A\u0671-\u06D3\u06FA-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
// Digits belong to the token: GPLv2 and MP3 are one word, and splitting them
// at the digit invents a fragment (GPLv, MP) that looks like damage.
const LATIN_TOKEN = /[A-Za-z][A-Za-z0-9\u2019'-]*/g;

function usage(message) {
  if (message) console.error(message + '\n');
  console.error('Usage: node scripts/check-foreign-tokens.mjs --all|<course> [--json] [--summary] [--gate] [--limit N]');
  process.exit(2);
}

const args = process.argv.slice(2);
const flags = { all: false, json: false, summary: false, gate: false, staged: false, limit: 25 };
const positional = [];
for (let i = 0; i < args.length; i += 1) {
  const arg = args[i];
  if (arg === '--all') flags.all = true;
  else if (arg === '--json') flags.json = true;
  else if (arg === '--summary') flags.summary = true;
  else if (arg === '--gate') flags.gate = true;
  else if (arg === '--staged') flags.staged = true;
  else if (arg === '--limit') flags.limit = Number(args[++i]);
  else if (arg.startsWith('-')) usage(`Unknown option ${arg}`);
  else positional.push(arg);
}
if (!flags.all && !flags.staged && positional.length !== 1) usage('Give one course name, --all, or --staged.');

// Words the page's source uses, cached per source file: the resolver can hand
// back the same chapter file for several pages.
const sourceWordCache = new Map();

function sourceWordsFor(course, pageFile) {
  const files = sourceFilesFor(course, pageFile);
  // A page the build merged from a whole chapter has its words spread across
  // that chapter's section files, not only the one the resolver picked: add the
  // chapter directory when the course keeps one.
  const rel = path.relative(path.join(contentRoot, course), pageFile).replace(/\\/g, '/');
  const chapter = rel.split('--')[0];
  const chapterDir = path.join(sourceRoot, course, chapter);
  if (chapter && chapter !== rel && fs.existsSync(chapterDir) && fs.statSync(chapterDir).isDirectory()) {
    const walk = (dir) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (entry.name.endsWith('.md')) files.push(full);
      }
    };
    walk(chapterDir);
  }
  const words = new Set();
  const prefixes = new Set();
  let found = false;
  for (const file of files) {
    if (!sourceWordCache.has(file)) {
      let text = '';
      try {
        text = fs.readFileSync(file, 'utf8');
      } catch {
        text = '';
      }
      const list = normalize(text).split(' ').filter(Boolean);
      const prefixes = new Set();
      for (const word of list) {
        for (let length = 4; length <= Math.min(word.length, 8); length += 1) {
          prefixes.add(word.slice(0, length));
        }
      }
      sourceWordCache.set(file, { words: new Set(list), prefixes });
    }
    const cached = sourceWordCache.get(file);
    for (const word of cached.words) words.add(word);
    for (const prefix of cached.prefixes) prefixes.add(prefix);
    found = true;
  }
  return { words, prefixes, found };
}

// The source inflects a word the page quotes in the base form: "Apple's" in
// the source is the same term as "Apple" on the page. Tolerate the possessive
// and plural endings, and nothing longer: a broken fragment ("cedure" out of
// "procedure") still has to miss.
function sourceUses(words, token) {
  const base = token.toLowerCase().replace(/'/g, '');
  // normalize() turns a hyphen into a word break, so a hyphenated term is two
  // words there: "D-Bus" is only absent when either half is absent.
  const parts = base.split('-').filter(Boolean);
  if (parts.length > 1) return parts.every((part) => sourceUses(words, part));
  if (words.has(base)) return true;
  for (const suffix of ['s', 'es', 'd', 'ed', 'ing']) {
    if (words.has(base + suffix)) return true;
  }
  return false;
}

// Free-standing words get a wider net: the page may quote the base form of a
// word the source only uses inflected or derived. Compare the first few letters
// against the source's word prefixes. Welded fragments never get this, so
// "cedure" stays a hit even though "procedure" is in the source.
function sourceUsesLoosely(words, prefixes, token) {
  if (sourceUses(words, token)) return true;
  const base = token.toLowerCase().replace(/'/g, '');
  if (base.length < 4) return false;
  return prefixes.has(base.slice(0, Math.min(base.length, 8)));
}

// Spans where Latin is deliberate: an inline code span, a link, bold, a
// parenthetical gloss, an attribute block, a URL. A token inside one is not a
// paste, whatever it is.
const PROTECTED = /`[^`]*`|!?\[[^\]]*\]\([^)]*\)|\*\*[^*]*\*\*\([^)]*\)|\([^)]*\)|\{[^}]*\}|https?:\/\/\S+/g;

// A closed-class English word inside an Arabic sentence is never deliberate:
// it cannot be a term, it cannot be a name, and the source having it somewhere
// does not explain it opening a clause in the middle of an Arabic page. This is
// the shape the source comparison cannot see, because the word is in the
// source.
const FUNCTION_WORDS = new Set(
  ('there the this that these those is are was were be been being of and or but for with from ' +
    'to in on at by as if then than when where which who whom whose it its you your we our they ' +
    'their he she his her not no can will would should could may might must have has had do does ' +
    'did so such also however thus therefore because while after before both each other more ' +
    'most some any all only very just up out about into over under between through during').split(' ')
);

function analyseLine(line) {
  const protectedAt = new Array(line.length).fill(false);
  PROTECTED.lastIndex = 0;
  let match;
  while ((match = PROTECTED.exec(line)) !== null) {
    for (let i = match.index; i < match.index + match[0].length; i += 1) protectedAt[i] = true;
  }
  return protectedAt;
}

// Inline code, URLs and HTML carry Latin that is not prose and is not expected
// in the source either: drop them before looking for tokens.
function proseOnly(line) {
  return line
    .replace(/`[^`]*`/g, ' ')
    .replace(/!?\[[^\]]*\]\([^)]*\)/g, (match) => match.replace(/\([^)]*\)/, ' '))
    .replace(/<[^>]*>/g, ' ')
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/\]\([^)]*\)/g, ' ')
    // Attribute blocks: an image's {#fig.x.fig1} anchor is a build identifier,
    // not a word on the page.
    .replace(/\{[^}]*\}/g, ' ');
}

// A page whose source only covers part of it (a chapter index that the build
// merges with every section file) would report every word of the missing
// sections as a foreign token. Measure how much of the page the resolved source
// accounts for, and leave the free-standing bucket alone when it accounts for
// little: the welded bucket still runs, because it needs no source.
const MIN_COVERAGE = 0.35;

function coverageOf(lines, words) {
  let seen = 0;
  let known = 0;
  for (const line of lines) {
    LATIN_TOKEN.lastIndex = 0;
    let match;
    while ((match = LATIN_TOKEN.exec(line)) !== null) {
      if (match[0].length < 2) continue;
      seen += 1;
      if (sourceUses(words, match[0])) known += 1;
    }
  }
  return seen ? known / seen : 0;
}

function foreignTokensIn(pageFile, course) {
  const text = fs.readFileSync(pageFile, 'utf8');
  const { words, prefixes, found } = sourceWordsFor(course, pageFile);
  const hits = [];
  const lines = text.split('\n');
  let fence = false;
  let frontmatter = false;
  let seenFrontmatter = false;
  lines.forEach((line, index) => {
    const trimmed = line.trim();
    if (!seenFrontmatter && trimmed === '---' && index === 0) {
      frontmatter = true;
      seenFrontmatter = true;
      return;
    }
    if (frontmatter) {
      if (trimmed === '---') frontmatter = false;
      return;
    }
    if (trimmed.startsWith('```')) {
      fence = !fence;
      return;
    }
    if (fence) return;
    const prose = proseOnly(line);
    if (!ARABIC_LETTER.test(prose)) return;
    LATIN_TOKEN.lastIndex = 0;
    let match;
    while ((match = LATIN_TOKEN.exec(prose)) !== null) {
      const token = match[0];
      if (token.length < 2) continue;
      // A hex literal (0x7fffffff written as x7fffffff by the token rule) is a
      // number, not a pasted word.
      if (/^x[0-9a-f]{5,}$/i.test(token)) continue;
      const before = prose[match.index - 1] || '';
      const after = prose[match.index + token.length] || '';
      // An Arabic conjunction welded to a Latin term is correct Arabic, not a
      // paste: "و.NET" is a waw prefix, "علىgazillions" is damage. Only count
      // the waw as a separator when nothing Arabic precedes it.
      const wawPrefix = before === '\u0648' && !ARABIC_LETTER.test(prose[match.index - 2] || '');
      const glued = (ARABIC_LETTER.test(before) && !wawPrefix) || ARABIC_LETTER.test(after);
      // A welded fragment has to match the source exactly, or the source word it
      // was cut out of would excuse it. A free-standing word is allowed the
      // inflected forms a gloss legitimately quotes ("modular" against
      // "modularity").
      const known = glued ? sourceUses(words, token) : sourceUsesLoosely(words, prefixes, token);
      // Without a source there is nothing to compare a free-standing word to,
      // so only a token welded to Arabic letters is reported.
      if (known) continue;
      if (!found && !glued) continue;
      hits.push({
        page: path.relative(root, pageFile),
        line: index + 1,
        token,
        glued,
        kind: glued ? 'welded' : 'free',
        excerpt: line.trim().slice(0, 160),
      });
    }
  });
  // The source comparison cannot see an English word the source does use, so
  // look for one wedged between Arabic words on a mostly-Arabic line.
  lines.forEach((line, index) => {
    const prose = proseOnly(line);
    if (!ARABIC_LETTER.test(prose)) return;
    const arabic = (prose.match(/[\u0621-\u063A\u0641-\u064A]/g) || []).length;
    const latin = (prose.match(/[A-Za-z]/g) || []).length;
    if (arabic <= latin) return;
    // A heading is bilingual by design, and an English phrase is a gloss or a
    // quotation: the defect is one isolated English word between Arabic ones.
    if (/^\s*#/.test(line)) return;
    const protectedAt = analyseLine(line);
    LATIN_TOKEN.lastIndex = 0;
    let match;
    while ((match = LATIN_TOKEN.exec(prose)) !== null) {
      const token = match[0];
      if (!FUNCTION_WORDS.has(token.toLowerCase())) continue;
      if (protectedAt[match.index]) continue;
      const before = prose.slice(0, match.index);
      const after = prose.slice(match.index + token.length);
      const arabicBefore = /[\u0621-\u063A\u0641-\u064A][^A-Za-z]*$/.test(before);
      const arabicAfter = /^[^A-Za-z]*[\u0621-\u063A\u0641-\u064A]/.test(after);
      const latinBefore = /[A-Za-z][^A-Za-z]*$/.test(before);
      const latinAfter = /^[^A-Za-z]*[A-Za-z]/.test(after);
      // Isolated: Arabic on one side and nothing Latin running into it on the
      // other. "There" opening an Arabic clause qualifies; "And Many More"
      // does not.
      const isolated = (arabicBefore && !latinAfter) || (arabicAfter && !latinBefore);
      if (!isolated) continue;
      hits.push({
        page: path.relative(root, pageFile),
        line: index + 1,
        token,
        glued: false,
        kind: 'function-word',
        excerpt: line.trim().slice(0, 160),
      });
    }
  });
  const coverage = found ? coverageOf(lines.map((line) => proseOnly(line)), words) : 0;
  if (found && coverage < MIN_COVERAGE) {
    return { hits: hits.filter((hit) => hit.kind !== 'free'), skipped: true, coverage };
  }
  return {
    hits: hits.filter((hit) => hit.kind !== 'free' || coverage >= MIN_COVERAGE),
    skipped: false,
    coverage,
  };
}

function courseDirs() {
  return fs
    .readdirSync(contentRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .filter((name) => !name.startsWith('.'))
    .sort(naturalCompare);
}

function pagesOf(course) {
  const dir = path.join(contentRoot, course);
  const out = [];
  const walk = (current) => {
    for (const entry of fs.readdirSync(current, { withFileTypes: true }).sort((a, b) => naturalCompare(a.name, b.name))) {
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith('.md')) out.push(full);
    }
  };
  walk(dir);
  return out;
}

// The gate: only the pages this push touches, and only the welded shape.
//
// A translation can leave a stump of an English word welded to the Arabic it
// was written into: the line stays valid markdown, the links resolve, and every
// other check passes. Two from the library, on the HDFS page of aosabook:
//   "gazillions" welded to the Arabic word before it, and the tail of
//   "procedure" left behind mid-phrase.
// Traced with git log -S, both came from the bulk translation commits, not from
// the terminology passes. The gate is here so that new ones are not added on
// top of them, whichever step would introduce them.
// Scoping to staged pages means a push is judged on the damage it is carrying,
// not on another course's backlog.
const allowlistPath = path.join(root, 'scripts/foreign-token-allowlist.json');

function allowlistEntries() {
  if (!fs.existsSync(allowlistPath)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(allowlistPath, 'utf8'));
    const list = Array.isArray(raw) ? raw : raw.entries || [];
    return list.filter((entry) => entry && typeof entry.page === 'string' && typeof entry.token === 'string');
  } catch (error) {
    console.error(`Ignoring unreadable ${path.relative(root, allowlistPath)}: ${error.message}`);
    return [];
  }
}

if (flags.staged) {
  const { execFileSync } = await import('node:child_process');
  let staged = '';
  try {
    staged = execFileSync('git', ['diff', '--cached', '--name-only', '--diff-filter=ACM'], { encoding: 'utf8' });
  } catch (error) {
    console.error(`Could not read the staged list: ${error.message}`);
    process.exit(1);
  }
  const pages = staged
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.startsWith('content/') && line.endsWith('.md'))
    .filter((line) => fs.existsSync(path.join(root, line)));

  if (!pages.length) {
    console.log('Foreign tokens: no content pages staged, nothing to check.');
    process.exit(0);
  }

  const excused = new Set(allowlistEntries().map((entry) => `${entry.page}\u0000${entry.token}`));
  const weldedHits = [];
  const reportHits = [];
  for (const page of pages) {
    const parts = page.split('/');
    const course = parts[1];
    const result = foreignTokensIn(path.join(root, page), course);
    for (const hit of result.hits) {
      if (hit.kind === 'welded') {
        if (excused.has(`${hit.page}\u0000${hit.token}`)) continue;
        weldedHits.push(hit);
      } else {
        reportHits.push(hit);
      }
    }
  }

  console.log(
    `Foreign tokens on ${pages.length} staged page(s): ${weldedHits.length} welded, ${reportHits.length} reported (free-standing words and wedged English function words are a report line, not a gate).`
  );
  for (const hit of weldedHits) {
    console.log(`  ${hit.page}:${hit.line}  ${hit.token}  ${hit.excerpt}`);
  }
  if (weldedHits.length) {
    console.log('');
    console.log('A Latin fragment welded to Arabic letters is left behind by an edit inside the');
    console.log('Arabic sentence. Repair the sentence so the Arabic reads as it did before, or,');
    console.log('for a name or unit that belongs there, record it in scripts/foreign-token-allowlist.json');
    console.log('with the page, the token and the reason.');
    process.exit(1);
  }
  process.exit(0);
}

const courses = flags.all ? courseDirs() : positional;
const byCourse = [];
const skippedPages = [];
const all = [];
for (const course of courses) {
  const dir = path.join(contentRoot, course);
  if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) {
    if (!flags.all) usage(`No such course: ${course}`);
    continue;
  }
  let hits = [];
  let skipped = 0;
  for (const page of pagesOf(course)) {
    const result = foreignTokensIn(page, course);
    if (result.skipped) skipped += 1;
    hits = hits.concat(result.hits);
  }
  if (skipped) skippedPages.push({ course, skipped });
  if (hits.length) {
    const welded = hits.filter((hit) => hit.kind === 'welded').length;
    const wedged = hits.filter((hit) => hit.kind === 'function-word').length;
    byCourse.push({ course, count: hits.length, glued: welded, wedged, free: hits.length - welded - wedged });
  }
  all.push(...hits);
}

if (flags.json) {
  console.log(JSON.stringify({ total: all.length, courses: byCourse, skippedPages, hits: all }, null, 2));
  process.exit(flags.gate && all.length ? 1 : 0);
}

if (flags.summary) {
  const welded = all.filter((hit) => hit.kind === 'welded').length;
  const wedged = all.filter((hit) => hit.kind === 'function-word').length;
  console.log(
    `Latin words in Arabic prose that do not belong there: ${all.length} (${welded} welded, ${wedged} wedged function words, ` +
      `${all.length - welded - wedged} free-standing; report only)`
  );
  process.exit(flags.gate && all.length ? 1 : 0);
}

const welded = all.filter((hit) => hit.kind === 'welded').length;
const wedged = all.filter((hit) => hit.kind === 'function-word').length;
console.log(
  `Latin words in Arabic prose that do not belong there: ${all.length} (${welded} welded to Arabic letters, ` +
    `${wedged} English function words wedged into an Arabic sentence, ${all.length - welded - wedged} free-standing words the source never uses)`
);
if (byCourse.length) {
  if (skippedPages.length) {
    console.log(
      'Pages whose source covers too little of them to compare: ' +
        skippedPages.map((row) => `${row.course} ${row.skipped}`).join(', ')
    );
  }
  console.log('By course: ' + byCourse.map((row) => `${row.course} ${row.count} (${row.glued} welded)`).join(', '));
  const sample = all
    .slice()
    .sort((a, b) => Number(b.glued) - Number(a.glued))
    .slice(0, flags.limit);
  console.log('Sample:');
  for (const hit of sample) {
    console.log(`  ${hit.page}:${hit.line}  ${hit.glued ? 'glued' : 'word'}  ${hit.token}  ${hit.excerpt}`);
  }
}
process.exit(flags.gate && all.length ? 1 : 0);
