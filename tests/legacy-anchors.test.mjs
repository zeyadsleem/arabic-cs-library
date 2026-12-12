import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const contentDir = path.join(root, 'content');

/**
 * In-page anchors that only an importer produces.
 *
 * These are the anchor names of the upstream HTML editions (LaTeX2HTML
 * `Exercise-2_002e28`, `g_t3_002e3_002e3`, `Footnote-78`, `Figure-5_002e16`).
 * Nothing in this repo generates them: headings get slugified text ids and
 * every other anchor is written by hand as `{#...}`. So a link to one of them
 * is a link the importer left pointing at a name from the source site, and it
 * lands nowhere unless the same page defines that id.
 *
 * Restricted to these shapes on purpose. A general "every fragment must have a
 * `{#id}` in the source" rule would flag the links that address a heading by
 * its generated slug, which are fine. `Figure-*` is left out because
 * `scripts/lib/caption-ids.mjs` binds a link's fragment to the caption its text
 * names at build time, so those links do resolve without a source id; the built
 * page is what `check:anchors` verifies.
 */
const legacy = /\]\(#((?:Exercise|Footnote)-[^)\s]+|g_t[^)\s]+)\)/g;

/** @param {string} directory @returns {string[]} */
const markdownFiles = (directory) => {
  const found = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) found.push(...markdownFiles(target));
    else if (entry.name.endsWith('.md')) found.push(target);
  }
  return found;
};

/** @param {string} text @returns {{anchor: string}[]} */
const danglingLegacyAnchors = (text) => {
  const defined = new Set([...text.matchAll(/\{#([^}\s]+)\}/g)].map(([, id]) => id));
  const dangling = [];
  for (const [, anchor] of text.matchAll(legacy)) {
    if (defined.has(anchor)) continue;
    dangling.push({ anchor });
  }
  return dangling;
};

test('the rule catches a legacy anchor the page does not define', () => {
  const page = 'راجع [التمرين 2.28](#Exercise-2_002e28) و[3.3.3](#g_t3_002e3_002e3).';
  assert.deepEqual(
    danglingLegacyAnchors(page).map((entry) => entry.anchor),
    ['Exercise-2_002e28', 'g_t3_002e3_002e3']
  );
});

test('the rule leaves a legacy anchor alone when the page defines it', () => {
  const page = 'راجع [التمرين 2.28](#Exercise-2_002e28).\n\n**التمرين 2.28:**{#Exercise-2_002e28} نصّ.';
  assert.deepEqual(danglingLegacyAnchors(page), []);
});

test('the rule ignores heading slugs, ids and external links', () => {
  const page = [
    '[الفصل](#sec-2-2) و[الشكل](#fig-2-3) و[خارجي](https://example.org/#Exercise-1).',
    '### 2.2 نص {#sec-2-2}',
    '**الشكل 2.3:**{#fig-2-3} نصّ.',
  ].join('\n\n');
  assert.deepEqual(danglingLegacyAnchors(page), []);
});

test('no published page carries an importer anchor it does not define', () => {
  const offenders = [];
  for (const file of markdownFiles(contentDir)) {
    const text = fs.readFileSync(file, 'utf8');
    for (const { anchor } of danglingLegacyAnchors(text)) {
      offenders.push(`${path.relative(root, file)} -> #${anchor}`);
    }
  }
  assert.deepEqual(
    offenders,
    [],
    `A re-import put an upstream anchor back into a published page. Point it at the id the\n` +
      `text means (an exercise callout, a subsection heading, a footnote, a figure) instead:\n` +
      offenders.map((line) => `  ${line}`).join('\n')
  );
});
