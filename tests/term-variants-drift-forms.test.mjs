import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// The sentinel course is the fixture this reproduces: one folded name written in
// two spellings, reported as one spelling with the total. The stray site hid
// inside a count of three and read as agreement with the majority it was not
// part of.
function fixture() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tv-forms-'));
  fs.writeFileSync(path.join(dir, 'page.md'), [
    '# page',
    '',
    '**guard value (قيمة حارس)** first.',
    '',
    '**guard value (قيمة حارس)** second.',
    '',
    '**guard value (قيمةُ حارسٍ)** third.',
    '',
  ].join('\n'));
  const glossary = path.join(dir, 'glossary.json');
  fs.writeFileSync(glossary, JSON.stringify({
    course: 'fx',
    terms: [{ en: 'guard value', ar: 'قيمة الحماية' }],
  }));
  return { dir, glossary };
}

function run(extra = []) {
  const { dir, glossary } = fixture();
  return spawnSync(
    process.execPath,
    [path.join(root, 'scripts/check-term-variants.mjs'), 'fx', '--pages', dir, '--glossary', glossary, ...extra],
    { encoding: 'utf8' },
  );
}

test('a drift group keeps each distinct spelling with its own count', () => {
  const out = run(['--json']);
  assert.equal(out.status, 0, out.stderr);
  const drift = JSON.parse(out.stdout).drift;
  assert.equal(drift.length, 1);
  const [name] = drift[0].names;
  assert.equal(name.count, 3, 'the folded name still counts every site');
  assert.deepEqual(
    name.forms.map((form) => [form.raw, form.count]),
    [['قيمة حارس', 2], ['قيمةُ حارسٍ', 1]],
    'each spelling carries the sites that write it, not the total',
  );
});

test('the printed report does not show one spelling with the group total', () => {
  const out = run(['--raw']);
  assert.equal(out.status, 0, out.stderr);
  assert.match(out.stdout, /2x\s+قيمة حارس/);
  assert.match(out.stdout, /1x\s+قيمةُ حارسٍ/);
  assert.doesNotMatch(out.stdout, /3x\s+قيمة حارس/, 'the total must not be printed against one spelling');
});

// The dual is the same name in another grammatical number, not a second name.
// mit-6100l's twenty-five page-variant sites were four groups of it.
function dualFixture() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tv-dual-'));
  fs.writeFileSync(path.join(dir, 'page.md'), [
    '# page',
    '',
    '**algorithm (الخوارزميات)** first.',
    '',
    '**algorithm (الخوارزميات)** second.',
    '',
    '**algorithm (خوارزميتين)** third.',
    '',
  ].join('\n'));
  const glossary = path.join(dir, 'glossary.json');
  fs.writeFileSync(glossary, JSON.stringify({ course: 'fx', terms: [{ en: 'algorithm', ar: 'خوارزمية' }] }));
  return { dir, glossary };
}

test('a dual beside a plural is not a variant, and it is reported apart', () => {
  const { dir, glossary } = dualFixture();
  const out = spawnSync(
    process.execPath,
    [path.join(root, 'scripts/check-term-variants.mjs'), 'fx', '--pages', dir, '--glossary', glossary, '--json'],
    { encoding: 'utf8' },
  );
  assert.equal(out.status, 0, out.stderr);
  const result = JSON.parse(out.stdout);
  assert.equal(result.pageVariants.length, 0, 'one name in two numbers is not two names');
  assert.equal(result.variantSites, 0);
  assert.deepEqual(result.dualForms.map((row) => [row.en, row.names[0].raw]), [['algorithm', 'خوارزميتين']]);
});

test('a word that only ends like a dual is still a different name', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tv-dual-neg-'));
  fs.writeFileSync(path.join(dir, 'page.md'), '# page\n\n**algorithm (بيتا)** first.\n\n**algorithm (الخوارزميات)** second.\n');
  const glossary = path.join(dir, 'glossary.json');
  fs.writeFileSync(glossary, JSON.stringify({ course: 'fx', terms: [{ en: 'algorithm', ar: 'خوارزمية' }] }));
  const out = spawnSync(
    process.execPath,
    [path.join(root, 'scripts/check-term-variants.mjs'), 'fx', '--pages', dir, '--glossary', glossary, '--json'],
    { encoding: 'utf8' },
  );
  // Two names is a conflict, so the run exits 1: the point is that بيتا was not
  // taken for a dual and quietly excused.
  assert.equal(out.status, 1, out.stderr);
  const result = JSON.parse(out.stdout);
  assert.equal(result.pageVariants.length, 1, 'بيتا is four letters and not a dual');
  assert.equal(result.dualForms.length, 0);
});
