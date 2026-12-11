/** Apply source cleanup without modifying fenced or inline code, or raw HTML code blocks.
 * @param {string} source @param {(text: string) => string} transform @returns {string}
 */
export function outsideCode(source, transform) {
  let output = '', prose = '', fence = null;
  function flush() {
    const protectedParts = /<pre\b[\s\S]*?<\/pre>|<code\b[\s\S]*?<\/code>|(`+)[^\n]*?\1/gi;
    let cursor = 0;
    for (const part of prose.matchAll(protectedParts)) {
      output += transform(prose.slice(cursor, part.index)) + part[0];
      cursor = part.index + part[0].length;
    }
    output += transform(prose.slice(cursor));
    prose = '';
  }
  for (const line of source.split(/(?<=\n)/)) {
    const match = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
    if (fence) {
      output += line;
      if (match && match[1][0] === fence[0] && match[1].length >= fence.length && !match[2].trim()) fence = null;
    } else if (match) {
      flush(); fence = match[1]; output += line;
    } else prose += line;
  }
  flush();
  return output;
}

/** The id the reader gives a heading, and the id an upstream site gives the
 * heading a translation was made from. Kept in one place so an anchor restored
 * onto a translated heading matches the link that points at it.
 * @param {string} text @returns {string}
 */
export function slugifyHeading(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Alternate print-only content in 500 Lines must not appear a second time in HTML.
 * @param {string} source @returns {string}
 */
export function normalizeSourceMarkup(source) {
  return outsideCode(source, (text) => {
    text = text.replace(/<latex\b[^>]*>[\s\S]*?<\/latex>/gi, '').replace(/<\/?html>/gi, '');
    const candidates = /\\label\{([\w:.-]+)\}|\$|\\\(|\\\[|\\begin\{[\w*]+\}/g;
    let output = '', cursor = 0, match;
    while ((match = candidates.exec(text))) {
      if (match[1]) {
        output += text.slice(cursor, match.index) + `<span class="content-anchor" id="${match[1]}"></span>`;
        cursor = candidates.lastIndex;
      } else {
        const math = readMathExpression(text, match.index);
        if (math) candidates.lastIndex = math.end;
      }
    }
    return output + text.slice(cursor);
  });
}

/** @param {import('markdown-it')} markdown @returns {void} */
export function installSourceAttributes(markdown) {
  // A `{#id}` line on its own after a table names the table, the way `{#Fig...}`
  // after an image names the image. Prose links point at that id, so it belongs on
  // the <table> element; without this the id was dropped and every table
  // cross-reference in the source pointed at nothing.
  markdown.core.ruler.push('table_source_attributes', (state) => {
    const tokens = state.tokens;
    for (let index = 0; index < tokens.length; index += 1) {
      if (tokens[index].type !== 'table_close') continue;
      const next = tokens[index + 1];
      if (!next || next.type !== 'paragraph_open') continue;
      const inline = tokens[index + 2];
      if (!inline || inline.type !== 'inline') continue;
      const id = inline.content.trim().match(/^\{#([\w:.-]+)\}$/)?.[1];
      if (!id) continue;
      const close = tokens[index + 3];
      if (!close || close.type !== 'paragraph_close') continue;
      for (let back = index - 1; back >= 0; back -= 1) {
        if (tokens[back].type !== 'table_open') continue;
        if (!tokens[back].attrGet('id')) tokens[back].attrSet('id', id);
        tokens.splice(index + 1, 3);
        break;
      }
    }
  });

  markdown.block.ruler.before('html_block', 'print_only_latex', (state, start, end, silent) => {
    if (state.sCount[start] - state.blkIndent >= 4) return false;
    const position = state.bMarks[start] + state.tShift[start];
    if (!/^<latex\s*>/i.test(state.src.slice(position))) return false;
    let finish = start;
    while (finish < end && !/<\/latex>/i.test(state.src.slice(state.bMarks[finish], state.eMarks[finish]))) finish++;
    if (finish >= end) return false;
    if (!silent) state.line = finish + 1;
    return true;
  });

  markdown.renderer.rules.html_block = (tokens, index) => {
    const html = tokens[index].content;
    if (!/<table\b/i.test(html)) return html;
    const document = parse(html);
    function convertChildren(element, protectedCode = false) {
      const preserve = protectedCode || ['PRE', 'CODE', 'SCRIPT', 'STYLE'].includes(element.tagName);
      if (preserve) return;
      for (const child of [...element.childNodes]) {
        if (child.nodeType === 1) convertChildren(child);
        else if (child.nodeType === 3 && /`|\$|\\\(|\\\[|\\begin/.test(child.rawText)) {
          const replacements = parse(markdown.renderInline(child.rawText)).childNodes;
          const offset = element.childNodes.indexOf(child);
          for (const replacement of replacements) replacement.parentNode = element;
          element.childNodes.splice(offset, 1, ...replacements);
        }
      }
    }
    convertChildren(document);
    return document.toString();
  };
  markdown.inline.ruler.before('escape', 'source_attributes', (state, silent) => {
    const tail = state.src.slice(state.pos);
    const label = tail.match(/^\\label\{([\w:.-]+)\}/);
    const attributes = tail.match(/^\{((?:\s*(?:[.#][\w:.-]+|[A-Za-z][\w-]*=(?:"[^"]*"|'[^']*'|[^\s}]+))\s*)+)\}/);
    const match = label || attributes;
    if (!match) return false;
    // One target may carry several identities: Sphinx figures are reachable both
    // through the wrapper id of the `<figure>` and through the label span in
    // front of the image, and prose links use the second one.
    const ids = label ? [label[1]] : (attributes[1].match(/#([\w:.-]+)/g) ?? []).map((id) => id.slice(1));
    if (!silent && attributes && /\.(?:ref|eqref)\b/.test(attributes[1]) && state.tokens[state.tokens.length - 1]?.type === 'link_close') {
      const opening = state.tokens.findLastIndex((token) => token.type === 'link_open');
      const reference = state.tokens.slice(opening + 1, -1).filter((token) => token.type === 'text').map((token) => token.content).join('');
      if (opening >= 0 && /^[\w:.-]+$/.test(reference)) {
        state.tokens[opening].attrSet('data-source-reference', reference);
      }
    }
    if (!silent) {
      const previous = state.tokens[state.tokens.length - 1];
      let index = 0;
      if (ids.length > 0 && previous?.type === 'image') {
        previous.attrSet('id', ids[0]);
        index = 1;
      }
      for (; index < ids.length; index += 1) {
        const token = state.push('html_inline', '', 0);
        token.content = `<span class="content-anchor" id="${markdown.utils.escapeHtml(ids[index])}"></span>`;
      }
    }
    state.pos += match[0].length;
    return true;
  });
}
import { parse } from 'node-html-parser';
import { readMathExpression } from './content-math.mjs';

/** Match a braced attribute list, ignoring TeX braces inside quoted titles.
 * @param {string} line @param {number} start index of the opening brace @returns {{info: string, rest: string} | null}
 */
function readAttributeList(line, start) {
  if (line[start] !== '{') return null;
  let depth = 0, quoted = false;
  for (let index = start; index < line.length; index++) {
    let slashes = 0, previous = index;
    while (previous > 0 && line[--previous] === '\\') slashes++;
    const escaped = slashes % 2 === 1;
    if (line[index] === '"' && !escaped) { quoted = !quoted; continue; }
    if (quoted || escaped) continue;
    if (line[index] === '{') depth++;
    if (line[index] === '}' && --depth === 0) return { info: line.slice(start + 1, index), rest: line.slice(index + 1).trim() };
  }
  return null;
}

/** Read a Pandoc callout's attributes without stopping at TeX braces inside quoted titles.
 * @param {string} line @returns {{info: string, rest: string} | null}
 */
export function readCallout(line) {
  const opening = line.match(/^:::\s*\{/);
  if (!opening) return null;
  return readAttributeList(line, opening[0].length - 1);
}

/** Read a Pandoc callout written as a fenced code block header, e.g. ``` { .algorithm #id }.
 * @param {string} info the fence info string @returns {{lang: string, info: string, rest: string} | null}
 */
export function readCodeBlockCallout(info) {
  const opening = info.match(/^\s*([^\s{]*)\s*\{/);
  if (!opening) return null;
  const attributes = readAttributeList(info, info.indexOf('{', opening[0].length - 1));
  if (!attributes) return null;
  return { lang: opening[1], info: attributes.info, rest: attributes.rest };
}

/** Read a Pandoc callout written as a blockquoted heading, e.g. > ### {.definition #id}.
 * @param {string} line @returns {{info: string, rest: string} | null}
 */
export function readHeadingCallout(line) {
  const opening = line.match(/^ {0,3}>\s*#{1,6}\s*\{/);
  if (!opening) return null;
  return readAttributeList(line, opening[0].length - 1);
}

const ARABIC = /[\u0600-\u06FF]/;

/** markdown-it escapes `&`, `<`, `>` and quotes inside heading text. The anchor
 * id and the sidebar label are read back out of that escaped HTML, so they are
 * decoded first: otherwise `=&gt;` slugifies as "gt" and the sidebar prints the
 * entity as literal text.
 * @param {string} text @returns {string}
 */
export function decodeHtmlEntities(text) {
  return text
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#(?:39|x27);/gi, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&');
}

/** @param {string} html @returns {string} */
const headingText = (html) =>
  decodeHtmlEntities(html.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();

/** The reader prints the page title above the body, so a body that opens with an
 * <h1> repeating that title shows the title twice. Drop the body's opening
 * heading only when it says the same thing as the title: a first heading that
 * says something else is the page's own content and stays.
 * @param {string} html @param {string} title @returns {string}
 */
export function dropRepeatedLeadingTitle(html, title) {
  const match = html.match(/^\s*<h1[^>]*>([\s\S]*?)<\/h1>/);
  if (!match || !title) return html;
  if (headingText(match[1]) !== headingText(title)) return html;
  return html.slice(match[0].length).replace(/^\s+/, '');
}

/** A bilingual heading reads English first on an Arabic page. The heading is
 * made one left-to-right paragraph with the Arabic gloss isolated after it: in
 * the page's right-to-left direction a long English run wraps and the browser
 * orders the gloss between the wrapped lines, splicing Arabic into the middle
 * of the English sentence. A left-to-right paragraph wraps in reading order,
 * the gloss stays one run after the English, and the space before it sits
 * outside the isolate where the isolate boundary cannot drop it. Arabic-only
 * headings are left untouched.
 * @param {string} html rendered section HTML @returns {string}
 */
export function isolateBilingualHeadings(html) {
  return html.replace(
    /<h([1-6])([^>]*)>([\s\S]*?)<\/h\1>/g,
    (match, level, attrs, inner) => {
      if (/<bdi[\s>]/.test(inner)) return match;
      let text = '';
      const positions = [];
      for (let i = 0; i < inner.length; i += 1) {
        if (inner[i] === '<') {
          const end = inner.indexOf('>', i);
          if (end !== -1) {
            i = end;
            continue;
          }
        }
        text += inner[i];
        positions.push(i);
      }
      if (!ARABIC.test(text)) return match;
      const open = text.lastIndexOf('(');
      if (open < 1) return match;
      const head = text.slice(0, open);
      const tail = text.slice(open);
      if (!ARABIC.test(tail) || !/[A-Za-z]/.test(head)) return match;
      if (!/^[\s\dA-Za-z]/.test(head)) return match;
      const cut = positions[open];
      const latin = inner.slice(0, cut).replace(/\s+$/, '');
      const arabic = inner.slice(cut);
      return `<h${level}${attrs} dir="ltr">${latin} <bdi dir="rtl">${arabic}</bdi></h${level}>`;
    }
  );
}
