import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// Normalising folds آ to ا, so a page that writes the definite form of a word
// beginning with آ (الآلية) keys as الاليه and one article strip leaves اليه,
// while the row's bare آلية keys as يه. The two spellings of one name then
// reported as drift, and a headword pass that takes the article off the rows
// manufactured that drift on every page that kept it.
function driftFor(pageGloss, rowArabic) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tv-maddah-'));
  fs.writeFileSync(path.join(dir, 'page.md'), `# page\n\n**machine translation (${pageGloss})** here.\n`);
  const glossary = path.join(dir, 'glossary.json');
  fs.writeFileSync(glossary, JSON.stringify({ course: 'fx', terms: [{ en: 'machine translation', ar: rowArabic }] }));
  const run = spawnSync(
    process.execPath,
    [path.join(root, 'scripts/check-term-variants.mjs'), 'fx', '--pages', dir, '--glossary', glossary, '--json'],
    { encoding: 'utf8' },
  );
  assert.equal(run.status, 0, run.stderr);
  return JSON.parse(run.stdout).driftSites;
}

test('a definite page form of a word beginning with آ matches its bare row', () => {
  assert.equal(driftFor('الترجمة الآلية', 'ترجمة آلية'), 0);
});

test('the same pair still drifts when the names really differ', () => {
  assert.equal(driftFor('الترجمة الحرفية', 'ترجمة آلية'), 1);
});
