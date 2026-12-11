/**
 * A chapter page is merged from every source file the chapter has, so the gloss
 * checker has to read all of them, not the index and the first section.
 *
 * Both cases here failed before: dive-into-systems reported 215 terms as "not
 * in source" that its later sections define, and pgexercises (sections are
 * HTML, not Markdown) resolved one file per chapter out of twenty-odd. The
 * numbers are asserted loosely on purpose - they are a floor that a partial
 * walk cannot reach, not a snapshot of today's content.
 */
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// A single-course run exits 1 for a course it could not check (no glosses is a
// failure, not a pass), so the exit code is read, not thrown on: the numbers
// are what this test is about.
function check(course) {
  const run = spawnSync(
    process.execPath,
    [path.join(root, 'scripts', 'check-glosses.mjs'), course, '--json'],
    { cwd: root, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 },
  );
  assert.ok(run.stdout, `no output from check-glosses ${course}: ${run.stderr}`);
  return JSON.parse(run.stdout);
}

test('a chapter page is checked against every section file beside its index', () => {
  const result = check('dive-into-systems');
  assert.equal(result.pagesWithoutSource.length, 0, 'every page should resolve a source');
  assert.equal(result.misses.length, 0, 'a term defined in a later section is not a miss');
  assert.ok(
    result.glosses > 500,
    `expected the chapter pages to yield their glosses, got ${result.glosses}`,
  );
  assert.ok(
    result.sourcesChecked > 300,
    `expected every section file to be read, got ${result.sourcesChecked} source files`,
  );
});

test('a section whose source ships as .xhtml as well as .md is read in both', () => {
  // sicp keeps footnotes in the .xhtml only, so a page whose gloss is defined
  // in a footnote missed when the checker stopped at the Markdown.
  const result = check('sicp');
  assert.equal(result.pagesWithoutSource.length, 8, 'front matter pages have no source');
  assert.ok(
    result.sourcesChecked >= 60,
    `expected the .xhtml renderings to be read, got ${result.sourcesChecked} source files`,
  );
});

test('a chapter kept flat beside the other chapters is read in full', () => {
  // ocaml-cs3110 has no chapter directories: chapter--section.md sits beside
  // the other chapters, so an index page had nothing to read.
  const result = check('ocaml-cs3110');
  assert.equal(result.pagesWithoutSource.length, 0, 'every chapter page should resolve its sections');
  assert.ok(
    result.glosses >= 40,
    `expected the flat chapter files to be read, got ${result.glosses} glosses`,
  );
});

test('a chapter whose sections are HTML is read in full too', () => {
  const result = check('pgexercises');
  assert.equal(result.pagesWithoutSource.length, 0, 'every page should resolve a source');
  assert.ok(
    result.sourcesChecked >= 60,
    `expected the chapter HTML files to be read, got ${result.sourcesChecked}`,
  );
});
