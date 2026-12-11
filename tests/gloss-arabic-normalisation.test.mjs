import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import * as glossMatch from '../scripts/lib/gloss-match.mjs';

// Real pairs, not invented ones. Each row is a glossary headword from
// content/mit-6100l and the form the page it points at actually prints, copied
// out of the glossary and the page. All 29 are the same term in another shape:
// a plural, the definite article, a clitic, or a gloss that drops the head noun
// and keeps the adjective. None of them is a wrong headword and none of them
// needs a page edit, so they are the test for the Arabic folds.
//
// When the folds land, `arabicHeadwordPresent(headword, pageText)` in
// scripts/lib/gloss-match.mjs makes every pair here match and this file goes
// from skipped to passing with no change to the fixture. A pair that stops
// matching is a fold that got looser or a row that drifted, and both are worth
// seeing.
const here = path.dirname(fileURLToPath(import.meta.url));
const fixture = JSON.parse(
  fs.readFileSync(path.join(here, 'fixtures', 'gloss-arabic-normalisation.json'), 'utf8'),
);

test('every fixture row carries a headword, a page form and a page', () => {
  assert.equal(fixture.length, 29);
  for (const row of fixture) {
    assert.ok(row.en, 'english term');
    assert.ok(row.headword, `headword for ${row.en}`);
    assert.ok(row.pageForm, `page form for ${row.en}`);
    assert.ok(fs.existsSync(path.join(here, '..', 'content', 'mit-6100l', `${row.page}.md`)), `page for ${row.en}`);
    assert.notEqual(row.headword, row.pageForm, `${row.en} would not need a fold`);
  }
});

test(
  'each headword is found in the page form it drifted from',
  { skip: 'awaiting the Arabic folds in scripts/lib/gloss-match.mjs' },
  () => {
    const misses = fixture.filter((row) => !glossMatch.arabicHeadwordPresent(row.headword, row.pageForm));
    assert.deepEqual(misses.map((row) => `${row.en}: ${row.headword} vs ${row.pageForm}`), []);
  },
);
