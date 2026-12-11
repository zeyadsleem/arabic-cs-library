import test from 'node:test';
import assert from 'node:assert/strict';

import { arabicKey, loadSenseSplits, splitCovers } from '../scripts/lib/gloss-shapes.mjs';

// A settled sense split is the one class main's checker cannot represent: both
// names are right, and only the table knows it. These tests pin the table's shape
// and the predicate that reads it, so a checker can suppress the pair without
// suppressing anything else.

test('the table records both senses of a split term, with its first mention', () => {
  const splits = loadSenseSplits(process.cwd());
  const acknowledgment = splits.find((split) => split.en === 'acknowledgment');
  assert.ok(acknowledgment, 'the acknowledgment split is missing from docs/term-variants.md');
  assert.equal(acknowledgment.senses.length, 2);
  assert.deepEqual([...acknowledgment.keys].sort(),
    [arabicKey('إقرار'), arabicKey('شكر وتقدير')].sort());
  assert.ok(acknowledgment.senses.some((sense) => sense.how.includes('إقرار بالاستلام')),
    'the first-mention form is part of the record');
});

test('a pair is settled only when every name it uses is a settled sense', () => {
  const acknowledgment = loadSenseSplits(process.cwd()).find((split) => split.en === 'acknowledgment');
  assert.equal(splitCovers(acknowledgment, [arabicKey('شكر وتقدير'), arabicKey('إقرار')]), true);
  assert.equal(splitCovers(acknowledgment, [arabicKey('شكر وتقدير'), arabicKey('إشعار')]), false);
  assert.equal(splitCovers(undefined, [arabicKey('بدل'), arabicKey('محرف')]), false);
  assert.equal(splitCovers(acknowledgment, []), false);
});

test('a section number baked into a gloss is not part of the name', () => {
  // xv6 numbers its exercises and the number ends up inside the gloss: «1.6
  // تمارين» and «10.13 تمارين» are one name, not two.
  assert.equal(arabicKey('1.6 تمارين'), arabicKey('تمارين'));
  assert.equal(arabicKey('10.13 تمارين'), arabicKey('تمارين'));
  assert.equal(arabicKey('1.6 تمارين'), arabicKey('10.13 تمارين'));
  // A number that is part of the term stays: 3D is a word, 3. is a section.
  assert.notEqual(arabicKey('3D printing'), arabicKey('printing'));
});
