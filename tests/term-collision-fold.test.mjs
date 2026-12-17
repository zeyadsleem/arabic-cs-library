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

// The English plural fold took "es" off any word ending in "es", so a term and
// its own plural arrived at two keys: "address space" against "address spaces",
// "stack trace" against "stack traces", "package" against "packages". Three
// pairs across the library were reported as collisions, and two of them were
// then closed with a record written around the bug. The plural now comes off as
// one plural: "es" only after a sibilant, otherwise one "s", and "ss" stays.

test('a term and its own plural reach one key, whatever the plural ending', () => {
  const { glossary } = fixture([
    { en: 'address space', ar: 'فضاء عناوين', firstPage: 'a' },
    { en: 'address spaces', ar: 'فضاء عناوين', firstPage: 'b' },
    { en: 'box', ar: 'صندوق', firstPage: 'a' },
    { en: 'boxes', ar: 'صندوق', firstPage: 'b' },
    { en: 'process', ar: 'عملية', firstPage: 'a' },
    { en: 'processes', ar: 'عملية', firstPage: 'b' },
    { en: 'class', ar: 'صنف', firstPage: 'a' },
    { en: 'classes', ar: 'صنف', firstPage: 'b' },
  ]);
  const result = run(glossary);
  assert.equal(result.status, 0, result.stdout + result.stderr);
});

test('two different English terms under one name still collide', () => {
  const { glossary } = fixture([
    { en: 'remaining issues', ar: 'مسائل متبقية', firstPage: 'a' },
    { en: 'remaining problems', ar: 'مسائل متبقية', firstPage: 'b' },
  ]);
  const result = run(glossary);
  assert.equal(result.status, 1, 'issues and problems are two words, not one plural');
  assert.match(result.stdout, /متبقية/);
});

// An English compound is written joined, hyphened or spaced, and the same book
// uses more than one: hash table and hashtable, back end and backend, display
// name and displayName, name servers and nameservers, trade-offs and tradeoffs.
// Space placement inside a compound is spelling, so the collision gate reads
// them as one term. Four of those pairs were being closed with an excuse and one
// with a homonym record, which is a record written around a rule rather than a
// rule that is right.

test('a compound and its joined spelling are one term, not a collision', () => {
  const { glossary } = fixture([
    { en: 'hash table', ar: 'جدول تجزئة', firstPage: 'a' },
    { en: 'hashtable', ar: 'جدول تجزئة', firstPage: 'b' },
    { en: 'back end', ar: 'واجهة الخلفية', firstPage: 'a' },
    { en: 'backend', ar: 'واجهة الخلفية', firstPage: 'b' },
    { en: 'displayName', ar: 'اسم العرض', firstPage: 'a' },
    { en: 'display name', ar: 'اسم العرض', firstPage: 'b' },
    { en: 'trade-offs', ar: 'مقايضات', firstPage: 'a' },
    { en: 'tradeoffs', ar: 'مقايضات', firstPage: 'b' },
  ]);
  const result = run(glossary);
  assert.equal(result.status, 0, result.stdout + result.stderr);
});

test('two different compounds under one name still collide', () => {
  const { glossary } = fixture([
    { en: 'hash table', ar: 'جدول تجزئة', firstPage: 'a' },
    { en: 'hash function', ar: 'جدول تجزئة', firstPage: 'b' },
  ]);
  const result = run(glossary);
  assert.equal(result.status, 1, 'a table and a function are two terms');
});

// --summary is what the content chain runs, so the chain log carries one line
// instead of a hundred. It must not be a softer gate: the same unrecorded pair
// still fails, and the line names the pair.
test('--summary prints one line and still fails the run on an unrecorded collision', () => {
  const { glossary } = fixture([
    { en: 'hash table', ar: 'جدول تجزئة', firstPage: 'a' },
    { en: 'hash function', ar: 'جدول تجزئة', firstPage: 'b' },
  ]);
  const result = spawnSync(process.execPath, [script, 'fx', '--glossary', glossary, '--summary'], {
    encoding: 'utf8',
  });
  assert.equal(result.status, 1, 'an unrecorded pair fails the run whatever the output mode');
  assert.match(result.stdout, /term collisions: 1 shared Arabic name\(s\)/);
  assert.match(result.stdout, /fx: جدول تجزئة ← /);
  assert.match(result.stdout, /hash table/);
  assert.match(result.stdout, /hash function/);
});
