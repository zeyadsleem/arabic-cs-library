/** Identifiers for tables and figures, derived from the caption that names them.
 *
 * A book imported from a source with numbered tables and figures keeps the
 * number in the caption a reader sees ("Table 2.1 ...", "الجدول ٢.١ ..."), but
 * the import dropped the ids the source hung on those elements, so every prose
 * link that pointed at one (`#Tab2.1`, `#tab-2-1`, or the source's own name such
 * as `#Operands32`) addresses nothing on the page.
 *
 * Both things derived here come from the caption's own number, never from a
 * guess about which element a number meant:
 *
 *   1. The caption becomes addressable: `tab-2-1` / `fig-2-1`, plus the
 *      `Tab2.1` spelling the source books link with. The id goes on the caption
 *      line itself, which is the label of the table or figure it names, so a
 *      reader lands on the caption whether or not the element survived import.
 *   2. A link whose own text names a number ("[الجدول 2](#Operands32)") binds
 *      the fragment it already carries to that one caption, so the book's own
 *      ids resolve without the links being rewritten.
 *
 * An id an author wrote (`{#marker}`) always wins: an element that already
 * carries one is left exactly as it is. A caption whose number cannot be read,
 * or a number that appears more than once on the page, is left alone and
 * reported, never guessed at.
 */
import fs from 'node:fs';
import path from 'node:path';

/** Arabic-Indic (٠-٩) and Extended Arabic-Indic (۰-۹) digits to ASCII. */
const DIGITS = /[\u0660-\u0669\u06F0-\u06F9]/g;
const toAsciiDigits = (text) =>
  text.replace(DIGITS, (digit) => {
    const code = digit.charCodeAt(0);
    return String(code >= 0x06f0 ? code - 0x06f0 : code - 0x0660);
  });

/** A caption's number: `2.1`, `2-1`, `2`. */
const NUMBER = '[0-9]+(?:\\s*[.\\-\\u2013]\\s*[0-9]+)*';

/** What a caption opens with, and the separator that ends its number. A number
 * followed by a word ("الجدول ٣ يبيّن ...") is prose pointing at a table, not
 * the caption of one. */
const LABELS = [
  { kind: 'table', re: new RegExp(`^(?:ال)?جدول\\s*(${NUMBER})\\s*[:.\\-\\u2013]|^Table\\s*(${NUMBER})\\s*[:.\\-\\u2013]?`, 'i') },
  { kind: 'figure', re: new RegExp(`^(?:ال)?شكل\\s*(${NUMBER})\\s*[:.\\-\\u2013]|^Figure\\s*(${NUMBER})\\s*[:.\\-\\u2013]?`, 'i') },
];

/** Read the kind and number a caption opens with.
 * @param {string} text caption text, tags already stripped
 * @returns {{kind: string, number: string} | null}
 */
export function readCaptionLabel(text) {
  const normalized = toAsciiDigits(text).replace(/\s+/g, ' ').trim();
  for (const label of LABELS) {
    const match = normalized.match(label.re);
    if (!match) continue;
    const number = (match[1] ?? match[2]).replace(/\s+/g, '');
    return { kind: label.kind, number: number.replace(/\u2013/g, '-') };
  }
  return null;
}

/** The id a caption number gives its caption: `Table 2.1` -> `tab-2-1`. */
export function captionId(kind, number) {
  return `${kind === 'table' ? 'tab' : 'fig'}-${number.split(/[.\-]/).filter(Boolean).join('-')}`;
}

/** The spelling the source books link with: `Table 2.1` -> `Tab2.1`. */
export function captionAlias(kind, number) {
  return `${kind === 'table' ? 'Tab' : 'Fig'}${number.split(/[.\-]/).filter(Boolean).join('.')}`;
}

const BLOCK = /<table\b[\s\S]*?<\/table>|<figure\b[\s\S]*?<\/figure>|<figcaption\b[\s\S]*?<\/figcaption>|<p\b[\s\S]*?<\/p>/gi;

