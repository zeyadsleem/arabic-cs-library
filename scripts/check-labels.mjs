#!/usr/bin/env node
// Every closing card's byline against the name its destination actually carries.
//
// A closing card names one of two things, and they are judged against different
// strings:
//
//   a VIDEO   "الفيديو الثالث · تعليمات التحكم في التدفق"   -> the row's label
//   a PAGE    "النموّ المهني · هندسة السحابة"                -> the page's own title
//
// A card naming a video must match the destination row's label character for
// character, chrome included: the class this check exists to catch is a card
// printing a different scheme for the same video ("الوحدة الثالثة" where the label
// reads "الفيديو الثالث"). A card naming a page must match the page's own printed
// title; judging those against a video label is what made the first version of
// this check report sixty-five chrome lines and twenty-four headings that were all
// legitimate cards (main, 14 Dec 14:02).
//
// A card that matches neither shape is not guessed at: it goes in a third list for
// a person to read.
//
// `--self-test` runs the six hand-known examples before anything else and exits
// non-zero if any of them classifies wrongly. A check that cannot pass its own six
// should not be trusted with the library. `--tsv` prints one row per finding.
//
// Report mode: exit status is 0 whatever it finds.
//
// `--baseline PATH` turns the report into a gate that can only fail on something new.
// The TSV holds spec#scene and the destination key of every finding a person has read
// and allowed; those are printed and counted, and any finding NOT in the file exits 1.
// Two hundred and eighteen bylines written before the rule are a queue, not a push
// blocker; the two hundred and nineteenth is the one worth stopping for.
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

/** The name a label or a byline carries, with whatever sits in front of the last dot dropped. */
function nameOf(text) {
  const parts = String(text || '').split('·');
  return parts[parts.length - 1].trim();
}

/** The separator set that gives a card a subject: the middle dot, the colon, the Arabic comma. */
const SEPARATORS = /[·:،]/;
/** A running ordinal in front of a name. JS word boundaries are ASCII-only, so the
 *  alternation is followed by an explicit space-or-end, never by \\b: /^الفصل\\b/ never
 *  matches an Arabic letter run and the class silently never fires. */
const CHROME = /^(الفيديو|الفصل|الوحدة|الجزء|الدرس|المحاضرة|فيديو الفصل)(?:\s+(.+))?$/;


/** Whether a card opens on a running ordinal, which is what makes it a video's name. */
function text_opened_on_ordinal(byline) {
  return CHROME.test(String(byline || '').trim());
}

/**
 * What a closing card is naming, decided from its own text alone.
 *
 * The order is the design. A card whose name segment equals the destination's label
 * name is naming that video, whatever its chrome says, so it is judged against the
 * label before any page comparison. A card that opens on a running ordinal and
 * carries no subject at all (no dot, no colon, no comma, and nothing beyond the
 * ordinal) names nothing. Any other ordinal-led card names some other video. A card
 * with no ordinal in front names a page and is judged against that page's own title.
 *
 * @returns {{kind: 'match'|'video'|'page'|'neither', why?: string}}
 */
export function classifyCard(byline, label, pageHeading) {
  const text = String(byline || '').trim();
  if (text === label) return { kind: 'match' };
  const name = nameOf(text);
  const chrome = text.match(CHROME);
  if (chrome) {
    const rest = (chrome[2] || '').trim();
    const hasSubject = SEPARATORS.test(rest) || rest.split(/\s+/).filter(Boolean).length > 2;
    if (!hasSubject) return { kind: 'video', why: 'names the destination by an ordinal alone, with no subject' };
    if (name === nameOf(label)) return { kind: 'video', why: 'names the right video with the wrong chrome or ordinal in front of it' };
    if (pageHeading && name === pageHeading) return { kind: 'match' };
    if (pageHeading && (pageHeading.includes(name) || name.includes(pageHeading))) {
      return { kind: 'page', why: 'names the destination page, but not in the words that page prints' };
    }
    return { kind: 'video', why: 'opens on an ordinal, so it names a video, but not the video that page carries' };
  }
  if (pageHeading && name === pageHeading) return { kind: 'match' };
  if (pageHeading && (pageHeading.includes(name) || name.includes(pageHeading))) {
    return { kind: 'page', why: 'names the destination page, but not in the words that page prints' };
  }
  return { kind: 'neither' };
}

