/**
 * Every book in library.json must carry a status the content build publishes,
 * and every book that has a structure file must actually produce sections.
 *
 * This exists because a single unrecognised status string ("complete" instead of
 * "translated") made build-content skip a finished book entirely: 134 pages left
 * the repository and the site served a course page whose every lesson 404ed,
 * with a green build. The build now refuses that case; this test keeps the data
 * side honest even if the build is changed again.
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const contentDir = path.join(root, 'content');
const sectionsDir = path.join(root, 'src', 'lib', 'generated', 'sections');
const PUBLISHABLE_STATUSES = new Set(['translated', 'in-progress']);

const library = JSON.parse(fs.readFileSync(path.join(contentDir, 'library.json'), 'utf8'));

test('every book in library.json has a status the content build publishes', () => {
  const unknown = library.books.filter((book) => !PUBLISHABLE_STATUSES.has(book.status));
  assert.deepEqual(
    unknown.map((book) => `${book.id}: ${JSON.stringify(book.status)}`),
    [],
    `books must use one of ${[...PUBLISHABLE_STATUSES].join(', ')}; ` +
      'any other value makes the build skip the book and ship 404s'
  );
});

test('every book with a structure file produces at least one section', () => {
  const books = library.books.filter((book) =>
    fs.existsSync(path.join(contentDir, `${book.id}-structure.json`))
  );
  assert.ok(books.length > 0, 'no book has a structure file');
  const generated = new Set(fs.readdirSync(sectionsDir));
  const empty = books
    .filter((book) => ![...generated].some((name) => name.startsWith(`${book.id}__`)))
    .map((book) => `${book.id} (status ${book.status})`);
  assert.deepEqual(empty, [], 'these books have content but published no sections');
});
