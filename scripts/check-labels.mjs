#!/usr/bin/env node
// Every closing card's byline against the label its destination row carries.
//
// A card prints its destination's label, and the label is the site's own name for
// the video that page carries (video/known-issues.md). The two are written by
// different hands, in different commits, and nothing else in the tree connects
// them: a label corrected on its own silently invalidates every card that pointed
// at the old one, and a card built against a heading instead of a label looks
// right in its own diff. This is the check that reads both ends at once.
//
// Report mode, by design: exit status is 0 whatever it finds. The comparison is
// character for character, deliberately, because the class it exists to catch is
// a card printing a different naming scheme for the same page ("الوحدة الثالثة"
// where the label reads "الفيديو الثالث"). A fuzzy match would pass exactly that.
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


/** The name a label or a byline carries, with its chrome in front of the dot dropped. */
function nameOf(text) {
  const parts = String(text || '').split('·');
  return parts[parts.length - 1].trim();
}

/** The Arabic half of a destination page's own title, if it has one. */
function heading(key) {
  if (!headingCache.has(key)) {
    const [book, chapter, slug] = key.split('/').filter(Boolean).slice(1);
    let title = '';
    try {
      title = readJson(path.join(root, 'src', 'lib', 'generated', 'sections', book + '__' + chapter + '--' + slug + '.json')).title || '';
    } catch {
      title = '';
    }
    const groups = [...title.matchAll(/[([\u0600-\u06FF][^)\]]*[)\]]/g)].map((m) => m[0].slice(1, -1).trim());
    headingCache.set(key, groups[0] || '');
  }
  return headingCache.get(key);
}

/**
 * Why a card's byline is not its destination's label.
 *
 * The classes need different hands to fix: a chrome word is a label question, an
 * ordinal on its own is a card with no name on it, the heading is the mistake that
 * produced d6060abb81f, and anything else is a card naming a different page.
 */
function classify(byline, label, pageHeading) {
  const name = nameOf(byline);
  if (!name) return 'the card prints no byline at all';
  if (/^(الفصل|الفيديو|الجزء|الدرس|المحاضرة)\s*[0-9\u0660-\u0669]+$/.test(name) || /^[0-9\u0660-\u0669]+$/.test(name)) {
    return 'the byline names nothing but an ordinal';
  }
  if (name === nameOf(label)) return 'the name matches; only the chrome in front of it differs';
  if (pageHeading && (pageHeading.includes(name) || name.includes(pageHeading))) {
    return 'the byline prints the destination page heading, not its label';
  }
  return 'the byline names the destination differently';
}

const headingCache = new Map();
const map = readJson(path.join(root, 'src', 'lib', 'video-map.json')).videos || {};
const labels = new Map();
for (const [url, row] of Object.entries(map)) {
  const key = rowKey(url);
  if (key && row && typeof row.label === 'string' && row.label.trim()) labels.set(key, row.label);
}

const specDir = path.join(root, 'video', 'specs');
const specs = [];
for (const book of fs.readdirSync(specDir)) {
  const dir = path.join(specDir, book);
  if (!fs.statSync(dir).isDirectory()) continue;
  for (const name of fs.readdirSync(dir)) {
    if (name.endsWith('.json')) specs.push({ book, file: path.join(dir, name), id: `${book}/${name.replace(/\.json$/, '')}` });
  }
}

const findings = [];
let cards = 0;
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
      unlabelled += 1; // the destination carries no label: nothing to compare
      continue;
    }
    cards += 1;
    const byline = typeof scene.byline === 'string' ? scene.byline.trim() : '';
    if (byline === label) continue;
    findings.push({ spec: spec.id, scene: scene.id || '?', key, byline, label, why: classify(byline, label, heading(key)) });
  }
}

const byWhy = new Map();
for (const f of findings) byWhy.set(f.why, (byWhy.get(f.why) || 0) + 1);

console.log(
  `labels: ${cards} closing card(s) read against a destination label; ` +
    `${cards - findings.length} match character for character, ${findings.length} do not`
);
if (unlabelled) console.log(`  ${unlabelled} closing card(s) point at a page whose row carries no label, so nothing can be compared`);
for (const [why, n] of byWhy) console.log(`  ${n} - ${why}`);
for (const f of findings) {
  console.log(`  - ${f.scene} (${f.spec}) -> ${f.key}`);
  console.log(`      card byline: ${JSON.stringify(f.byline)}`);
  console.log(`      row label:   ${JSON.stringify(f.label)}`);
  console.log(`      ${f.why}`);
}
console.log(`labels: report only, exit 0. ${findings.length} finding(s).`);
