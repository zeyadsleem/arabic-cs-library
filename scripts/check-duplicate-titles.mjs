#!/usr/bin/env node
// Fails when a page's first block is a heading that repeats its front-matter
// title. The sheet already prints the title as the page's h1, so the body copy
// puts the same heading twice in a row in front of the reader.
//
// Usage:
//   node scripts/check-duplicate-titles.mjs           # lists every page, exits 1
//   node scripts/check-duplicate-titles.mjs --json    # machine-readable
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { findDuplicateTitles } from './lib/duplicate-title.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const contentDir = path.join(root, 'content');
const duplicates = findDuplicateTitles(contentDir);

if (process.argv.includes('--json')) {
  console.log(JSON.stringify({ count: duplicates.length, duplicates }, null, 2));
} else if (!duplicates.length) {
  // A check whose success is silence cannot be told from a check that never ran, and
  // that difference cost five rounds today. The count is printed whether it is zero or
  // not, so a green chain line says what was looked at.
  console.log('duplicate titles: 0 page(s) open with a heading that repeats the page title.');
} else if (duplicates.length) {
  console.error(
    `\n${duplicates.length} page(s) open with a heading that repeats the page title, ` +
      'so the reader sees the same heading twice:'
  );
  for (const { file } of duplicates) console.error(`  - ${path.relative(root, file)}`);
  console.error(
    '\nThe sheet prints the front-matter title as the h1, so delete the leading heading line.'
  );
}
if (duplicates.length) process.exit(1);
