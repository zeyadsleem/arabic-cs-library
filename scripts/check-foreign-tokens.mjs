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
const flags = { all: false, json: false, summary: false, gate: false, staged: false, selfTest: false, writeBaseline: false, limit: 25 };
const positional = [];
for (let i = 0; i < args.length; i += 1) {
  const arg = args[i];
  if (arg === '--all') flags.all = true;
  else if (arg === '--json') flags.json = true;
  else if (arg === '--summary') flags.summary = true;
  else if (arg === '--gate') flags.gate = true;
  else if (arg === '--staged') flags.staged = true;
  else if (arg === '--self-test') flags.selfTest = true;
  else if (arg === '--write-baseline') {
    flags.writeBaseline = true;
    flags.all = true;
  }
  else if (arg === '--limit') flags.limit = Number(args[++i]);
  else if (arg.startsWith('-')) usage(`Unknown option ${arg}`);
  else positional.push(arg);
}
if (!flags.all && !flags.staged && !flags.selfTest && positional.length !== 1) {
  usage('Give one course name, --all, --staged, or --self-test.');
}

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
    // A link definition's destination is an href: markup, not prose. The
    // label stays, so an anchor's text is still checked, and so is every
    // other word on the line.
    .replace(/^\s{0,3}\[[^\]]+\]:\s*\S+/, ' ')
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

const HYPHEN = /[\u002D\u2010\u2011]/;
const TATWEEL = '\u0640';
// The particles the standard allows to sit against a Latin word with a tatweel
// and no space: بـ لـ كـ فـ.
const JOINING_PARTICLES = new Set(['\u0628', '\u0644', '\u0643', '\u0641']);

function arabicRunStart(text, endIndex) {
  let i = endIndex;
  while (i >= 0 && ARABIC_LETTER.test(text[i])) i -= 1;
  return i + 1;
}

function arabicRunEnd(text, startIndex) {
  let i = startIndex;
  while (i < text.length && ARABIC_LETTER.test(text[i])) i += 1;
  return i;
}

