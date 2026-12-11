/**
 * The site imports `src/lib/generated`, not `content/`. A glossary correction
 * committed to `content/<course>/glossary.json` therefore does nothing for a
 * reader until someone rebuilds, and for a day 391 corrected terms sat in the
 * tree unregenerated while the site served the old forms.
 *
 * `content/<course>` already has a guard of this shape (tests/generated-content).
 * This is the same guard for the generated directory, so a stale rebuild fails
 * a test instead of relying on a CI shell step that only runs on GitHub.
 */
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const generated = path.join('src', 'lib', 'generated');

const git = (args) =>
  execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });

const inWorkTree = (() => {
  try {
    git(['rev-parse', '--is-inside-work-tree']);
    return true;
  } catch {
    return false;
  }
})();

test(
  'src/lib/generated matches a rebuild from content/',
  { skip: inWorkTree ? false : 'not a git work tree' },
  () => {
    assert.ok(fs.existsSync(path.join(root, 'scripts', 'build-content.mjs')));
    execFileSync(process.execPath, [path.join('scripts', 'build-content.mjs')], {
      cwd: root,
      stdio: 'pipe',
    });

    const dirty = git(['status', '--porcelain', '--', generated])
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => line.replace(/^\S+\s+/, ''));

    assert.deepEqual(
      dirty,
      [],
      `the build rewrites ${dirty.length} committed file(s) under ${generated}, starting with ` +
        `${dirty[0] || 'nothing'}. Run \`npm run content\` and commit the result: the site serves ` +
        'these files, so an unregenerated build means readers see the old content.'
    );
  }
);
