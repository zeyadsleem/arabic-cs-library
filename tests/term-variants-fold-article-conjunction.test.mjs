import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// A page writes the definite or conjoined form of a glossary lemma:
// القاعدة والحدود against قاعدة وحدود, التقسيم والتغلب against تقسيم وتغلب.
// That is the same name with its article and its conjunction, not a second
// name, and the row stays a lemma. The fixtures are the shapes the drift report
// printed as phantom sites in ostep and hello-algo.
function run(pages, terms, extra = []) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tv-fold-'));
  fs.writeFileSync(path.join(dir, 'page.md'), ['# page', '', ...pages, ''].join('\n'));
  const glossary = path.join(dir, 'glossary.json');
  fs.writeFileSync(glossary, JSON.stringify({ course: 'fx', terms }));
  return spawnSync(
    process.execPath,
    [path.join(root, 'scripts/check-term-variants.mjs'), 'fx', '--pages', dir, '--glossary', glossary, '--json', ...extra],
    { encoding: 'utf8' },
  );
}

test('the definite and conjoined form of a lemma is not drift', () => {
  const out = run(['**base and bounds (القاعدة والحدود)** here.'], [{ en: 'base and bounds', ar: 'قاعدة وحدود' }]);
  assert.equal(out.status, 0, out.stderr);
  assert.equal(JSON.parse(out.stdout).driftSites, 0);
});

test('a slash joins two names, and the article on either half folds', () => {
  const out = run(['**base/bounds (القاعدة/الحدود)** here.'], [{ en: 'base/bounds', ar: 'قاعدة/حدود' }]);
  assert.equal(out.status, 0, out.stderr);
  assert.equal(JSON.parse(out.stdout).driftSites, 0);
});

test('the page writing the conjoined form is one name, not two', () => {
  const out = run(
    ['**divide and conquer (التقسيم والتغلب)** first.', '**divide and conquer (تقسيم وتغلب)** second.'],
    [{ en: 'divide and conquer', ar: 'تقسيم وتغلب' }],
  );
  assert.equal(out.status, 0, out.stderr);
  const result = JSON.parse(out.stdout);
  assert.equal(result.pageVariants.length, 0);
  assert.equal(result.driftSites, 0);
});

test('a word that begins with و on its own is not a conjunction', () => {
  // وحدة is a first word: nothing before it can be conjoined to it.
  const out = run(
    ['**unit (وحدة)** first.', '**unit (حدة)** second.'],
    [{ en: 'unit', ar: 'وحدة' }],
  );
  assert.equal(out.status, 1, out.stderr);
  const result = JSON.parse(out.stdout);
  assert.equal(result.pageVariants.length, 1, 'two names is still two names');
});

// A case ending can be written with the tanwin after its alif (نصّاً, عدداً)
// instead of on the letter before it. The alif then arrives before the flag is
// set, and the name keys as نصا against the row's نص. The single drift site left
// in crafting-interpreters is this shape.
test('a tanwin written after its alif is still a case ending', () => {
  const out = run(['**string (نصّاً)** here.'], [{ en: 'string', ar: 'نصّ' }]);
  assert.equal(out.status, 0, out.stderr);
  assert.equal(JSON.parse(out.stdout).driftSites, 0);
});

test('a word that merely ends in alif keeps it', () => {
  // هنا is a word, not a case ending: nothing folds its alif away.
  const out = run(['**here (هنا)** first.', '**here (هن)** second.'], [{ en: 'here', ar: 'هنا' }]);
  assert.equal(out.status, 1, out.stderr);
  assert.equal(JSON.parse(out.stdout).pageVariants.length, 1);
});
