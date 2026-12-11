#!/usr/bin/env node
// Checks that every bold English gloss on a page appears in that page's own
// source text.
//
// The terminology standard asks for the English term the source actually uses,
// not a synonym recalled from memory. A glossed term that never occurs in
// content-src is therefore either a synonym the source does not use or a term
// invented outright, and both read as confidently wrong labels to a reader who
// knows the source.
//
// A correct gloss against a misspelled source can be excused by an entry in
// scripts/gloss-allowlist.json (page, term, reason); excused terms are printed,
// never silent.
//
// This is a reading aid, not a replacement for the reading: a hit only means
// the words are there somewhere on the page's source. Word order, sense and
// whether the term labels the right thing are still the reviewer's call.
//
// Usage:
//   node scripts/check-glosses.mjs <course>          # e.g. crafting-interpreters
//   node scripts/check-glosses.mjs --all             # every course, summary only
//   node scripts/check-glosses.mjs <course> --file content/<course>/<page>.md
//   node scripts/check-glosses.mjs <course> --json
//
// A course whose English lives outside the repo layout may commit
// content-src/<course>/source-map.json (page slug -> source path).
//
// Exit code is 1 when a gloss does not appear in the source, so it can gate a
// push. --strict also fails on Arabic-first bold terms. A course that resolves
// no source file, or turns up no gloss at all, also exits 1: a checker that
// passes vacuously is worse than no checker. In --all mode those courses are
// listed and only a miss fails the run.

import fs from 'node:fs';
import { everyWordPresent } from './lib/gloss-match.mjs';
import { extractSites, loadStructurePatterns, setStructurePatterns } from './lib/gloss-shapes.mjs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const contentRoot = path.join(root, 'content');
const sourceRoot = path.join(root, 'content-src');

const allowlistPath = path.join(root, 'scripts/gloss-allowlist.json');

const ARABIC = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
// Bold, or bold-italic (***term***), which the pages use for the same thing.
const SPAN = /\*{2,3}([^*\n]+?)\*{2,3}/g;

function usage(message) {
  if (message) console.error(message + '\n');
  console.error(`Usage: node scripts/check-glosses.mjs <course> [--file <page>] [--json] [--strict] [--limit N]
       node scripts/check-glosses.mjs --all [--json]`);
  process.exit(2);
}

const args = process.argv.slice(2);
const flags = { json: false, strict: false, all: false, limit: 200, file: null };
const positional = [];
for (let i = 0; i < args.length; i += 1) {
  const arg = args[i];
  if (arg === '--json') flags.json = true;
  else if (arg === '--strict') flags.strict = true;
  else if (arg === '--all') flags.all = true;
  else if (arg === '--limit') flags.limit = Number(args[++i]);
  else if (arg === '--file') flags.file = args[++i];
  else if (arg.startsWith('-')) usage(`Unknown option ${arg}`);
  else positional.push(arg);
}
if (!flags.all && positional.length !== 1) usage('Give one course name, or --all.');

// The same normalisation used by hand when auditing pages: case, quote and
// dash style, markdown emphasis, HTML tags, inline code and punctuation all
// vary between a page and its source without changing the term.
function normalize(text) {
  return text
    .toLowerCase()
    // Accents on Latin letters are spelling, not content: the source writes
    // Lamé's Theorem and a page may write Lame's theorem.
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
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
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\u0600-\u06FF]/g, '');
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
/** Mapped source paths that the map names but the repository does not contain. */
const missingMapped = new Set();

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
    // Some courses keep their source as HTML (xv6) or as .xhtml (sicp), so try
    // the same path with either extension before giving up on it.
    const variants = candidate.endsWith('.md')
      ? [candidate, `${candidate.slice(0, -3)}.html`, `${candidate.slice(0, -3)}.xhtml`]
      : [candidate];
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
      push(path.join(chapterDir, 'index.html'));
      // A chapter page is merged from every section file beside its index, so a
      // term can live in any of them. Reading only the first reported terms
      // that the chapter does define as misses, which is the wrong direction
      // for a gate.
      //
      // Some courses keep their sections as HTML rather than Markdown (xv6,
      // pgexercises), so the walk takes both and keeps one file per section:
      // the Markdown when a course ships both renderings of the same page.
      // Every rendering of every section counts: some courses ship the same
      // page as both Markdown and HTML and the two are not always identical
      // (sicp keeps footnotes only in its .xhtml), so a term may live in either.
      const sections = fs
        .readdirSync(chapterDir)
        .filter((name) => /\.(md|html|xhtml)$/.test(name) && !/^index\.(md|html|xhtml)$/.test(name))
        .sort(naturalCompare);
      for (const section of sections) push(path.join(chapterDir, section));
    }
    // Some courses keep a chapter flat: chapter--section.md beside the other
    // chapters, with no directory to read. A chapter index page then still
    // draws on every one of its sections.
    if (parts[parts.length - 1] === 'index') {
      const flat = path.join(sourceRoot, course);
      if (fs.existsSync(flat) && fs.statSync(flat).isDirectory()) {
        const prefix = `${parts[0]}--`;
        const sections = fs
          .readdirSync(flat)
          .filter((name) => name.startsWith(prefix) && /\.(md|html|xhtml)$/.test(name))
          .sort(naturalCompare);
        for (const section of sections) push(path.join(flat, section));
      }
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
        if (!fs.existsSync(path.resolve(root, entry)) && !fs.existsSync(path.resolve(sourceRoot, course, entry))) {
          missingMapped.add(entry);
        }
      }
      if (candidates.length) break;
    }
  }
  return candidates;
}

