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

// WHICH PAGE'S LABEL A CARD IS JUDGED AGAINST (main, 19 Dec 18:03)
//
// A card sets the label of the page its url names, never the label of the page the card
// sits on. The closing card at the end of one film points at another page, and the string
// it has to match is that destination's label. This is the rule that decided sixteen
// hello-algo rows on 19 Dec: each card printed the chapter chrome ("الفصل العاشر ·
// البحث الثنائي") while its row said the bare page name, so the rows moved to what the
// cards print and no film was re-cut. The chrome was the factual half - searching is the
// tenth chapter - and the label is the card's to set.
//
// `--self-test` runs the six hand-known examples before anything else and exits
// non-zero if any of them classifies wrongly. A check that cannot pass its own six
// should not be trusted with the library. `--tsv` prints one row per finding.
//
// Report mode: exit status is 0 whatever it finds.
//
// ORDINAL-ALONE BYLINES ARE JUDGED BY THE CARD'S OWN SPEC, NOT BY A LIST.
//
// A card that prints a bare section ordinal ("القسم ٦٫٤٫٣") names its destination by a
// true prefix of the label - the label is that ordinal plus the section title, and the
// page supplies the title. Cards written before the byline rule existed do this, and
// they are allowed: re-cutting them would re-render published films, with verified
// sha256 on the archive, to change the wording of a byline. That decision was taken on
// 18 Dec for the eight ch09 films and again on 19 Dec for the mathematics rows, each
// time with the reasoning written down beside it.
//
// The list that carried those decisions grew by five or six entries per batch of rows,
// because every new row makes more old cards comparable, and a list that grows that way
// eventually allows every card on the site while the gate checks nothing. So the
// question is answered by the card itself: gen_closing_cards.py has set
// `byline_carries_name` on every closing scene it writes since 0046, so a spec without
// the flag is a card from before the rule and is allowed, and a spec with the flag that
// still prints a bare ordinal is a defect and fails whatever the baseline says.
//
// `--baseline PATH` still turns the report into a gate for every OTHER class of finding.
// The TSV holds spec#scene and the destination key of each finding a person has read and
// allowed; those are printed and counted, and any finding NOT in the file exits 1.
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
/** A byline that is nothing but the destination label's own ordinal: "القسم ٩٫٨" for
 * "القسم ٩٫٨ · شفرة تورنغ (الإصدار ٢٫٠)". The label is the byline plus the section title, so
 * the byline is a true prefix and names the destination without repeating it. This is the
 * ordinal-alone class whatever the chrome regex makes of the chrome word - "القسم" is not
 * one of the chrome words classifyCard knows, which is why these arrived as "neither". */
export function isBareOrdinalPrefix(byline, label) {
  const text = String(byline || '').trim();
  const lbl = String(label || '').trim();
  if (!text || !lbl || text.includes(' · ')) return false;
  return lbl === text || lbl.startsWith(text + ' · ');
}

/** One side is a contiguous run of the other, after chrome is off. main, 20 Dec 2026:
 * the label is owned by the page, so a label or a card that prints the page's own words
 * inside a longer title names the same page. Equality failed both directions: it failed
 * a name the page prints inside a longer title, and it passed nothing a reader would
 * call the same name. No length floor here - a label may legitimately be short. */
function namesSame(a, b) {
  const x = String(a || '').trim();
  const y = String(b || '').trim();
  if (!x || !y) return false;
  return x === y || x.includes(y) || y.includes(x);
}

