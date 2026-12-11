/** Ids for the numbered things a book's prose links to besides tables and
 * figures: exercises, numbered section headings, and numbered equations.
 *
 * A book that numbers its exercises writes them as a bold number at the start of
 * the statement ("**10.4** Write a variant of the function exp"), and its prose
 * links to them ("(انظر أيضًا التمرين [10.4](#x25-261001r4))"). The link carries
 * the source's id, the label carries the number, and the page has no element
 * with either. The same holds for a numbered heading ("### 10.1 Euclid's
 * Algorithm") and for a numbered equation.
 *
 * The number is the whole scheme, and it is the same for every class, so an id
 * written today still names the same thing after a rebuild:
 *
 *   exercise  10.4 -> ex-10-4
 *   section   10.1 -> sec-10-1
 *   equation  10.1 -> eq-10-1
 *
 * A label only gets an id when something on the page can reach it: either the
 * label is one a link names by number, or the link's own fragment is bound to it.
 * A link binds only when its text names the number, and its fragment is placed
 * as a separate anchor so nothing about the page's own ids changes.
 *
 * An id that already exists on the page is a build failure, not something to
 * rename quietly: a silent rename would leave a link that used to resolve
 * pointing at nothing.
 */
import fs from 'node:fs';
import path from 'node:path';
import { visibleText } from './caption-ids.mjs';

const DIGITS = /[\u0660-\u0669\u06F0-\u06F9]/g;
const toAsciiDigits = (text) =>
  text.replace(DIGITS, (digit) => {
    const code = digit.charCodeAt(0);
    return String(code >= 0x06f0 ? code - 0x06f0 : code - 0x0660);
  });

const NUMBER = '[0-9]+(?:[.\\-][0-9]+)*';

/** `10.4` -> `10-4`, the form every id in this module uses. */
const dash = (number) => number.split(/[.\-]/).filter(Boolean).join('-');

export const numberedId = (kind, number) => `${kind}-${dash(number)}`;

const BLOCK = /<h([1-6])\b([^>]*)>([\s\S]*?)<\/h\1>|<p\b([^>]*)>([\s\S]*?)<\/p>|<table\b[\s\S]*?<\/table>/gi;

/** Every numbered label on a page: the block that carries it, its class and number.
 * @param {string} html @returns {{start: number, end: number, tag: string, kind: string, number: string, hasId: boolean}[]}
 */
export function readNumberedLabels(html) {
  const labels = [];
  for (const match of html.matchAll(BLOCK)) {
    const start = match.index;
    const end = start + match[0].length;
    if (match[1]) {
      const level = match[1];
      const attrs = match[2] ?? '';
      const text = visibleText(match[3] ?? '');
      const numbered = text.match(new RegExp(`^(${NUMBER})\\s+\\S`));
      if (numbered) {
        labels.push({ start, end, tag: `h${level}`, kind: 'sec', number: numbered[1], hasId: /\sid\s*=/.test(attrs) });
      }
      continue;
    }
    const attrs = match[4] ?? '';
    const inner = match[5] ?? '';
    // An exercise label is the number alone, in bold, opening the statement.
    const exercise = inner.match(/^\s*<strong>\s*([0-9]+(?:\.[0-9]+)+)\s*<\/strong>/);
    if (exercise) {
      labels.push({ start, end, tag: 'p', kind: 'ex', number: exercise[1], hasId: /\sid\s*=/.test(attrs) });
    }
  }
  return labels;
}

const CONTEXT = [
  { kind: 'ex', re: /(?:ال)?تمرين|Exercise|exercise/ },
  { kind: 'sec', re: /(?:ال)?قسم|Section|section/ },
  { kind: 'eq', re: /(?:ال)?معادلة|Equation|equation/ },
];

/** The class a link's surrounding words name, when they name one. */
function kindFromContext(context) {
  for (const entry of CONTEXT) if (entry.re.test(context ?? '')) return entry.kind;
  return null;
}

/** Give numbered labels their ids, and bind the fragments links already carry.
 *
 * @param {string} html rendered section HTML
 * @param {{links?: {fragment: string, text: string, context: string}[]}} options
 * @returns {{html: string, derived: object[], bound: object[], skipped: object[]}}
 */