const ENTITIES = { '&nbsp;': ' ', '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'" };

/** @param {string} html @returns {string} */
export function visibleText(html) {
  return html
    .replace(/<[^>]+>/g, '')
    .replace(/&(?:nbsp|amp|lt|gt|quot|#39);/g, (entity) => ENTITIES[entity])
    .replace(/\s+/g, ' ')
    .trim();
}

/** Split rendered HTML into the blocks that can carry an id, keeping offsets so
 * an id can be written back into the block it belongs to.
 * @param {string} html @returns {{start: number, end: number, html: string, type: string}[]}
 */
export function readBlocks(html) {
  const blocks = [];
  for (const match of html.matchAll(BLOCK)) {
    blocks.push({
      start: match.index,
      end: match.index + match[0].length,
      html: match[0],
      type: match[0].match(/^<([a-z]+)/i)[1].toLowerCase(),
    });
  }
  return blocks;
}

const openingTag = (block) => block.match(/^<([a-z]+)([^>]*)>/i);
const hasId = (block) => {
  const opening = openingTag(block);
  return Boolean(opening) && /\sid\s*=/.test(opening[2]);
};

/** Every caption on a page: the block that carries it and the number it opens with.
 * @param {string} html @returns {{index: number, kind: string, number: string, text: string}[]}
 */
export function readCaptions(html) {
  const captions = [];
  const blocks = readBlocks(html);
  for (let index = 0; index < blocks.length; index += 1) {
    const block = blocks[index];
    if (block.type !== 'p' && block.type !== 'figcaption') continue;
    const text = visibleText(block.html);
    const label = readCaptionLabel(text);
    if (!label) continue;
    captions.push({ index, kind: label.kind, number: label.number, text: text.slice(0, 160) });
  }
  return captions;
}

/** Read the number a prose link's own text names: "[الجدول 2](#x)" -> table 2.
 * Link text ends at the number ("الجدول 2"), so no separator is required. A
 * subfigure reference ("الشكل ١٢.٢١(أ)") reads as its figure's number; the
 * fragment the link carries is what gets bound, suffix and all.
 * @param {string} text @returns {{kind: string, number: string} | null}
 */
export function readLinkLabel(text) {
  const normalized = toAsciiDigits(text).replace(/\s+/g, ' ').trim();
  const match = normalized.match(
    new RegExp(`^(?:ال)?(?:جدول|شكل)\\s*(${NUMBER})|^(?:Table|Figure)\\s*(${NUMBER})`, 'i')
  );
  if (!match) return null;
  const kind = /^(?:Table)/i.test(normalized) || /^(?:ال)?جدول/.test(normalized) ? 'table' : 'figure';
  const number = (match[1] ?? match[2]).replace(/\s+/g, '').replace(/\u2013/g, '-');
  return { kind, number };
}

/** A link whose whole text is a number ("[1.2](#fig:api)"). The kind is not in
 * the text, so it has to come from the fragment. */
function readBareNumber(text) {
  const match = toAsciiDigits(text).replace(/\s+/g, '').match(new RegExp(`^(${NUMBER})$`));
  return match ? match[1].replace(/\u2013/g, '-') : null;
}

/** The kind a fragment names itself: `#fig:api`, `#Fig2.1`, `#tab-6-1`. */
function kindFromFragment(fragment) {
  if (/^(?:fig(?:ure)?[:.-]|Fig)/i.test(fragment)) return 'figure';
  if (/^(?:tab(?:le)?[:.-]|Tab)/i.test(fragment)) return 'table';
  return null;
}

/** The kind the prose right before a link names: "الشكل [2.1](#x)". */
function kindFromContext(context) {
  const tail = (context ?? '').replace(/\s+/g, ' ').trim();
  if (/(?:^|\s)(?:ال)?شكل$|(?:^|\s)Figure$|(?:^|\s)Fig\.?$/i.test(tail)) return 'figure';
  if (/(?:^|\s)(?:ال)?جدول$|(?:^|\s)Table$|(?:^|\s)Tab\.?$/i.test(tail)) return 'table';
  return null;
}

/** Give captions the ids their numbers name, and bind the ids links already carry.
 *
 * @param {string} html rendered section HTML
 * @param {{links?: {fragment: string, text: string}[]}} options
 *   `links` are the page's in-page links that address nothing yet.
 * @returns {{html: string, derived: object[], bound: object[], skipped: object[]}}
 */
export function assignCaptionIds(html, options = {}) {
  const captions = readCaptions(html);
  if (!captions.length) return { html, derived: [], bound: [], skipped: [] };

  const used = new Set();
  for (const [, id] of html.matchAll(/\sid="([^"]+)"/g)) used.add(id);

  const byNumber = new Map();
  for (const caption of captions) {
    const key = `${caption.kind}:${caption.number}`;
    byNumber.set(key, [...(byNumber.get(key) ?? []), caption]);
  }

  const blocks = readBlocks(html);
  const edits = new Map(); // block index -> {id?, aliases: string[]}
  const derived = [];
  const bound = [];
  const skipped = [];

  for (const caption of captions) {
    const key = `${caption.kind}:${caption.number}`;
    const block = blocks[caption.index];
    if (hasId(block.html)) continue; // the author's marker wins
    if (byNumber.get(key).length !== 1) {
      skipped.push({ ...caption, reason: 'number appears more than once on the page' });
      continue;
    }
    const id = captionId(caption.kind, caption.number);
    if (used.has(id)) {
      skipped.push({ ...caption, reason: `id ${id} is already on the page` });
      continue;
    }
    const alias = captionAlias(caption.kind, caption.number);
    used.add(id);
    used.add(alias);
    const edit = edits.get(caption.index) ?? { aliases: [] };
    edit.id = id;
    edit.aliases.push(alias);
    edits.set(caption.index, edit);
    derived.push({ id, kind: caption.kind, number: caption.number, text: caption.text });
  }

  // A link that names a number in its own text is evidence about what it means:
  // bind the fragment it carries to that one caption. Two captions with the same
  // number, or a caption that already carries an author's id, are left alone.
  for (const link of options.links ?? []) {
    const label = readLinkLabel(link.text);
    const kind = label?.kind ?? kindFromContext(link.context) ?? kindFromFragment(link.fragment);
    const number = label?.number ?? readBareNumber(link.text);
    if (!kind || !number) continue;
    const candidates = byNumber.get(`${kind}:${number}`) ?? [];
    if (candidates.length !== 1) continue;
    const caption = candidates[0];
    if (used.has(link.fragment)) continue;
    const edit = edits.get(caption.index) ?? { aliases: [] };
    if (!edit.id && hasId(blocks[caption.index].html)) continue;
    used.add(link.fragment);
    edit.aliases = [...edit.aliases, link.fragment];
    edits.set(caption.index, edit);
    bound.push({ id: link.fragment, kind, number, text: caption.text });
  }

  if (!edits.size) return { html, derived, bound, skipped };

  let output = '';
  let cursor = 0;
  for (let index = 0; index < blocks.length; index += 1) {
    const edit = edits.get(index);
    if (!edit) continue;
    const block = blocks[index];
    let replacement = block.html;
    if (edit.id) {
      const opening = openingTag(replacement);
      replacement = `<${opening[1]}${opening[2]} id="${edit.id}">${replacement.slice(opening[0].length)}`;
    }
    const anchors = [...new Set(edit.aliases)]
      .filter((id) => id !== edit.id)
      .map((id) => `<span class="content-anchor" id="${id}"></span>`)
      .join('');
    output += html.slice(cursor, block.start) + anchors + replacement;
    cursor = block.end;
  }
  output += html.slice(cursor);
  return { html: output, derived, bound, skipped };
}

/** In-page links on a page that address nothing: the fragments the build has to
 * satisfy, with the words around them that say which table or figure is meant.
 * @param {string} html @returns {{fragment: string, text: string, context: string}[]}
 */
export function readDeadLinks(html) {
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

/** Assign caption ids across one book's generated sections, writing back the
 * pages that changed. Runs after the reference passes so a link that was
 * repointed to another section is no longer treated as an in-page link.
 * @param {string} directory the generated sections directory
 * @param {string} book @returns {{derived: number, bound: number}}
 */
export function assignCaptionIdsInBook(directory, book) {
  const files = fs.readdirSync(directory).filter((name) => name.startsWith(`${book}__`) && name.endsWith('.json'));
  let derived = 0;
  let bound = 0;
  for (const file of files) {
    const page = JSON.parse(fs.readFileSync(path.join(directory, file), 'utf8'));
    const result = assignCaptionIds(page.html, { links: readDeadLinks(page.html) });
    if (!result.derived.length && !result.bound.length) continue;
    page.html = result.html;
    fs.writeFileSync(path.join(directory, file), JSON.stringify(page));
    derived += result.derived.length;
    bound += result.bound.length;
  }
  return { derived, bound };
}