export function classifyCard(byline, label, pageHeading) {
  const text = String(byline || '').trim();
  if (text === label) return { kind: 'match' };
  // A card that steps to the next section is a legitimate kind, not a defect: a
  // chapter's last card points at the next chapter's opening and a section's last card
  // at the next section. Its chrome is "القسم التالي", which CHROME below does not
  // know, so it used to arrive as "neither" and be counted as a defect. The shape is
  // read here, before chrome, and judged on the name it steps to: the destination's own
  // label or the page's own heading. main, 20 Dec 2026.
  const step = text.match(/^(?:القسم التالي|الفصل التالي|التالي)\s*·\s*(.+)$/);
  if (step) {
    const target = step[1].trim();
    if (target === nameOf(label)) return { kind: 'match' };
    if (pageHeading && namesSame(target, pageHeading)) return { kind: 'match' };
    return { kind: 'neither', why: 'steps to the next section, but not to this page' };
  }
  const name = nameOf(text);
  const chrome = text.match(CHROME);
  if (chrome) {
    const rest = (chrome[2] || '').trim();
    const hasSubject = SEPARATORS.test(rest) || rest.split(/\s+/).filter(Boolean).length > 2;
    if (!hasSubject) return { kind: 'video', why: 'names the destination by an ordinal alone, with no subject' };
    if (namesSame(name, nameOf(label))) return { kind: 'video', why: 'names the right video with the wrong chrome or ordinal in front of it' };
    if (pageHeading && namesSame(name, pageHeading)) return { kind: 'match' };
    if (pageHeading && (pageHeading.includes(name) || name.includes(pageHeading))) {
      return { kind: 'page', why: 'names the destination page, but not in the words that page prints' };
    }
    return { kind: 'video', why: 'opens on an ordinal, so it names a video, but not the video that page carries' };
  }
  if (pageHeading && namesSame(name, pageHeading)) return { kind: 'match' };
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
  // main, 20 Dec 2026: a card that prints the page's title and then a qualifier is
  // embellishing, not lying. The page's words sit inside the card, so it names the page.
  ['النموّ المهني · هندسة السحابة و FinOps', 'الفيديو العشرون · هندسة السحابة و FinOps', 'هندسة السحابة', 'match', 'names the page and adds a qualifier the page does not print'],
  // The shape that must still fail: no run of words in common with the page.
  ['القسم التالي · تخزين الكائنات: ما تحتاج معرفته، الجزء الأول', 'الفيديو الثالث · لماذا لا يكفي قرص الخادم', 'لماذا لا يكفي قرص الخادم', 'neither', 'names the chapter subject, shares no words with the page'],
  ['القسم التالي · الويب هوكس: حين ينادي الخادم خادمك', 'الفيديو الرابع · Webhooks: حين ينادي الخادم خادمك', 'Webhooks: حين ينادي الخادم خادمك', 'neither', 'translates the page Latin word, so no run of words matches the label or the page'],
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
const postRule = [];        // a bare ordinal on a card the generator wrote: a defect
const allowedByRule = [];   // a bare ordinal on a card written before the rule: allowed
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
    else if (isBareOrdinalPrefix(byline, label) || (verdict.kind === 'video' && verdict.why === 'names the destination by an ordinal alone, with no subject')) {
      // The byline names the destination by its ordinal and nothing else. Whether that is
      // history or a defect is the spec's own answer: the generator sets the flag on
      // every card it writes, so a flagged card printing a bare ordinal was written after
      // the rule and is wrong, and an unflagged one predates it and is allowed.
      if (scene.byline_carries_name) postRule.push({ ...where, why: 'a bare ordinal on a card written after the rule (byline_carries_name is set)' });
      else allowedByRule.push(where);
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
  if (postRule.length) {
    for (const f of postRule) {
      console.log(`POST-RULE ${f.spec}#${f.scene} -> ${f.key}`);
      console.log(`      card:  ${JSON.stringify(f.byline)}`);
      console.log(`      label: ${JSON.stringify(f.label)}`);
    }
    console.log(
      'A card written by the generator since 0046 carries byline_carries_name and must print the'
      + ' destination label whole. A bare ordinal here is a defect, and the baseline cannot allow it.');
    process.exit(1);
  }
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
if (allowedByRule.length) console.log(`  ${allowedByRule.length} - bare ordinals on cards written before the rule, allowed by the spec's own flag (not findings)`);
if (postRule.length) console.log(`  ${postRule.length} - bare ordinals on cards written AFTER the rule: defects, whatever the baseline says`);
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