// One glued boundary as a reader sees it. The rule is about the boundary, not
// about which dash was typed: ASCII hyphen, U+2010 and U+2011 all count, and so
// does a hyphen with the Arabic on the left, which a token rule that starts at a
// Latin letter would never reach. The tatweel follows the standard's own split:
// the four particles stay exempt, and anything else against a Latin word with no
// space is welded, the article الـ above all.
function weldAt(text, match) {
  const token = match[0];
  const start = match.index;
  const end = start + token.length;
  const before = text[start - 1] || '';
  const after = text[end] || '';

  if (HYPHEN.test(after) && ARABIC_LETTER.test(text[end + 1] || '')) {
    return { welded: true, label: text.slice(start, arabicRunEnd(text, end + 1)) };
  }
  if (HYPHEN.test(before) && ARABIC_LETTER.test(text[start - 2] || '')) {
    return { welded: true, label: text.slice(arabicRunStart(text, start - 2), end) };
  }

  if (before === TATWEEL) {
    // Read the whole run of Arabic before the tatweel, not one character: a
    // particle may carry a conjunction (\u0648\u0643\u0640, \u0648\u0641\u0640), while the article does not
    // become a particle by having a letter in front of it (\u0628\u0627\u0644\u0640 is \u0627\u0644\u0640).
    const runStart = arabicRunStart(text, start - 2);
    const run = text.slice(runStart, start - 1);
    const particle = run.slice(-1);
    const head = run.slice(0, -1);
    const exempt = JOINING_PARTICLES.has(particle) && (head === '' || /^[\u0648\u0641]$/.test(head));
    if (exempt) return { welded: false, label: token };
    return { welded: true, label: text.slice(runStart, end) };
  }

  const wawPrefix = before === '\u0648' && !ARABIC_LETTER.test(text[start - 2] || '');
  const glued = (ARABIC_LETTER.test(before) && !wawPrefix) || ARABIC_LETTER.test(after);
  return { welded: glued, label: token };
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
      const weld = weldAt(prose, match);
      const glued = weld.welded;
      // A welded boundary is a defect of the boundary, not of the vocabulary:
      // the source using the word does not make "GB-\u062b\u0627\u0646\u064a\u0629" read as two words, so the
      // source never excuses one. A name or unit that belongs that way is
      // excused in scripts/foreign-token-allowlist.json instead. A free-standing
      // word is allowed the inflected forms a gloss legitimately quotes.
      const known = glued ? false : sourceUsesLoosely(words, prefixes, token);
      // Without a source there is nothing to compare a free-standing word to,
      // so only a token welded to Arabic letters is reported.
      if (known) continue;
      if (!found && !glued) continue;
      hits.push({
        page: path.relative(root, pageFile),
        line: index + 1,
        token: glued ? weld.label : token,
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

// The baseline is the welded damage that already exists, page by page and
// boundary by boundary. It may only ever shrink: the gate fails anything not in
// it, prints what is in it so the page's owner repairs it in the same push, and
// refuses to write a larger file than the one it found. An addition needs a
// written reason in the pull request that adds it, which is the whole point.
const baselinePath = path.join(root, 'scripts/foreign-token-baseline.json');

function loadBaseline() {
  if (!fs.existsSync(baselinePath)) return { pages: {}, total: 0, accepted: [] };
  const raw = JSON.parse(fs.readFileSync(baselinePath, 'utf8'));
  const pages = raw.pages || {};
  let total = 0;
  for (const tokens of Object.values(pages)) {
    for (const count of Object.values(tokens)) total += count;
  }
  return { pages, total, accepted: raw.accepted || [], free: raw.free || {} };
}

function shapeOf(label) {
  // Any reported tatweel boundary is the article family: the four particles are
  // exempt, so what is left is \u0627\u0644\u0640 with or without a preposition in front.
  if (label.includes(TATWEEL)) return 'article';
  if (/[-\u2010\u2011]/.test(label)) return 'hyphen';
  return 'adjacency';
}

function fixHint(shape) {
  if (shape === 'article') return 'put a space after the article: \u0627\u0644\u0640 word';
  if (shape === 'hyphen') return 'space the hyphen, or write the unit in Arabic';
  return 'separate the Arabic and the Latin with a space';
}

function countsByPage(hits) {
  const pages = {};
  for (const hit of hits) {
    if (hit.kind !== 'welded') continue;
    pages[hit.page] = pages[hit.page] || {};
    pages[hit.page][hit.token] = (pages[hit.page][hit.token] || 0) + 1;
  }
  return pages;
}

// The shapes the gate has to see, and the ones it has to leave alone. Run by
// prepush before the staged scan, so the rule is proved on every push rather
// than asserted in a comment.
const SELF_TEST = [
  ['welded', '\u0639\u0644\u0649gazillions \u0645\u0646 \u0627\u0644\u0623\u062c\u0647\u0632\u0629'],
  ['welded', '\u0625\u062c\u0631\u0627\u0621cedure \u0627\u0644\u062a\u0641\u062e\u064a\u0631'],
  ['welded', '\u0643\u0644 GB-\u062b\u0627\u0646\u064a\u0629 \u0645\u0646 \u0627\u0644\u062d\u0648\u0633\u0628\u0629'],
  ['welded', '\u0643\u0644 GB\u2011\u062b\u0627\u0646\u064a\u0629 \u0645\u0646 \u0627\u0644\u062d\u0648\u0633\u0628\u0629'],
  ['welded', '\u0643\u0644 GB\u2010\u062b\u0627\u0646\u064a\u0629 \u0645\u0646 \u0627\u0644\u062d\u0648\u0633\u0628\u0629'],
  ['welded', '\u0625\u0644\u0649 utility-\u064a\u0646 \u0645\u062e\u062a\u0644\u0641\u064a\u0646'],
  ['welded', '\u0623\u062f\u0627\u0629-utility \u0648\u0627\u062d\u062f\u0629'],
  ['welded', '\u0623\u062f\u0627\u0629\u2011utility \u0648\u0627\u062d\u062f\u0629'],
  ['welded', '\u0627\u0644\u0640scanner \u064a\u0642\u0631\u0623 \u0627\u0644\u0634\u064a\u0641\u0631\u0629'],
  ['welded', '\u0627\u0644\u0640VM \u064a\u0646\u0641\u0630'],
  ['clean', '\u0627\u0644\u0640 scanner \u064a\u0642\u0631\u0623 \u0627\u0644\u0634\u064a\u0641\u0631\u0629'],
  ['clean', '\u064a\u0646\u0628\u063a\u064a \u0644\u0640Adam \u0623\u0646 \u064a\u0642\u0627\u0631\u0628'],
  ['clean', '\u0644\u0646 \u062a\u0647\u0631\u0628 \u0645\u0639 Brad \u2014 \u0641\u0640Brad \u0648Jen'],
  ['clean', '\u0628\u0640Python \u0646\u0643\u062a\u0628 \u0648\u0643\u0640utility \u0623\u064a\u0636\u0627\u064b'],
  ['clean', '\u0648.NET\u060c \u0648Python \u0648Ruby'],
  ['clean', '\u0639\u0644\u0649 gazillions \u0645\u0646 \u0627\u0644\u0623\u062c\u0647\u0632\u0629'],
];

function weldedLabels(line) {
  const prose = proseOnly(line);
  const labels = [];
  LATIN_TOKEN.lastIndex = 0;
  let match;
  while ((match = LATIN_TOKEN.exec(prose)) !== null) {
    if (match[0].length < 2) continue;
    const weld = weldAt(prose, match);
    if (weld.welded) labels.push(weld.label);
  }
  return labels;
}

if (flags.selfTest) {
  let failed = 0;
  for (const [expected, line] of SELF_TEST) {
    const labels = weldedLabels(line);
    const got = labels.length ? 'welded' : 'clean';
    if (got !== expected) {
      failed += 1;
      console.log(`FAIL expected ${expected}, got ${got}: ${line} ${labels.length ? '(' + labels.join(', ') + ')' : ''}`);
    } else {
      console.log(`ok   ${expected.padEnd(6)} ${line}`);
    }
  }
  console.log(failed ? `${failed} of ${SELF_TEST.length} cases failed` : `all ${SELF_TEST.length} cases pass`);
  process.exit(failed ? 1 : 0);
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

// The keys a page can be named by: content/<course>/<path>.md, <path>.md, <slug>.
function pageKeys(page) {
  const parts = page.split('/');
  const relative = parts.length > 2 ? parts.slice(2).join('/') : page;
  const withoutExtension = relative.replace(/\.md$/, '');
  const slug = withoutExtension.split('/').pop();
  return [...new Set([page, relative, withoutExtension, slug])];
}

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

  // An allowlist row may name the page as a full path, as a course-relative path
  // or as the bare slug: the courses that keep the list write slugs, and a row
  // that silently stopped matching would be worse than no row at all.
  const excused = new Set();
  for (const entry of allowlistEntries()) {
    for (const key of pageKeys(entry.page)) excused.add(`${key}\u0000${entry.token}`);
  }
  const baseline = loadBaseline();
  const accepted = new Set((baseline.accepted ?? []).map((entry) => String(entry.token).toLowerCase()));
  const newFree = [];
  const newWelds = [];
  const knownWelds = [];
  const reportHits = [];
  for (const page of pages) {
    const course = page.split('/')[1];
    const result = foreignTokensIn(path.join(root, page), course);
    const seen = new Map();
    for (const hit of result.hits) {
      if (hit.kind !== 'welded') {
        // A Latin word standing alone in Arabic prose is allowed only when the
        // baseline names it, with a reason: a proper name, an acronym, a unit or
        // a code identifier. Anything else is a leaked English word, which is
        // the defect class this gate exists for.
        if (accepted.has(String(hit.token).toLowerCase())) reportHits.push(hit);
        else newFree.push(hit);
        continue;
      }
      if (pageKeys(hit.page).some((key) => excused.has(`${key}\u0000${hit.token}`))) continue;
      const allowed = (baseline.pages[hit.page] || {})[hit.token] || 0;
      const already = seen.get(hit.token) || 0;
      seen.set(hit.token, already + 1);
      if (already < allowed) knownWelds.push(hit);
      else newWelds.push(hit);
    }
  }

  console.log(
    `Foreign tokens on ${pages.length} page(s): ${newWelds.length} new welded, ${knownWelds.length} welded already in the baseline, ` +
      `${newFree.length} unaccepted Latin word(s) standing in Arabic prose, ${reportHits.length} accepted by the baseline. ` +
      `Baseline: ${accepted.size} accepted token(s), ${baseline.total} welded boundar(ies).`
  );

  if (knownWelds.length) {
    console.log('');
    console.log('Already in the baseline. Pre-existing damage, not caused by this push, but it is on a');
    console.log('page you are touching: repair it here and the baseline shrinks. Never add to the baseline.');
    for (const hit of knownWelds) {
      const shape = shapeOf(hit.token);
      console.log(`  ${hit.page}:${hit.line}  ${shape}  ${hit.token}  -> ${fixHint(shape)}`);
    }
  }

  if (newWelds.length) {
    console.log('');
    console.log('New welded boundaries. These fail the push:');
    for (const hit of newWelds) {
      const shape = shapeOf(hit.token);
      console.log(`  ${hit.page}:${hit.line}  ${shape}  ${hit.token}  ${hit.excerpt}`);
    }
    console.log('');
    console.log('A Latin fragment welded to Arabic is left behind by an edit inside the Arabic');
    console.log('sentence. Repair the sentence so the Arabic reads as it did before. For a name or');
    console.log('unit that legitimately sits against Arabic, record it in');
    console.log('scripts/foreign-token-allowlist.json with the page, the token and the reason.');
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

// Writing the baseline: current counts, but never a larger file than the one
// already committed. A page or a boundary that is not in the file yet, or that
// has grown, is an addition, and additions are refused here so they have to be
// argued for in a pull request instead of slipped in by regenerating.
if (flags.writeBaseline) {
  const current = countsByPage(all);
  // The very first run creates the file; every run after it may only shrink it.
  const first = !fs.existsSync(baselinePath);
  const existing = loadBaseline();
  const additions = [];
  for (const [page, tokens] of Object.entries(current)) {
    for (const [token, count] of Object.entries(tokens)) {
      const before = (existing.pages[page] || {})[token] || 0;
      if (count > before) additions.push({ page, token, before, after: count });
    }
  }
  if (additions.length && !first) {
    console.error('Refusing to grow the baseline. These are new boundaries:');
    for (const entry of additions) {
      console.error(`  ${entry.page}  ${entry.token}  ${entry.before} -> ${entry.after}`);
    }
    console.error('');
    console.error('Repair them instead. An addition to scripts/foreign-token-baseline.json needs a');
    console.error('written reason in the pull request that adds it.');
    process.exit(1);
  }
  const ordered = {};
  let total = 0;
  for (const page of Object.keys(current).sort()) {
    const tokens = {};
    for (const token of Object.keys(current[page]).sort()) {
      tokens[token] = current[page][token];
      total += current[page][token];
    }
    ordered[page] = tokens;
  }
  fs.writeFileSync(
    baselinePath,
    JSON.stringify(
      {
        note: existing.note,
        total,
        pages: ordered,
        accepted: existing.accepted ?? [],
        free: existing.free ?? {},
      },
      null,
      2
    ) + '\n'
  );
  console.log(`Baseline written: ${total} boundaries on ${Object.keys(ordered).length} pages (was ${existing.total}).`);
  process.exit(0);
}

// The gate's verdict, computed once. A welded boundary is judged against the
// per-page baseline; a Latin word standing alone in Arabic prose is judged
// against the accepted list, where every entry carries the reason it is allowed.
const acceptedTokens = new Set((loadBaseline().accepted ?? []).map((entry) => String(entry.token).toLowerCase()));
const freeBaseline = loadBaseline().free ?? {};
const unaccepted = [];
{
  const counts = new Map();
  for (const hit of all) {
    if (hit.kind === 'welded') continue;
    const token = String(hit.token);
    if (acceptedTokens.has(token.toLowerCase())) continue;
    const key = `${hit.page}\u0000${token}`;
    const allowed = (freeBaseline[hit.page] || {})[token] || 0;
    const seen = counts.get(key) || 0;
    counts.set(key, seen + 1);
    if (seen >= allowed) unaccepted.push(hit);
  }
}
const weldedOverBaseline = [];
{
  const counts = new Map();
  for (const hit of all) {
    if (hit.kind !== 'welded') continue;
    const key = `${hit.page}\u0000${hit.token}`;
    const allowed = (loadBaseline().pages[hit.page] || {})[hit.token] || 0;
    const seen = counts.get(key) || 0;
    counts.set(key, seen + 1);
    if (seen >= allowed) weldedOverBaseline.push(hit);
  }
}
const gateFails = weldedOverBaseline.length + unaccepted.length;

if (flags.json) {
  console.log(JSON.stringify({ total: all.length, unaccepted: unaccepted.length, courses: byCourse, skippedPages, hits: all }, null, 2));
  process.exit(flags.gate && gateFails ? 1 : 0);
}

if (flags.summary) {
  const welded = all.filter((hit) => hit.kind === 'welded').length;
  const wedged = all.filter((hit) => hit.kind === 'function-word').length;
  const acceptedCount = all.filter((hit) => hit.kind !== 'welded' && acceptedTokens.has(String(hit.token).toLowerCase())).length;
  console.log(
    `Latin words in Arabic prose: ${all.length} hit(s), ${unaccepted.length} unaccepted, ${weldedOverBaseline.length} welded over the baseline, ` +
      `${acceptedCount} allowed by ${acceptedTokens.size} accepted token(s)` +
      (flags.gate ? (gateFails ? '; gate: FAIL' : '; gate: pass') : '; report only, pass --gate to fail on anything new')
  );
  if (unaccepted.length) {
    const byToken = new Map();
    for (const hit of unaccepted) byToken.set(hit.token, (byToken.get(hit.token) || 0) + 1);
    const top = [...byToken.entries()].sort((x, y) => y[1] - x[1]).slice(0, flags.limit);
    console.log('Unaccepted, most frequent first: ' + top.map(([token, n]) => `${token} x${n}`).join(', '));
    for (const hit of unaccepted.slice(0, Math.min(flags.limit, 10))) {
      console.log(`  ${hit.page}:${hit.line}  ${hit.token}  ${hit.excerpt}`);
    }
  }
  process.exit(flags.gate && gateFails ? 1 : 0);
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

if (flags.gate && gateFails) {
  console.log('');
  console.log(`Gate: FAIL. ${gateFails} token(s) are not in scripts/foreign-token-baseline.json.`);
  console.log('Repair the text. If the token is a legitimate name, unit or code identifier, add it');
  console.log('to the baseline with the reason it is allowed; a leaked English word in an Arabic');
  console.log('sentence is repaired, not listed.');
  for (const hit of unaccepted.slice(0, flags.limit)) {
    console.log(`  ${hit.page}:${hit.line}  word  ${hit.token}  ${hit.excerpt}`);
  }
  for (const hit of weldedOverBaseline.slice(0, flags.limit)) {
    console.log(`  ${hit.page}:${hit.line}  welded  ${hit.token}  ${hit.excerpt}`);
  }
}
process.exit(flags.gate && gateFails ? 1 : 0);