// Six cards whose classification is known by hand. Each is (card, label, page title)
// and the kind it must come back as. Nothing is counted until these six pass.
const FIXTURE = [
  ['الفيديو الثالث · تعليمات التحكم في التدفق', 'الفيديو الثالث · تعليمات التحكم في التدفق', 'تعليمات التحكم في التدفق', 'match', 'a clean card'],
  ['الوحدة الثالثة · تعليمات التحكم في التدفق', 'الفيديو الثالث · تعليمات التحكم في التدفق', 'تعليمات التحكم في التدفق', 'video', 'right video, wrong chrome'],
  ['الفيديو الحادي عشر · أفضل ممارسات المقابلات', 'الفيديو السادس عشر · أفضل ممارسات المقابلات', 'أفضل ممارسات المقابلات', 'video', 'right subject, wrong ordinal'],
  ['الفصل الثالث · التجميع', 'الفيديو الثالث · تعديل البيانات', 'تعديل البيانات', 'video', 'wrong subject'],
  ['الفصل الثالث والعشرون', 'الفصل الثالث والعشرون · تمارين نادي الطبخ', 'تمارين SQL على قاعدة بيانات نادٍ للطبخ', 'video', 'ordinal alone, no subject'],
  ['النموّ المهني · هندسة السحابة', 'الفيديو العشرون · هندسة السحابة و FinOps', 'هندسة السحابة', 'match', 'names the page, correctly'],
  ['النموّ المهني · هندسة السحابة و FinOps', 'الفيديو العشرون · هندسة السحابة و FinOps', 'هندسة السحابة', 'page', 'names the page, in other words than the page prints'],
];

function selfTest(quiet) {
  const say = quiet ? (m) => console.error(m) : (m) => console.log(m);
  let bad = 0;
  for (const [card, label, heading, want, what] of FIXTURE) {
    const got = classifyCard(card, label, heading);
    const ok = got.kind === want;
    if (!ok) bad += 1;
    say(`${ok ? 'ok  ' : 'FAIL'} ${what}: want ${want}, got ${got.kind}${got.why ? ` (${got.why})` : ''}`);
  }
  say(bad ? `self-test: ${bad} of ${FIXTURE.length} WRONG` : `self-test: ${FIXTURE.length} of ${FIXTURE.length} correct`);
  return bad === 0;
}

