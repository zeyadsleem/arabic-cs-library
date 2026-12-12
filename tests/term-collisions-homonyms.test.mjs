import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const script = path.join(root, 'scripts/check-term-collisions.mjs');
const committed = path.join(root, 'scripts/term-collision-homonyms.json');

// A homonym is the one class the collision gate could not represent: two
// different English terms that share one Arabic name in one book, where both
// renderings are right and no page writes a second name to move one of them to.
// Without a record the gate counts it as a defect forever, and the only way to
// clear it is to invent an Arabic name no page uses, which turns a glossary
// ambiguity into a drift site. These tests pin the record and the matching, so a
// recorded homonym stops counting and an unrecorded collision still does.

function fixture(terms) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tc-homonyms-'));
  const glossary = path.join(dir, 'glossary.json');
  fs.writeFileSync(glossary, JSON.stringify({ course: 'fx', terms }, null, 2));
  return { dir, glossary };
}

function records(dir, list) {
  const file = path.join(dir, 'homonyms.json');
  fs.writeFileSync(file, JSON.stringify(list, null, 2));
  return file;
}

function run(glossary, homonyms, course = 'fx') {
  const args = [script, course, '--glossary', glossary];
  if (homonyms) args.push('--homonyms', homonyms);
  return spawnSync(process.execPath, args, { encoding: 'utf8' });
}

const THREE = [
  { en: 'markup', ar: 'ترميز', firstPage: 'lab-locator-challenges' },
  { en: 'tokenization', ar: 'الترميز', firstPage: 'pipeline-basics' },
  { en: 'encoding', ar: 'ترميز', firstPage: 'image-to-image' },
];

test('an unrecorded collision still fails', () => {
  const { glossary } = fixture(THREE);
  const result = run(glossary);
  assert.equal(result.status, 1, 'a shared Arabic name with no record is a defect');
  assert.match(result.stdout, /ترميز/, 'the failing pair is printed');
});

test('a recorded homonym stops counting and prints its reason', () => {
  const { dir, glossary } = fixture(THREE);
  const homonyms = records(dir, [
    {
      course: 'fx',
      ar: 'ترميز',
      en: ['markup', 'tokenization', 'encoding'],
      reason: 'the book names all three with one word and no page writes a second',
    },
  ]);
  const result = run(glossary, homonyms);
  assert.equal(result.status, 0, 'a recorded homonym is a decision, not a defect');
  assert.match(result.stdout, /the book names all three with one word/);
});

test('a record that names one of three terms does not excuse the three-way collision', () => {
  const { dir, glossary } = fixture(THREE);
  const homonyms = records(dir, [
    { course: 'fx', ar: 'ترميز', en: ['markup', 'tokenization'], reason: 'only two of the three terms' },
  ]);
  const result = run(glossary, homonyms);
  assert.equal(result.status, 1, 'the record no longer describes the collision');
});

test('a record for another course does not excuse this one', () => {
  const { dir, glossary } = fixture(THREE);
  const homonyms = records(dir, [
    {
      course: 'other',
      ar: 'ترميز',
      en: ['markup', 'tokenization', 'encoding'],
      reason: 'recorded against another book',
    },
  ]);
  assert.equal(run(glossary, homonyms).status, 1);
});

test('a record for another Arabic name does not excuse this one', () => {
  const { dir, glossary } = fixture(THREE);
  const homonyms = records(dir, [
    { course: 'fx', ar: 'حزمة', en: ['markup', 'tokenization', 'encoding'], reason: 'recorded against another name' },
  ]);
  assert.equal(run(glossary, homonyms).status, 1);
});

test('a record with no reason does not excuse anything', () => {
  const { dir, glossary } = fixture(THREE);
  const homonyms = records(dir, [
    { course: 'fx', ar: 'ترميز', en: ['markup', 'tokenization', 'encoding'], reason: '' },
  ]);
  assert.equal(run(glossary, homonyms).status, 1, 'the reason is what makes the record a decision');
});

test('the committed record file holds one line of reason per homonym', () => {
  assert.ok(fs.existsSync(committed), 'scripts/term-collision-homonyms.json is missing');
  const list = JSON.parse(fs.readFileSync(committed, 'utf8'));
  assert.ok(Array.isArray(list) && list.length > 0, 'the file holds an array of records');
  for (const item of list) {
    assert.equal(typeof item.course, 'string', `course missing on ${JSON.stringify(item)}`);
    assert.equal(typeof item.ar, 'string', `ar missing on ${item.course}/${item.en}`);
    assert.ok(Array.isArray(item.en) && item.en.length >= 2, `en pair missing on ${item.course}/${item.ar}`);
    assert.equal(typeof item.reason, 'string', `reason missing on ${item.course}/${item.ar}`);
    assert.ok(item.reason.trim().length > 20, `reason too short on ${item.course}/${item.ar}`);
    assert.ok(!item.reason.includes('\n'), `reason is one line on ${item.course}/${item.ar}`);
  }
});
