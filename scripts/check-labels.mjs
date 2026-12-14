#!/usr/bin/env node
// Every closing card's byline against the name its destination actually carries.
//
// A closing card names what the reader is being sent to, and there are two shapes
// of that name in this library:
//
//   a VIDEO   "الفيديو الثالث · تعليمات التحكم في التدفق"   -> the row's label
//   a PAGE    "النموّ المهني · هندسة السحابة"                -> the page's own title
//
// The shapes are not interchangeable and they are not judged against the same
// string. A card naming a video must match the destination row's label character
// for character, chrome included, because the class this check exists to catch is
// a card printing a different scheme for the same video ("الوحدة الثالثة" where
// the label reads "الفيديو الثالث"). A card naming a page must match that page's
// own title as the site prints it; judging those against a video label is what
// made a first run of this check report sixty-five chrome lines and twenty-four
// headings that were all legitimate cards (main, 14 Dec 14:02).
//
// A card that matches neither shape is not guessed at: it goes in a third list
// for a person to read.
//
// Report mode: exit status is 0 whatever it finds.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));

/** "/book/a/b/c/" from a card's url, whatever base or trailing slash it carries. */
function rowKey(url) {
  const parts = String(url || '').split('/').filter(Boolean);
  const at = parts.indexOf('book');
  if (at === -1 || parts.length < at + 4) return null;
  return '/' + parts.slice(at, at + 4).join('/') + '/';
}

/** The name a label or a byline carries, with whatever sits in front of the dot dropped. */
function nameOf(text) {
  const parts = String(text || '').split('·');
  return parts[parts.length - 1].trim();
}

/** Whether a card opens on a running ordinal, which is what makes it a video's name. */
// A card with no dot carries no name at all: whatever ordinal it opens on is all it says.
const ORDINAL_ONLY = (byline) => !String(byline).includes('·') && /^(الفيديو|الفصل|الوحدة|الجزء|الدرس|المحاضرة|فيديو الفصل)(\s|$)/.test(String(byline).trim());
// \b is not used on the Arabic alternation: JS word boundaries are ASCII-only, so
// /^الفصل\b/ never matches an Arabic letter run and the class silently never fires.
const ORDINAL_PREFIX = /^(الفيديو|الفصل|الوحدة|الجزء|الدرس|المحاضرة|فيديو الفصل)(\s|$)/;

const map = readJson(path.join(root, 'src', 'lib', 'video-map.json')).videos || {};
const labels = new Map();
for (const [url, row] of Object.entries(map)) {
  const key = rowKey(url);
  if (key && row && typeof row.label === 'string' && row.label.trim()) labels.set(key, row.label);
}

const headingCache = new Map();
/** The Arabic half of a destination page's own title, as the built page prints it. */
function heading(key) {
  if (!headingCache.has(key)) {
    const [book, chapter, slug] = key.split('/').filter(Boolean).slice(1);
    let title = '';
    try {
      title = readJson(path.join(root, 'src', 'lib', 'generated', 'sections', `${book}__${chapter}--${slug}.json`)).title || '';
    } catch {
      title = '';
    }
    const groups = [...title.matchAll(/[([\u0600-\u06FF][^)\]]*[)\]]/g)].map((m) => m[0].slice(1, -1).trim());
    headingCache.set(key, groups[0] || '');
  }
  return headingCache.get(key);
}

const specs = [];
const specDir = path.join(root, 'video', 'specs');
for (const book of fs.readdirSync(specDir)) {
  const dir = path.join(specDir, book);
  if (!fs.statSync(dir).isDirectory()) continue;
  for (const name of fs.readdirSync(dir)) {
    if (name.endsWith('.json')) specs.push({ id: `${book}/${name.replace(/\.json$/, '')}`, file: path.join(dir, name) });
  }
}

const videoFindings = [];
const pageFindings = [];
const third = [];
let compared = 0;
let matched = 0;
let unlabelled = 0;

for (const spec of specs) {
  let doc;
  try {
    doc = readJson(spec.file);
  } catch {
    continue;
  }
  for (const scene of doc.scenes || []) {
    if (scene.template !== 'closing') continue;
    const key = rowKey(scene.url);
    if (!key) continue;
    const label = labels.get(key);
    if (!label) {
      unlabelled += 1; // the destination carries no label, so no name to compare
      continue;
    }
    compared += 1;
    const byline = typeof scene.byline === 'string' ? scene.byline.trim() : '';
    const where = { spec: spec.id, scene: scene.id || '?', key, byline, label };
    if (byline === label) {
      matched += 1;
      continue;
    }
    const name = nameOf(byline);
    const pageHeading = heading(key);

    if (ORDINAL_ONLY(byline)) {
      videoFindings.push({ ...where, why: 'names the destination by an ordinal alone, with no subject' });
    } else if (name === nameOf(label)) {
      videoFindings.push({ ...where, why: 'names the right video with the wrong chrome or ordinal in front of it' });
    } else if (pageHeading && (pageHeading.includes(name) || name.includes(pageHeading))) {
      if (name === pageHeading) matched += 1;
      else pageFindings.push({ ...where, heading: pageHeading, why: 'names the destination page, but not in the words that page prints' });
    } else if (ORDINAL_PREFIX.test(byline)) {
      videoFindings.push({ ...where, why: 'opens on an ordinal, so it names a video, but not the video that page carries' });
    } else {
      third.push({ ...where, heading: pageHeading, why: 'matches neither shape' });
    }
  }
}

if (process.argv.includes('--tsv')) {
  // One row per finding, for handing a group to a builder without re-deriving it.
  console.log('group\tpage_path\tcard\tcard_byline\trow_label\tpage_heading\twhy');
  const rows = [
    ['video', videoFindings],
    ['page', pageFindings],
    ['neither', third],
  ];
  for (const [group, list] of rows) {
    for (const f of list) {
      console.log([group, f.key, `${f.spec}#${f.scene}`, f.byline, f.label, f.heading || '', f.why].join('\t'));
    }
  }
  process.exit(0);
}

const findings = videoFindings.length + pageFindings.length + third.length;
console.log(
  `labels: ${compared} closing card(s) read; ${matched} name their destination correctly, ${findings} do not`
);
console.log(`  ${videoFindings.length} - cards naming a video, judged against the row's label`);
console.log(`  ${pageFindings.length} - cards naming a page, judged against the page's own title`);
console.log(`  ${third.length} - cards matching neither shape, for a person to read`);
if (unlabelled) console.log(`  (${unlabelled} more cards point at a page whose row carries no label, so nothing can be compared)`);

const dump = (title, list, extra) => {
  if (!list.length) return;
  console.log(`\n${title}`);
  for (const f of list) {
    console.log(`  - ${f.scene} (${f.spec}) -> ${f.key}`);
    console.log(`      card:  ${JSON.stringify(f.byline)}`);
    console.log(`      label: ${JSON.stringify(f.label)}`);
    if (extra && f.heading !== undefined) console.log(`      page:  ${JSON.stringify(f.heading)}`);
    console.log(`      ${f.why}`);
  }
};
dump('VIDEO-NAMING CARDS', videoFindings, false);
dump('PAGE-NAMING CARDS', pageFindings, true);
dump('NEITHER SHAPE', third, true);
console.log(`\nlabels: report only, exit 0. ${findings} finding(s).`);