if (process.argv.includes('--self-test')) {
  process.exit(selfTest() ? 0 : 1);
}
if (!selfTest(true)) {
  console.error('check:labels refused to run: its own six examples do not classify correctly.');
  process.exit(2);
}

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
    // A title that prints `NULL` names the same page as one that prints NULL: the
    // backticks are markup around a code identifier, not part of the name, and they
    // were enough to put five correct cards in the neither-shape list.
    const groups = [...title.matchAll(/[([\u0600-\u06FF][^)\]]*[)\]]/g)].map((m) => m[0].slice(1, -1).replace(/`/g, '').trim());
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
const shapes = { video: { match: 0, bad: 0 }, page: { match: 0, bad: 0 } };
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
      unlabelled += 1; // the destination carries no label, so there is no name to compare
      continue;
    }
    compared += 1;
    const byline = typeof scene.byline === 'string' ? scene.byline.trim() : '';
    const pageHeading = heading(key);
    const where = { spec: spec.id, scene: scene.id || '?', key, byline, label, heading: pageHeading };
    const verdict = classifyCard(byline, label, pageHeading);
    if (verdict.kind === 'match') {
      matched += 1;
      const shape = text_opened_on_ordinal(byline) ? 'video' : 'page';
      shapes[shape].match += 1;
    }
    else if (verdict.kind === 'video') { shapes.video.bad += 1; videoFindings.push({ ...where, why: verdict.why }); }
    else if (verdict.kind === 'page') { shapes.page.bad += 1; pageFindings.push({ ...where, why: verdict.why }); }
    else third.push({ ...where, why: 'matches neither shape' });
  }
}

const findings = videoFindings.length + pageFindings.length + third.length;

const baselineAt = process.argv.indexOf('--baseline');
if (baselineAt !== -1) {
  const file = process.argv[baselineAt + 1];
  const allowed = new Set();
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    if (!line.trim() || line.startsWith('#')) continue;
    const [where, key] = line.split('\t');
    if (where && key) allowed.add(`${where.trim()}\t${key.trim()}`);
  }
  const all = [...videoFindings, ...pageFindings, ...third];
  const known = all.filter((f) => allowed.has(`${f.spec}#${f.scene}\t${f.key}`));
  const fresh = all.filter((f) => !allowed.has(`${f.spec}#${f.scene}\t${f.key}`));
  const found = new Set(known.map((f) => `${f.spec}#${f.scene}\t${f.key}`));
  const stale = [...allowed].filter((k) => !found.has(k));
  for (const f of fresh) {
    console.log(`NEW ${f.spec}#${f.scene} -> ${f.key}`);
    console.log(`      card:  ${JSON.stringify(f.byline)}`);
    console.log(`      label: ${JSON.stringify(f.label)}`);
    console.log(`      why:   ${f.why}`);
  }
  console.log(
    `labels: ${compared} closing card(s) read; ${known.length} known finding(s) allowed by the ` +
      `baseline, ${fresh.length} new${stale.length ? `, ${stale.length} baseline entr(y/ies) no longer found - drop them` : ''}.`
  );
  for (const k of stale) console.log(`    stale baseline entry: ${k.replace('\t', ' ')}`);
  if (fresh.length) {
    console.log(
      'A byline not in the baseline that does not name its destination is a new defect: fix the card, ' +
        'or add it to the baseline with the reason it is kept.'
    );
    process.exit(1);
  }
  process.exit(0);
}

if (process.argv.includes('--tsv')) {
  // One row per finding, for handing a group to a builder without re-deriving it.
  const cols = ['group', 'page_path', 'card_scene', 'card_byline', 'row_label', 'page_heading', 'why'];
  console.log(cols.join('\t'));
  for (const [group, list] of [['video', videoFindings], ['page', pageFindings], ['neither', third]]) {
    for (const f of list) {
      console.log([group, f.key, `${f.spec}#${f.scene}`, f.byline, f.label, f.heading || '', f.why].join('\t'));
    }
  }
  process.exit(0);
}

console.log(`labels: ${compared} closing card(s) read; ${matched} name their destination correctly, ${findings} do not`);
console.log(`  ${videoFindings.length} - cards naming a video, judged against the row's label`);
console.log(`  ${pageFindings.length} - cards naming a page, judged against the page's own title`);
console.log(`  ${third.length} - cards matching neither shape, for a person to read`);
console.log(`  of the video-shaped cards: ${shapes.video.match} name their video correctly, ${shapes.video.bad} do not`);
console.log(`  of the page-shaped cards: ${shapes.page.match} name their page correctly, ${shapes.page.bad} do not`);
if (unlabelled) console.log(`  (${unlabelled} more cards point at a page whose row carries no label, so nothing can be compared)`);

const dump = (title, list) => {
  if (!list.length) return;
  console.log(`\n${title}`);
  for (const f of list) {
    console.log(`  - ${f.scene} (${f.spec}) -> ${f.key}`);
    console.log(`      card:  ${JSON.stringify(f.byline)}`);
    console.log(`      label: ${JSON.stringify(f.label)}`);
    console.log(`      page:  ${JSON.stringify(f.heading || '')}`);
    console.log(`      ${f.why}`);
  }
};
dump('VIDEO-NAMING CARDS', videoFindings);
dump('PAGE-NAMING CARDS', pageFindings);
dump('NEITHER SHAPE', third);
console.log(`\nlabels: report only, exit 0. ${findings} finding(s).`);
