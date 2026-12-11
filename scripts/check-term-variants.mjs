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
import {
  ARABIC,
  LATIN,
  arabicKey,
  englishKey,
  matchKey,
  tidy,
  splitGloss,
  extractSites,
  foldConjunction,
  foldKey,
  foldPronoun,
  loadStructurePatterns,
  loadSenseSplits,
  setStructurePatterns,
} from './lib/gloss-shapes.mjs';

// The repo the check runs against. Resolved from the script's own path unless
// --root says otherwise, so the file can be run from anywhere, including a copy
// that sits outside the worktree it is checking.
let root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let contentRoot = path.join(root, 'content');
let sourceRoot = path.join(root, 'content-src');


function usage(message) {
  if (message) console.error(message + '\n');
  console.error(`Usage: node scripts/check-term-variants.mjs <course> [--raw] [--headings] [--strict] [--json]
                                      [--plain] [--root <repo>] [--glossary <file>] [--pages <dir>]
                                      [--max-words N] [--limit N]
       node scripts/check-term-variants.mjs --all [--no-headings] [--json]`);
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
{
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === '--raw') flags.raw = true;
    else if (arg === '--strict') flags.strict = true;
    else if (arg === '--json') flags.json = true;
    else if (arg === '--all') flags.all = true;
    else if (arg === '--no-headings') flags.noHeadings = true;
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
setStructurePatterns(loadStructurePatterns(root));
if (flags.root) {
  root = path.resolve(flags.root);
  contentRoot = path.join(root, 'content');
  sourceRoot = path.join(root, 'content-src');
  if (!fs.existsSync(contentRoot)) usage(`--root ${flags.root} has no content/ directory`);
}

// ---------------------------------------------------------------- normalising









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
  // Some courses keep their text outside content/: go-tour's Arabic lives in
  // src/lib/tour/translations against English in src/lib/tour/source.json. No
  // gloss shape exists there, so a reader would find nothing to compare, but the
  // message should name the tree that was found rather than say "no pages".
  const alternates = [
    path.join(root, 'src', 'lib', 'tour', 'translations'),
    path.join(sourceRoot, course, 'translations'),
  ];
  for (const dir of alternates) {
    if (fs.existsSync(dir)) {
      return { dir, files: [], alternate: path.relative(root, dir) };
    }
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
      const target = foldKey(name, known);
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
  const { dir: pagesDir, files, alternate } = resolvePages(course);
  const glossary = readGlossary(course);
  if (!files.length) {
    throw new Error(alternate
      ? `no pages under content/${course}; this course keeps its text in ${alternate}/ instead,`
        + ' which carries no gloss pairs, so there is nothing to compare'
      : `no pages found for ${course}`);
  }

  const { sites, stats } = extractSites(files, {
    maxWords: flags.maxWords,
    withHeadings: flags.headings,
    withPlain: flags.plain,
    root,
  });

  // A term whose two Arabic names are two settled senses is not a variant. The
  // table lives in docs/term-variants.md and is read here, so the doc and the
  // tool cannot disagree.
  const senseSplits = loadSenseSplits(root);
  const splitByTerm = new Map(senseSplits.map((split) => [matchKey(split.en), split]));
  const isSplit = (en, names) => {
    const split = splitByTerm.get(matchKey(en));
    return split && names.every((name) => split.keys.has(name.key)) ? split : null;
  };

  // 1. The glossary against itself. Two entries for one English term under two
  // Arabic names is the conflict; two entries that say the same thing in another
  // form (with or without the article) is housekeeping, counted apart.
  const glossaryGroups = groupNames(glossary.entries, (entry) => englishKey(entry.en, true), (entry) => entry.ar);
  const glossaryConflicts = [];
  const glossaryRepeats = [];
  const splitRows = [];
  for (const [en, names] of glossaryGroups) {
    const entries = names.reduce((n, name) => n + name.count, 0);
    if (names.length > 1) {
      const split = isSplit(en, names);
      if (split) splitRows.push({ en, names, split });
      else glossaryConflicts.push({ en, names });
    } else if (entries > 1) glossaryRepeats.push({ en, ar: names[0].raw, entries });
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
    if (names.length < 2) continue;
    const split = isSplit(en, names);
    if (split) {
      if (!splitRows.some((row) => row.en === en)) splitRows.push({ en, names, split });
      continue;
    }
    pageVariants.push({ en, names });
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
    const split = splitByTerm.get(matchKey(en));
    const strays = names.filter((name) => !entryNames.has(foldKey(name.key, entryNames))
      && !(split && split.keys.has(name.key)));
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
  // The gap is about terms, not titles: a section heading the structural list
  // does not already strip ("Solution (الحل)", an exercise title) is not a term
  // the glossary is missing. Prose gaps are counted, heading gaps are only sized.
  const proseGroups = groupNames(
    sites.filter((site) => site.kind !== 'heading'),
    (site) => englishKey(site.en),
    (site) => site.ar,
    (site) => ({ file: site.file, line: site.line, raw: tidy(site.ar), kind: site.kind }),
  );
  const unglossed = [];
  for (const [en, names] of proseGroups) {
    if (byMatchKey.has(matchKey(en))) continue;
    unglossed.push({ en, names });
  }
  let headingUnglossed = 0;
  for (const [en] of pageGroups) {
    if (proseGroups.has(en)) continue;
    if (byMatchKey.has(matchKey(en))) continue;
    headingUnglossed += 1;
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
    senseSplits: splitRows,
    variantSites: pageVariants.reduce((n, row) => n + siteCount(row), 0),
    drift,
    driftSites: drift.reduce((n, row) => n + siteCount(row), 0),
    numberForms,
    numberSites: numberForms.reduce((n, row) => n + siteCount(row), 0),
    unglossed,
    headingUnglossed,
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
  printRows('DRIFT: the pages name it something the glossary does not', result.drift, result.drift.length, true, true);
  printRows('NUMBER FORMS: the entry\'s term written in the other number', result.numberForms, flags.limit, flags.raw, true);

  if (result.glossaryTerms && (result.unglossed.length || result.headingUnglossed)) {
    console.log(`\nNOT IN THE GLOSSARY: ${result.unglossed.length} prose terms have no entry (a gap, not a conflict)`);
    if (result.headingUnglossed) {
      console.log(`  (${result.headingUnglossed} heading-only pairs have no entry either; a heading is a title,`
        + ' so those are sized here and not counted as a term gap)');
    }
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
    const headingsForced = !flags.headings && !flags.noHeadings;
    if (!flags.noHeadings) flags.headings = true;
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
      console.log(
        `${'course'.padEnd(24)}${pad('pages', 6)}${pad('glosses', 9)}${pad('terms', 7)}${pad('sites', 7)}`
        + `${pad('drift', 7)}${pad('glossary', 10)}${pad('repeats', 9)}${pad('clashes', 9)}`,
      );
      for (const row of summary) {
        if (row.error) {
          console.log(`${row.course.padEnd(24)} skipped: ${row.error}`);
          continue;
        }
        // A zero that means "I could not look" and a zero that means "I looked
        // and it is clean" must not print the same.
        const seen = row.glossSites > 0 ? row.glossSites : 'unseen';
        // "none" and "0" are different answers: a course with no glossary file
        // cannot have a clash with one, and a course with a glossary and no
        // clash has been checked.
        console.log(
          row.course.padEnd(24)
          + pad(row.pages, 6)
          + pad(seen, 9)
          + pad(row.pageVariants.length, 7)
          + pad(row.variantSites, 7)
          + pad(row.driftSites, 7)
          + pad(row.glossaryTerms ? row.glossaryTerms : 'none', 10)
          + pad(row.glossaryRepeats.length, 9)
          + pad(row.glossaryConflicts.length, 9),
        );
      }
      console.log('\nterms and sites: one English term under two Arabic names. drift: gloss sites that'
        + ' disagree with their entry. glossary: terms in the course glossary, or none. repeats:'
        + ' terms entered twice under the same name. clashes: terms entered twice under two names.');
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
