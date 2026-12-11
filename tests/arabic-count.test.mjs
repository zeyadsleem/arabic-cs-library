import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import {
  bookForms,
  countedNoun,
  formatCount,
  inProgressForms,
  pageForms,
  pageTotalForms,
  sectionForms,
  sourceForms,
  visibleBookForms,
} from '../src/lib/arabic-count.js';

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

test('the shared form sets read right at zero, one and two', () => {
  assert.equal(countedNoun(0, sourceForms), 'مصدر في الطابور');
  assert.equal(countedNoun(1, sourceForms), 'مصدر واحد في الطابور');
  assert.equal(countedNoun(2, sourceForms), 'مصدران في الطابور');
  assert.equal(countedNoun(0, bookForms), 'كتاب مكتمل');
  assert.equal(countedNoun(2, bookForms), 'كتابان مكتملان');
  assert.equal(countedNoun(60, bookForms), 'كتاباً مكتملاً');
  assert.equal(countedNoun(0, pageTotalForms), 'صفحة مترجمة');
  assert.equal(countedNoun(12767, pageTotalForms), 'صفحة مترجمة');
  assert.equal(countedNoun(883, pageForms), 'صفحة');
  assert.equal(countedNoun(2, pageForms), 'صفحتان');
  assert.equal(countedNoun(0, sectionForms), 'قسم للقراءة');
  assert.equal(countedNoun(0, inProgressForms), 'كتاب قيد الإنجاز');
  assert.equal(countedNoun(0, visibleBookForms), 'لا كتاب');
});

test('counts are grouped the same way on every page', () => {
  assert.equal(formatCount(12767), '12,767');
  assert.equal(formatCount(883), '883');
  assert.equal(formatCount(0), '0');
  assert.equal(formatCount(undefined), '0');
});

// A page that writes its own noun after a count is right for exactly one number
// and silently wrong for every other one: that is how the about page shipped
// "0 مصدراً في الطابور" after the home page had been fixed. Every count on the
// site goes through countedNoun, so the fixed noun must not appear next to an
// interpolation.
const NOUNS = [
  'كتاباً',
  'كتاب',
  'كتب',
  'صفحة',
  'صفحات',
  'مصدراً',
  'مصدر',
  'مصادر',
  'قسماً',
  'قسم',
  'أقسام',
];

const routeFiles = (dir) =>
  readdirSync(dir).flatMap((entry) => {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) return routeFiles(path);
    return path.endsWith('.svelte') ? [path] : [];
  });

test('no page puts a fixed noun straight after a count', () => {
  const pattern = new RegExp(`\\{[^}]*\\}\\s*(${NOUNS.join('|')})(?![\\u0621-\\u064A])`);
  const offenders = [];
  for (const file of routeFiles('src/routes')) {
    const lines = readFileSync(file, 'utf8').split('\n');
    lines.forEach((line, index) => {
      if (pattern.test(line)) {
        offenders.push(`${file}:${index + 1}: ${line.trim()}`);
      }
    });
  }
  assert.deepEqual(offenders, []);
});