function latinRatio(text) {
  const latin = (text.match(/[A-Za-z]/g) || []).length;
  const arabic = (text.match(/[\u0600-\u06FF\u0750-\u077F]/g) || []).length;
  if (!latin && !arabic) return 0;
  return latin / (latin + arabic);
}

// A gloss is bold text whose parenthetical partner is the other language: the
// standard's `**English term (العربيّة)**`, or the same written the wrong way
// round. Bold text with a parenthetical that is not a translation is emphasis
// or a cross-reference and is skipped, so the check does not drown in noise.
function glossesOf(pageFile) {
  const { sites } = extractSites([pageFile], { maxWords: 5, withHeadings: true, withPlain: true, root });
  return sites.map((site) => ({
    term: site.en,
    line: site.line,
    arabicFirst: site.order === 'arabic-first',
    kind: site.kind,
  }));
}

function pageFiles(course) {
  const dir = path.join(contentRoot, course);
  return fs
    .readdirSync(dir)
    .filter((name) => name.endsWith('.md'))
    .sort(naturalCompare)
    .map((name) => path.join(dir, name));
}

// Source typos are a small, named set: a correct gloss against a misspelled
// source is excused for that page and that term, with a reason, and the excuse
// is printed. It never becomes a blanket tolerance.
// Allowlist entries are namespaced per course, so an excuse recorded for one
// course can never silence a gloss in another. An entry's course comes from an
// explicit `course` field or from its page path (content/<course>/...). A course
// with no entries gets an empty map: strict, never permissive.
function loadAllowlist(course) {
  if (!fs.existsSync(allowlistPath)) return new Map();
  const entries = JSON.parse(fs.readFileSync(allowlistPath, 'utf8'));
  const scoped = new Map();
  for (const entry of entries) {
    const entryCourse = entry.course ?? (entry.page ?? '').split('/')[1];
    if (entryCourse !== course) continue;
    scoped.set(`${entry.page}::${normalize(entry.term)}`, entry.reason);
  }
  return scoped;
}

