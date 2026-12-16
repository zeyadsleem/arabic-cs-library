import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const script = path.join(root, 'scripts/check-term-collisions.mjs');

// The collision key stripped the definite article only at the start of the name,
// so المسح التسلسلي and مسح تسلسلي were different keys and the same for
// التحليل المعجمي against تحليل معجمي: eight real collisions across the library
// were invisible to the gate. The fold now strips the article on each word, for
// collision keying only. These tests pin both halves: the pairs that were hidden
// now collide, and a name whose ال belongs to the word (a form-VIII masdar) does
// not fold onto a shorter, different name.

function fixture(terms) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tc-fold-'));
  const glossary = path.join(dir, 'glossary.json');
  fs.writeFileSync(glossary, JSON.stringify({ course: 'fx', terms }, null, 2));
  return { dir, glossary };
}

function run(glossary) {
  return spawnSync(process.execPath, [script, 'fx', '--glossary', glossary], { encoding: 'utf8' });
}

test('the article comes off every word, so a pair hidden on a later word collides', () => {
  const { glossary } = fixture([
    { en: 'SeqScan', ar: 'المسح التسلسلي', firstPage: 'p1' },
    { en: 'sequential scan', ar: 'مسح تسلسلي', firstPage: 'p2' },
  ]);
  const result = run(glossary);
  assert.equal(result.status, 1, 'one name in two spellings is a collision');
  assert.match(result.stdout, /مسح/);
});

test('the same holds when the article sits on the head word only', () => {
  const { glossary } = fixture([
    { en: 'lexing', ar: 'تحليل معجمي', firstPage: 'p1' },
    { en: 'scanning', ar: 'التحليل المعجمي', firstPage: 'p2' },
  ]);
  assert.equal(run(glossary).status, 1);
});

test('a name whose ال belongs to the word does not fold onto a shorter name', () => {
  const { glossary } = fixture([
    { en: 'commitment', ar: 'التزام', firstPage: 'p1' },
    { en: 'two-stage commitment', ar: 'التزام على مرحلتين', firstPage: 'p2' },
    { en: 'exception capture', ar: 'التقاط الاستثناء', firstPage: 'p3' },
    { en: 'capture', ar: 'التقاط', firstPage: 'p4' },
  ]);
  // The masdar ال is the word's own first two letters: the fold takes one
  // article per word and never eats into the stem, so a compound stays distinct
  // from its head word and the gate does not invent a collision here.
  assert.equal(run(glossary).status, 0);
});

test('a preposition is not an article: a prepositional phrase does not fold onto the bare noun', () => {
  const { glossary } = fixture([
    { en: 'value', ar: 'قيمة', firstPage: 'p1' },
    { en: 'by value', ar: 'بالقيمة', firstPage: 'p2' },
    { en: 'passed by value', ar: 'بالقيمة', firstPage: 'p3' },
  ]);
  const result = run(glossary);
  assert.equal(result.status, 1, 'the two by-value rows are one name in two spellings');
  assert.doesNotMatch(result.stdout, /قيمة \(/, 'the bare noun must not join them');
});
