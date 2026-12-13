// A page shows its front-matter `title` as the sheet's h1, so a markdown body
// that also carries a heading with the same words puts the title in front of
// the reader twice. The commonest shape is the body's first block being
// `# <the same title>`; the next commonest is a `## <the same title>` that sat
// under it, which only becomes visible once the h1 goes.
//
// The renderer can hide the h1 case (`dropRepeatedLeadingTitle`), but hiding it
// in the output leaves the duplication in the source, where the next importer
// copies it into another book. This module is the source-side rule, shared by
// the standalone gate, build-content and the importers that write pages.
//
// The rule: a heading repeats the title when its text matches the title and
// either (a) it is part of the heading run that opens the body, before any
// prose, or (b) it is a level-1 heading anywhere in the body. A level-2 or
// deeper heading further down that happens to name the page's own subject is an
// ordinary section heading and is left alone.
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

/** Heading text as a reader would compare it: no emphasis marks, no anchor
 * marker, collapsed whitespace, case-folded.
 * @param {string} text @returns {string}
 */
export function comparableHeading(text) {
  return String(text)
    .replace(/\s*\{#[^}]*\}\s*$/, '')
    .replace(/[*_`]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

/** The headings that repeat the title, in the order they appear, with their
 * level and their zero-based line number in `content`.
 * @param {string} content @param {string} title
 * @returns {{line:number,level:number,text:string}[]}
 */
export function titleHeadingLines(content, title) {
  const wanted = comparableHeading(title);
  if (!wanted) return [];
  const lines = content.split('\n');
  const hits = [];
  let fenced = false;
  let proseSeen = false;
  lines.forEach((line, index) => {
    if (/^\s*(```|~~~)/.test(line)) {
      fenced = !fenced;
      return;
    }
    if (fenced || !line.trim()) return;
    const match = line.match(/^(#{1,6})[ \t]+(.*?)[ \t]*$/);
    if (!match) {
      proseSeen = true;
      return;
    }
    const level = match[1].length;
    if (comparableHeading(match[2]) !== wanted) {
      proseSeen = true;
      return;
    }
    if (!proseSeen || level === 1) hits.push({ line: index, level, text: match[2] });
  });
  return hits;
}

/** The body with those headings removed. An `{#anchor}` a heading carried
 * becomes the same content-anchor span `dropRepeatedLeadingTitle` leaves, so a
 * link to the old anchor still lands. Only the blank line a removal leaves
 * doubled is collapsed; the page's other blank lines stay as they were.
 * @param {string} content @param {string} title
 * @returns {{content:string,removed:{line:number,level:number,text:string}[]}}
 */
export function stripTitleHeadings(content, title) {
  const hits = titleHeadingLines(content, title);
  if (!hits.length) return { content, removed: [] };
  const drop = new Set(hits.map((hit) => hit.line));
  const lines = content.split('\n');
  const out = [];
  let justDropped = false;
  lines.forEach((line, index) => {
    if (drop.has(index)) {
      const anchor = (line.match(/\{#([^}]+)\}/) || [])[1];
      if (anchor) out.push(`<span class="content-anchor" id="${anchor}"></span>`);
      justDropped = !anchor;
      return;
    }
    if (justDropped && line.trim() === '' && out.length && out[out.length - 1].trim() === '') {
      justDropped = false;
      return;
    }
    justDropped = false;
    out.push(line);
  });
  return { content: out.join('\n'), removed: hits };
}

/** Every page whose body repeats its front-matter title.
 * @param {string} contentDir
 * @returns {{file:string,title:string,headings:{line:number,level:number}[]}[]}
 */
export function findDuplicateTitles(contentDir) {
  const found = [];
  for (const entry of fs.readdirSync(contentDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const dir = path.join(contentDir, entry.name);
    for (const name of fs.readdirSync(dir)) {
      if (!name.endsWith('.md')) continue;
      const file = path.join(dir, name);
      const { data, content } = matter(fs.readFileSync(file, 'utf8'));
      if (!data.title) continue;
      const headings = titleHeadingLines(content, String(data.title));
      if (!headings.length) continue;
      found.push({ file, title: String(data.title), headings });
    }
  }
  return found.sort((a, b) => a.file.localeCompare(b.file));
}