function checkCourse(course) {
  const files = flags.file ? [path.resolve(flags.file)] : pageFiles(course);
  const allowlist = loadAllowlist(course);
  const result = {
    course,
    pages: files.length,
    // Every distinct source file the course was checked against. A page that
    // reads its chapter's whole source set reports the chapter's files here,
    // so a walk that quietly stops at the index shows up in --json.
    sourcesChecked: 0,
    pagesWithoutSource: [],
    glosses: 0,
    glossesUnverified: 0,
    arabicFirstUnverified: 0,
    misses: [],
    excused: [],
    arabicFirst: [],
  };

  const resolvedSources = new Set();
  for (const file of files) {
    const sources = sourceFilesFor(course, file);
    for (const source of sources) resolvedSources.add(path.resolve(source));
    const page = path.relative(root, file);
    if (!sources.length) {
      result.pagesWithoutSource.push(page);
      // Count what could not be checked: a course reported as "0 glosses" reads
      // like a course with nothing to verify, which is the opposite of the truth.
      for (const gloss of glossesOf(file)) {
        if (gloss.kind === 'heading') {
          result.headings += 1;
          continue;
        }
        result.glossesUnverified += 1;
        if (gloss.arabicFirst) result.arabicFirstUnverified += 1;
      }
      continue;
    }
    const sourceText = normalize(sources.map((s) => fs.readFileSync(s, 'utf8')).join('\n\n'));
    const sourceLoose = loose(sourceText);
    for (const gloss of glossesOf(file)) {
      // A heading is a translated title, and a title legitimately differs from
      // the source's wording; only a term gloss is a claim the source has to
      // support. Headings are counted apart and never fail the run.
      if (gloss.kind === 'heading') {
        result.headings += 1;
        continue;
      }
      result.glosses += 1;
      if (gloss.arabicFirst) {
        const key = `${page.split(path.sep).join('/')}::${normalize(gloss.term)}`;
        const reason = allowlist.get(key);
        if (reason) result.excused.push({ page, line: gloss.line, term: gloss.term, reason });
        else result.arabicFirst.push({ page, line: gloss.line, term: gloss.term });
        continue;
      }
      const termNormalized = normalize(gloss.term);
      if (
        !sourceText.includes(termNormalized) &&
        !sourceLoose.includes(loose(gloss.term)) &&
        !everyWordPresent(termNormalized, sourceText)
      ) {
        const key = `${page.split(path.sep).join('/')}::${normalize(gloss.term)}`;
        const reason = allowlist.get(key);
        if (reason) result.excused.push({ page, line: gloss.line, term: gloss.term, reason });
        else result.misses.push({ page, line: gloss.line, term: gloss.term, source: path.relative(root, sources[0]) });
      }
    }
  }
  result.sourcesChecked = resolvedSources.size;
  // A course that resolves no source, or yields no gloss at all, has not been
  // checked, and must not look as if it passed.
  // Three states, not two. No source tree at all, a source tree the gate could
  // not match a page to, and a course with both but no glosses are different
  // problems with different owners: the second is a tool gap.
  if (result.pagesWithoutSource.length === result.pages) {
    const tree = path.join(sourceRoot, course);
    const rel = path.relative(root, tree);
    const hasTree = fs.existsSync(tree) && fs.statSync(tree).isDirectory();
    const map = sourceMapFor(course);
    const importer = `scripts/import-${course}.mjs`;
    const canImport = fs.existsSync(path.join(root, importer));
    if (!hasTree && map.size === 0) {
      result.sourceState = 'absent';
      result.vacuous = 'no source in content-src to align against';
    } else {
      result.sourceState = 'unmatched';
      // Say which of the ways it failed, because the fix differs: a source map
      // whose files are build artifacts needs the importer run; a tree of only
      // metadata needs the source fetched; a tree of one unreadable format is a
      // format gap in this gate.
      const pageFiles = hasTree
        ? fs.readdirSync(tree, { withFileTypes: true, recursive: true })
            .filter((e) => e.isFile() && e.name.toLowerCase() !== 'readme.md')
            .map((e) => path.extname(e.name).toLowerCase())
        : [];
      const exts = [...new Set(pageFiles.filter((e) => e && e !== '.json'))];
      const readable = exts.some((e) => e === '.md' || e === '.html' || e === '.htm');
      const sourceJson = path.join(tree, 'source.json');
      if (map.size && !readable) {
        result.vacuous = `source-map.json names ${map.size} source files and none of them is in the repository`
          + (canImport ? `; they are build artifacts of ${importer}, so run it before checking this course` : '');
      } else if (readable) {
        result.vacuous = `${rel}/ holds ${exts.join(', ')} but no page matched a file in it`;
      } else if (fs.existsSync(sourceJson)) {
        const lessons = JSON.parse(fs.readFileSync(sourceJson, 'utf8')).length;
        result.vacuous = `${rel}/source.json holds the source HTML for ${lessons} lessons, but this gate aligns .md and .html files on disk and does not read it`;
      } else {
        result.vacuous = `${rel}/ holds no page sources`
          + (exts.length ? ` (only ${exts.join(', ')})` : '')
          + (canImport ? `; they are build artifacts of ${importer}, so run it before checking this course` : '');
      }
    }
  } else if (result.glosses === 0) {
    result.sourceState = 'checked';
    result.vacuous = 'found no glosses';
  } else {
    result.sourceState = 'checked';
  }
  return result;
}

