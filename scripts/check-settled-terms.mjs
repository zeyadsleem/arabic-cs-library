#!/usr/bin/env node
/**
 * Does the library agree with the terminology standard?
 *
 * The input is the standard itself: the settled section of docs/terminology-standard.md
 * ("Terms settled, and the residuals we accept") is parsed for the pairs it rules on,
 * so a new ruling is audited as soon as it lands and nothing here needs editing.
 *
 * The evidence is the bold bilingual gloss, `English (عربي)`, because that is the page
 * saying what the term means. A bare word count is not used: the same Arabic word
 * carries ordinary senses, and counting it produces false positives.
 *
 * Usage: node scripts/check-settled-terms.mjs [--course <id>] [--json]
 * Exits 1 when any gloss uses a name the standard does not allow.
 */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const STANDARD = path.join(root, 'docs/terminology-standard.md');
const CONTENT = path.join(root, 'content');

const ARABIC = /[\u0600-\u06FF]/;
const normalize = (text) =>
  String(text || '')
    .replace(/[\u064B-\u0652\u0640]/g, '')
    .replace(/[^\u0600-\u06FF\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => (word.startsWith('ال') && word.length > 3 ? word.slice(2) : word));

// A gloss and the ruling can differ only in number (تعليمة / التعليمات), so compare stems.
const stem = (word) => word.replace(/(ات|ين|ون|ان|ها|ة)$/, '');
const sameName = (used, allowed) => {
  const u = normalize(used).map(stem).join(' ');
  const a = normalize(allowed).map(stem).join(' ');
  if (!a) return false;
  // The gloss may carry number or a pronoun suffix the ruling's citation form lacks.
  return u === a || u.includes(a) || u.startsWith(a) || a.startsWith(u);
};

/** Pairs the standard settles, read out of its own text. */
export function settledPairs(standardText) {
  const start = standardText.indexOf('## Terms settled');
  // No settled section yet is a missing input, not a clean library: say so and fail apart.
  if (start < 0) return null;
  const after = standardText.indexOf('\n## ', start + 3);
  const section = standardText.slice(start, after < 0 ? undefined : after);
  const pairs = new Map();
  const record = (english, arabic) => {
    const term = english.trim().toLowerCase().replace(/\s+/g, ' ');
    if (!term || !ARABIC.test(arabic)) return;
    // "العامل / العوامل" and "جملة, plural الجمل" both name allowed spellings.
    const names = arabic
      .split(/[/,]|\bplural\b/)
      .map((part) => part.trim())
      .filter((part) => ARABIC.test(part))
      .map((part) => (part.match(/^[\u0600-\u06FF\s]+/) || [''])[0].trim())
      .filter(Boolean);
    if (!names.length) return;
    const existing = pairs.get(term) || [];
    pairs.set(term, [...new Set([...existing, ...names])]);
  };
  // "operator is العامل / العوامل", "parameter is المعامل", "statement is جملة, plural الجمل"
  for (const match of section.matchAll(/([A-Za-z][A-Za-z ]{1,40}?)\s+is\s+([^.;*]*[\u0600-\u06FF][^.;*]*)/g)) {
    record(match[1].replace(/^.*\b(?:is|that)\s+/i, ''), match[2]);
  }
  // "commands keeps الأوامر", "مشغّل stays runner" (the runner side is not a term pair)
  for (const match of section.matchAll(/([A-Za-z][A-Za-z ]{1,40}?)\s+keeps\s+([^.;*]*[\u0600-\u06FF][^.;*]*)/g)) {
    record(match[1], match[2]);
  }
  return pairs;
}

const glossPattern = /<strong>([^<]{1,140})<\/strong>|\*\*([^*]{1,140})\*\*/g;
const pairPattern = /^([A-Za-z][A-Za-z0-9 .\-/&+*]*?)\s*\(([^)]*[\u0600-\u06FF][^)]*)\)$/;

export function findOutliers(rootDirectory, pairs, courseFilter) {
  const outliers = [];
  const walk = (directory) => {
    for (const entry of fs.readdirSync(directory, {withFileTypes: true})) {
      const full = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        if (!courseFilter || full.split(path.sep).includes(courseFilter)) walk(full);
        continue;
      }
      if (!/\.mdx?$/.test(entry.name)) continue;
      const text = fs.readFileSync(full, 'utf8');
      const page = path.relative(rootDirectory, full);
      const course = page.split(path.sep)[1];
      for (const match of text.matchAll(glossPattern)) {
        const inner = (match[1] || match[2] || '').trim();
        const pair = inner.match(pairPattern);
        if (!pair) continue;
        const english = pair[1].trim().toLowerCase().replace(/\s+/g, ' ');
        const arabic = pair[2].trim();
        const singular = english.replace(/s$/, '');
        const allowed = pairs.get(english) || pairs.get(singular);
        if (!allowed) continue;
        if (allowed.some((name) => sameName(arabic, name))) continue;
        outliers.push({course, page, english, used: arabic, expected: allowed.join(' / ')});
      }
    }
  };
  walk(path.join(rootDirectory, 'content'));
  return outliers;
}

if (process.argv[1] && process.argv[1].endsWith('check-settled-terms.mjs')) {
  const args = process.argv.slice(2);
  const courseIndex = args.indexOf('--course');
  const courseFilter = courseIndex >= 0 ? args[courseIndex + 1] : null;
  const asJson = args.includes('--json');
  const pairs = settledPairs(fs.readFileSync(STANDARD, 'utf8'));
  if (!pairs) {
    console.error('docs/terminology-standard.md has no "Terms settled" section, so there is nothing to audit against');
    process.exit(2);
  }
  const outliers = findOutliers(root, pairs, courseFilter);
  if (asJson) {
    console.log(JSON.stringify({terms: [...pairs].map(([en, ar]) => ({en, ar})), count: outliers.length, outliers}, null, 2));
  } else {
    console.log(`${pairs.size} settled term(s) read from docs/terminology-standard.md`);
    for (const outlier of outliers) {
      console.log(`${outlier.course} :: ${outlier.page} :: ${outlier.english} -> ${outlier.used} (expected ${outlier.expected})`);
    }
    console.log(`${outliers.length} gloss site(s) disagree with the standard`);
  }
  process.exit(outliers.length ? 1 : 0);
}
