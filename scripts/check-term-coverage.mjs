#!/usr/bin/env node
// Which English terms a page's source uses but the page never names the
// glossary's way.
//
//   node scripts/check-term-coverage.mjs aosabook
//   node scripts/check-term-coverage.mjs aosabook --min 4 --limit 40
//   node scripts/check-term-coverage.mjs --all --json
//
// Report-only. It never edits, never fails the build, and exits 0 unless the
// course cannot be read (exit 2), so it can sit in a suite beside the checkers
// that do gate.
//
// Why it exists. check-term-variants reads gloss sites, so it can only see a term
// the translator marked. A page that names a term in unmarked prose twice, or a
// page that names it something the glossary does not, is invisible to it: on
// aosabook it reported one variant while the compiler was carried by two names
// across fifty lines. This checker uses the English source that content-src/ holds
// for the course: for each glossary row it counts the English term in the page's
// source and counts the row's Arabic on the page. A term the source uses many
// times and the page never writes is a page that named it something else, and each
// one is a place to read, not a verdict.
//
// What the output means, and the false positives it is known to produce:
//
//   1. The article. A row's headword carries no article (`بنية معمارية`) and the
//      pages write it with one (`البنية المعمارية`). Both sides are compared with
//      a leading ال stripped, but a row whose headword is a two-word phrase the
//      page always writes as an إضافة still shows up. architecture is flagged on
//      every page for this reason and is not a defect.
//   2. A different but correct word. `framework` is flagged on openmpi, which
//      writes إطار where the row says إطار عمل. That is one term in a shorter
//      form, not two names.
//   3. A term the page keeps in English. Product and protocol names, and terms a
//      chapter leaves untranslated on purpose, never appear in Arabic at all.
//   4. The source's own compounding. A term inside a longer English phrase in the
//      source (`cache` in `cache line`) counts, and the page may legitimately
//      render the whole phrase as one Arabic term.
//   5. The broken plural. A row's headword is a singular (`رزمة`) and the page
//      writes the broken plural (`الرُّزَم`), which is not the same string. The
//      check therefore also accepts the headword with its final ة/ه dropped, which
//      clears `bundles` on eclipse and `clones` on snowflock, and it can in
//      principle accept a stem that appears inside a different word; that is the
//      price of the fold and the reason this is a reading list.
//
// So read the flags as a reading list ordered by how often the source used the
// term. The useful signal is the top of the list: a term with tens of source
// mentions and zero page hits. Everything below about five is mostly noise.
//
// What it cannot see: a page that writes the row's Arabic once in a gloss and then
// uses another name in prose (one hit clears the row), and a term the glossary has
// no row for. Both are why the reading is still the work.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

const DIACRITICS = /[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640]/g;

function normArabic(s) {
  return s
    .replace(DIACRITICS, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[ؤئ]/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim();
}

const stripArticle = (s) => s.replace(/(^|[\s(])ال/g, '$1');

function countEnglish(text, term) {
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`(?<![a-z])${escaped}(?![a-z])`, 'g');
  return (text.match(re) || []).length;
}

function sourceFor(course, pageBase) {
  const candidates = [
    path.join(root, 'content-src', course, `${pageBase}.md`),
    path.join(root, 'content-src', course, `${pageBase.split('--')[0]}.md`),
  ];
  return candidates.find((p) => fs.existsSync(p)) || null;
}

function main() {
  const argv = process.argv.slice(2);
  const flags = argv.filter((a) => a.startsWith('--'));
  // a bare number is the value of --min or --limit, never a course name
  const positional = argv.filter((a) => !a.startsWith('--') && !/^\d+$/.test(a));
  const json = flags.includes('--json');
  const all = flags.includes('--all');
  const valueOf = (name) => {
    const inline = flags.find((f) => f.startsWith(`--${name}=`));
    if (inline) return Number(inline.split('=')[1]);
    const i = argv.indexOf(`--${name}`);
    if (i >= 0 && /^\d+$/.test(argv[i + 1] || '')) return Number(argv[i + 1]);
    return null;
  };
  const min = valueOf('min') ?? 3;
  const limit = valueOf('limit') ?? 60;

  const courses = all
    ? fs
        .readdirSync(path.join(root, 'content'), { withFileTypes: true })
        .filter((d) => d.isDirectory())
        .map((d) => d.name)
        .sort()
    : positional;
  if (courses.length === 0) {
    console.error('usage: node scripts/check-term-coverage.mjs <course> [--min N] [--limit N] [--json]');
    process.exit(2);
  }

  const report = [];
  for (const course of courses) {
    const dir = path.join(root, 'content', course);
    const glossaryPath = path.join(dir, 'glossary.json');
    if (!fs.existsSync(dir) || !fs.existsSync(glossaryPath)) {
      if (!all) console.error(`${course}: no content directory or no glossary.json`);
      continue;
    }
    const glossary = JSON.parse(fs.readFileSync(glossaryPath, 'utf8'));
    const terms = (glossary.terms || []).filter((t) => t.en && t.ar && t.en.length >= 4);
    const pages = fs
      .readdirSync(dir)
      .filter((f) => f.endsWith('.md'))
      .sort();
    let pagesWithSource = 0;
    const flagsOut = [];
    for (const page of pages) {
      const base = page.replace(/\.md$/, '');
      const src = sourceFor(course, base);
      if (!src) continue;
      pagesWithSource += 1;
      const enText = fs.readFileSync(src, 'utf8').toLowerCase();
      const arText = stripArticle(normArabic(fs.readFileSync(path.join(dir, page), 'utf8')));
      for (const t of terms) {
        const nEn = countEnglish(enText, t.en.toLowerCase());
        if (nEn < min) continue;
        const ar = stripArticle(normArabic(t.ar));
        const stem = ar.replace(/ه$/, '');
        const found = arText.includes(ar) || (stem.length >= 3 && arText.includes(stem));
        if (!found) flagsOut.push({ page: base, en: t.en, ar: t.ar, sourceMentions: nEn });
      }
    }
    flagsOut.sort((a, b) => b.sourceMentions - a.sourceMentions);
    report.push({
      course,
      pages: pages.length,
      pagesWithSource,
      flagged: flagsOut.length,
      flags: flagsOut.slice(0, limit),
    });
  }

  if (json) {
    console.log(JSON.stringify({ courses: report }, null, 2));
    return;
  }
  for (const r of report) {
    console.log(
      `${r.course}: ${r.pages} pages, ${r.pagesWithSource} with a source in content-src, ` +
        `${r.flagged} page/term pairs where the source names a term the page never writes the glossary's way`,
    );
    for (const f of r.flags) {
      console.log(`  ${String(f.sourceMentions).padStart(3)}x  ${f.page.padEnd(26)} ${f.en}  (glossary: ${f.ar})`);
    }
    console.log('  read the top of this list; below about five source mentions it is mostly noise (see the header)');
  }
}

main();