function printCourse(result, label) {
  const { course, pages, pagesWithoutSource, glosses, misses, excused, arabicFirst } = result;
  console.log(
    `${label}: ${pages} pages, ${glosses} glosses, ${misses.length} not in source, ${arabicFirst.length} Arabic-first bold terms` +
      (result.headings ? `, ${result.headings} heading pairs counted apart` : '') +
      (excused.length ? `, ${excused.length} excused by scripts/gloss-allowlist.json` : '') +
      (pagesWithoutSource.length ? `, ${pagesWithoutSource.length} pages with no source file` : ''),
  );
  for (const miss of misses.slice(0, flags.limit)) {
    console.log(`  ${miss.page}:${miss.line}  "${miss.term}"  (not in ${miss.source})`);
  }
  for (const item of excused.slice(0, flags.limit)) {
    console.log(`  excused  ${item.page}:${item.line}  "${item.term}"  - ${item.reason}`);
  }
  if (misses.length > flags.limit) console.log(`  ... ${misses.length - flags.limit} more`);
  if (result.glossesUnverified) {
    console.log(
      `  ${result.glossesUnverified} glosses on ${pagesWithoutSource.length} pages were NOT verified` +
        (result.arabicFirstUnverified ? `, ${result.arabicFirstUnverified} of them Arabic-first bold` : ''),
    );
  }
  if (result.vacuous) {
    console.log(`  UNVERIFIABLE: ${result.vacuous} - nothing on this course was verified, so its 0 misses means nothing`);
  }
  if (missingMapped.size) {
    const [first] = [...missingMapped];
    const importer = `scripts/import-${course}.mjs`;
    console.log(
      `  source-map.json names ${missingMapped.size} source files that are not in the repository, starting with ${first}` +
        (fs.existsSync(path.join(root, importer)) ? `; they are build artifacts of ${importer}, so run it before checking this course` : ''),
    );
  }
  for (const page of pagesWithoutSource.slice(0, 5)) console.log(`  no source file found for ${page}`);
  if (pagesWithoutSource.length > 5) console.log(`  ... ${pagesWithoutSource.length - 5} more without a source file`);
  for (const item of arabicFirst.slice(0, flags.limit)) {
    console.log(`  ${item.page}:${item.line}  Arabic-first bold: "${item.term}"`);
  }
}

const courses = flags.all
  ? fs.readdirSync(contentRoot).filter((name) => fs.statSync(path.join(contentRoot, name)).isDirectory()).sort(naturalCompare)
  : positional;

const results = courses.map((course) => {
  if (!fs.existsSync(path.join(contentRoot, course))) usage(`No such course: ${course}`);
  return checkCourse(course);
});

if (flags.json) {
  console.log(JSON.stringify(flags.all ? results : results[0], null, 2));
} else if (flags.all) {
  const totals = results.reduce(
    (acc, r) => ({
      pages: acc.pages + r.pages,
      glosses: acc.glosses + r.glosses,
      misses: acc.misses + r.misses.length,
      arabicFirst: acc.arabicFirst + r.arabicFirst.length,
    }),
    { pages: 0, glosses: 0, misses: 0, arabicFirst: 0 },
  );
  for (const result of results) {
    if (result.misses.length || result.arabicFirst.length) printCourse(result, result.course);
  }
  // A course with no source, or with no glosses, cannot fail and cannot pass:
  // it is unverified. Say so separately instead of letting its zero sit in a
  // total next to courses that were actually read.
  const unverified = results.filter((r) => r.vacuous);
  const checked = results.filter((r) => !r.vacuous);
  const clean = checked.filter((r) => !r.misses.length);
  const unverifiedGlosses = unverified.reduce((sum, r) => sum + r.glossesUnverified, 0);
  console.log(
    `\nAll courses: ${totals.pages} pages, ${totals.glosses} glosses, ${totals.misses} not in source, ${totals.arabicFirst} Arabic-first`,
  );
  console.log(
    `Checked and clean: ${clean.length} courses, ${clean.reduce((sum, r) => sum + r.glosses, 0)} glosses verified`,
  );
  if (checked.length !== clean.length) {
    console.log(
      `Checked with misses: ${checked.length - clean.length} courses, ${totals.misses} glosses not in source`,
    );
  }
  const unmatched = unverified.filter((r) => r.sourceState === 'unmatched');
  const absent = unverified.filter((r) => r.sourceState !== 'unmatched');
  console.log(
    `Not checked: ${unverified.length} courses, ${unverifiedGlosses} glosses never verified` +
      (unverifiedGlosses === 0 ? ' (their pages carry no glosses)' : ''),
  );
  if (unmatched.length) {
    console.log(
      `  of those, ${unmatched.length} HAVE a source the gate could not read or match, which is a tool problem: `
        + unmatched.map((r) => r.course).join(', '),
    );
  }
  if (absent.length) {
    console.log(`  and ${absent.length} have no source tree at all: ${absent.map((r) => r.course).join(', ')}`);
  }
} else {
  printCourse(results[0], results[0].course);
}

// A single course must actually have been checked: no source resolved, or no
// gloss found, is a failure, not a pass. A library-wide sweep reports those
// courses but only fails on a miss, since untouched courses are expected there.
const vacuous = results.filter((r) => r.vacuous);
const failed = flags.all
  ? results.some((r) => r.misses.length) || (flags.strict && results.some((r) => r.arabicFirst.length))
  : Boolean(results[0].vacuous) ||
    results[0].misses.length > 0 ||
    (flags.strict && results[0].arabicFirst.length > 0);
if (flags.all && vacuous.length) {
  console.log(
    `\n${vacuous.length} courses were not checked, so nothing about them is established: ` +
      vacuous.map((r) => `${r.course} (${r.vacuous})`).join(', '),
  );
}
process.exit(failed ? 1 : 0);
