import test from 'node:test';
import assert from 'node:assert/strict';
import { countedNoun } from '../src/lib/arabic-count.js';

const sources = {
  zero: 'مصدر في الطابور',
  one: 'مصدر واحد في الطابور',
  two: 'مصدران في الطابور',
  few: 'مصادر في الطابور',
  many: 'مصدراً في الطابور',
  hundred: 'مصدر في الطابور',
};

test('zero, one and two take their own form, not the accusative plural', () => {
  assert.equal(countedNoun(0, sources), 'مصدر في الطابور');
  assert.equal(countedNoun(1, sources), 'مصدر واحد في الطابور');
  assert.equal(countedNoun(2, sources), 'مصدران في الطابور');
});

test('three to ten take the plural and eleven up the accusative singular', () => {
  assert.equal(countedNoun(3, sources), 'مصادر في الطابور');
  assert.equal(countedNoun(10, sources), 'مصادر في الطابور');
  assert.equal(countedNoun(11, sources), 'مصدراً في الطابور');
  assert.equal(countedNoun(60, sources), 'مصدراً في الطابور');
  assert.equal(countedNoun(2859, sources), 'مصدراً في الطابور');
  assert.equal(countedNoun(12767, sources), 'مصدراً في الطابور');
});

test('exact multiples of a hundred take the singular genitive', () => {
  assert.equal(countedNoun(100, sources), 'مصدر في الطابور');
  assert.equal(countedNoun(200, sources), 'مصدر في الطابور');
  assert.equal(countedNoun(1000, sources), 'مصدر في الطابور');
  assert.equal(countedNoun(1200, sources), 'مصدر في الطابور');
});

test('past a hundred the last two digits still decide, all the way down', () => {
  assert.equal(countedNoun(101, sources), 'مصدر في الطابور');
  assert.equal(countedNoun(102, sources), 'مصدران في الطابور');
  assert.equal(countedNoun(103, sources), 'مصادر في الطابور');
  assert.equal(countedNoun(110, sources), 'مصادر في الطابور');
  assert.equal(countedNoun(111, sources), 'مصدراً في الطابور');
  assert.equal(countedNoun(201, sources), 'مصدر في الطابور');
  assert.equal(countedNoun(302, sources), 'مصدران في الطابور');
});

test('a missing or nonsense count is read as zero rather than throwing', () => {
  assert.equal(countedNoun(undefined, sources), 'مصدر في الطابور');
  assert.equal(countedNoun('', sources), 'مصدر في الطابور');
  assert.equal(countedNoun(-3, sources), 'مصادر في الطابور');
});