export function assignNumberedIds(html, options = {}) {
  const labels = readNumberedLabels(html);
  if (!labels.length) return { html, derived: [], bound: [], skipped: [], collisions: [] };

  const used = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id));
  const byNumber = new Map();
  for (const label of labels) {
    const key = `${label.kind}:${label.number}`;
    byNumber.set(key, [...(byNumber.get(key) ?? []), label]);
  }

  const anchors = new Map(); // block start -> ids to anchor before the block
  const derived = [];
  const bound = [];
  const skipped = [];
  const collisions = [];
  const boundFragments = new Set();

  const anchorFor = (label, id) => {
    const list = anchors.get(label.start) ?? [];
    if (!list.includes(id)) list.push(id);
    anchors.set(label.start, list);
  };

  for (const link of options.links ?? []) {
    const number = toAsciiDigits(link.text).replace(/\s+/g, '').match(new RegExp(`^(${NUMBER})$`))?.[1];
    if (!number) continue;
    const named = kindFromContext(link.context);
    const candidates = ['ex', 'sec', 'eq']
      .filter((kind) => !named || kind === named)
      .flatMap((kind) => byNumber.get(`${kind}:${number}`) ?? []);
    if (candidates.length !== 1) {
      skipped.push({ fragment: link.fragment, number, reason: candidates.length ? 'more than one label carries that number' : 'no label carries that number' });
      continue;
    }
    const label = candidates[0];
    const id = numberedId(label.kind, label.number);
    // Two links to the same label are one anchor, not a collision.
    if (boundFragments.has(link.fragment)) continue;
    if (used.has(id)) {
      collisions.push({ id, fragment: link.fragment });
      continue;
    }
    if (used.has(link.fragment)) {
      skipped.push({ fragment: link.fragment, number, reason: 'fragment already exists on the page' });
      continue;
    }
    boundFragments.add(link.fragment);
    used.add(link.fragment);
    anchorFor(label, id);
    anchorFor(label, link.fragment);
    derived.push({ id, kind: label.kind, number: label.number });
    bound.push({ id: link.fragment, kind: label.kind, number: label.number });
  }

  if (!anchors.size) return { html, derived, bound, skipped, collisions };

  const starts = [...anchors.keys()].sort((a, b) => a - b);
  let output = '';
  let cursor = 0;
  for (const start of starts) {
    const ids = anchors.get(start);
    output += html.slice(cursor, start) + ids.map((id) => `<span class="content-anchor" id="${id}"></span>`).join('');
    cursor = start;
  }
  output += html.slice(cursor);
  return { html: output, derived, bound, skipped, collisions };
}

/** Apply the pass across one book's generated sections.
 * @param {string} directory @param {string} book
 * @returns {{derived: number, bound: number, collisions: string[]}}
 */
export function assignNumberedIdsInBook(directory, book) {
  const files = fs.readdirSync(directory).filter((name) => name.startsWith(`${book}__`) && name.endsWith('.json'));
  let derived = 0;
  let bound = 0;
  const collisions = [];
  for (const file of files) {
    const page = JSON.parse(fs.readFileSync(path.join(directory, file), 'utf8'));
    const links = readDeadLinksOf(page.html);
    const result = assignNumberedIds(page.html, { links });
    if (!result.derived.length && !result.bound.length) continue;
    page.html = result.html;
    fs.writeFileSync(path.join(directory, file), JSON.stringify(page));
    derived += result.derived.length;
    bound += result.bound.length;
    for (const item of result.collisions) collisions.push(`${file} ${item.id} (link #${item.fragment})`);
  }
  return { derived, bound, collisions };
}

/** In-page links on a page that address nothing. */
function readDeadLinksOf(html) {
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id));
  const dead = [];
  for (const match of html.matchAll(/<a\b[^>]*\shref="#([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)) {
    const fragment = match[1];
    if (ids.has(fragment) || ids.has(decodeURIComponent(fragment))) continue;
    const before = visibleText(html.slice(Math.max(0, match.index - 160), match.index));
    dead.push({ fragment, text: visibleText(match[2]), context: before.slice(-40) });
  }
  return dead;
}
