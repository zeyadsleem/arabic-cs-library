import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const contentDir = path.join(root, 'content');
const scriptsDir = path.join(root, 'scripts');

/**
 * Every course that has a generator must be generated from its sources, never
 * hand-edited in `content/`. A repair written into `content/<course>` looks
 * correct in the diff and is silently reverted by the next `npm run content`,
 * which is how a merged fix can disappear (kinney, #239 -> #242).
 *
 * Generators that do not own a committed `content/<course>` directory are
 * listed here so the omission is deliberate rather than an accident.
 */
const GENERATORS_WITHOUT_CONTENT_OUTPUT = {
  content: 'builds every course from content/, it does not generate one',
  english: 'writes src/lib/generated/english.json, not a content directory',
  'go-browser': 'writes src/lib/generated only',
  'tanstack-briefs': 'writes src/lib/generated only',
  tanstack: 'generates tanstack-router and tanstack-form from remote captures',
  'go-tour': 'generates content-src/go-tour pages consumed by another build',
};

const generatorCourses = () =>
  fs
    .readdirSync(scriptsDir)
    .map((file) => file.match(/^build-(.+)\.mjs$/))
    .filter(Boolean)
    .map((match) => match[1])
    .filter((course) => !(course in GENERATORS_WITHOUT_CONTENT_OUTPUT))
    .filter((course) => fs.existsSync(path.join(contentDir, course)))
    .sort();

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

const courses = generatorCourses();

test('the generator list is not empty', () => {
  assert.ok(courses.length > 0, 'no course with a build-<course>.mjs and a content/<course> directory was found');
});

for (const course of courses) {
  test(`${course}: content/ matches a build from its sources`, { skip: inWorkTree ? false : 'not a git work tree' }, () => {
    const script = path.join('scripts', `build-${course}.mjs`);
    assert.ok(fs.existsSync(path.join(root, script)), `${script} is missing`);

    execFileSync(process.execPath, [script], { cwd: root, stdio: 'pipe' });

    const dirty = git(['status', '--porcelain', '--', `content/${course}`])
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    if (dirty.length > 0) {
      const files = dirty.map((line) => line.replace(/^\S+\s+/, ''));
      assert.fail(
        `${course}: ${script} rewrites ${files.length} committed file(s) under content/${course}, ` +
          `starting with ${files[0]}. The repair belongs in the course's sources ` +
          `(content-src/${course}*), not in content/${course}, or the next content build will revert it.`,
      );
    }
  });
}
