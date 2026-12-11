import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const script = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../scripts/check-headings.mjs');

function fixture(files) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'check-headings-'));
  for (const [rel, body] of Object.entries(files)) {
    const full = path.join(root, rel);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, body);
  }
  return root;
}

function run(root) {
  const out = spawnSync(process.execPath, [script, '--root', root, '--json'], { encoding: 'utf8' });
  return { status: out.status, json: JSON.parse(out.stdout) };
}

test('an HTML heading counts as a heading, and its Arabic is a violation', () => {
  const root = fixture({
    'content/demo/a.md': '---\ntitle: "Demo page (صفحة)"\n---\n\n<h2 id="resources">الموارد</h2>\n\n## Topics (الموضوعات)\n',
  });
  const { status, json } = run(root);
  const course = json.courses[0];
  assert.equal(course.headings, 2, 'HTML h2 and the markdown heading both count');
  assert.equal(course.noLatin, 1, 'only the HTML heading is Arabic-first');
  assert.equal(course.noLatinTitles, 0);
  assert.equal(status, 1);
});

test('an Arabic-only frontmatter title is a violation of its own', () => {
  const root = fixture({
    'content/demo/a.md': '---\ntitle: "عنوان عربي فقط"\n---\n\n## Topics (الموضوعات)\n',
  });
  const { json } = run(root);
  const course = json.courses[0];
  assert.equal(course.titles, 1);
  assert.equal(course.noLatinTitles, 1);
  assert.equal(course.noLatin, 0, 'the heading itself is converted');
});

test('a page whose title and headings are both converted is clean', () => {
  const root = fixture({
    'content/demo/a.md': '---\ntitle: "Demo page (صفحة)"\n---\n\n<h2 id="resources">Resources (الموارد)</h2>\n\n## Topics (الموضوعات)\n',
  });
  const { status, json } = run(root);
  const course = json.courses[0];
  assert.equal(course.violations, 0);
  assert.equal(status, 0);
});

test('a heading inside a fence is still not structure', () => {
  const root = fixture({
    'content/demo/a.md': '---\ntitle: "Demo page (صفحة)"\n---\n\n```html\n<h2>الموارد</h2>\n```\n',
  });
  const { json } = run(root);
  assert.equal(json.courses[0].headings, 0);
  assert.equal(json.courses[0].violations, 0);
});

function gitFixture(files) {
  const root = fixture(files);
  const git = (...args) => spawnSync('git', args, { cwd: root, encoding: 'utf8' });
  git('init', '-q');
  git('config', 'user.email', 'test@example.com');
  git('config', 'user.name', 'Test');
  git('add', '-A');
  git('commit', '-q', '-m', 'base');
  return root;
}

function runAgainst(root, ref) {
  const out = spawnSync(process.execPath, [script, '--root', root, '--json', '--against', ref], {
    cwd: root,
    encoding: 'utf8',
  });
  return { status: out.status, json: JSON.parse(out.stdout) };
}

test('an HTML heading clipped behind its English is caught, paired by id', () => {
  const root = gitFixture({
    'content/demo/a.md':
      '---\ntitle: "Demo page (صفحة العرض)"\n---\n\n<h2 id="resources">الموارد والتفاصيل</h2>\n',
  });
  fs.writeFileSync(
    path.join(root, 'content/demo/a.md'),
    '---\ntitle: "Demo page (صفحة العرض)"\n---\n\n<h2 id="resources">Resources (الموارد)</h2>\n',
  );
  const { json } = runAgainst(root, 'HEAD');
  const course = json.courses[0];
  assert.equal(course.clippedArabic, 1, 'the Arabic lost its second half');
});

test('a frontmatter title clipped behind its English is caught', () => {
  const root = gitFixture({
    'content/demo/a.md': '---\ntitle: "عنوان عربي طويل"\n---\n\n## Topics (الموضوعات)\n',
  });
  fs.writeFileSync(
    path.join(root, 'content/demo/a.md'),
    '---\ntitle: "Long Arabic title (عنوان)"\n---\n\n## Topics (الموضوعات)\n',
  );
  const { json } = runAgainst(root, 'HEAD');
  assert.equal(json.courses[0].clippedArabic, 1);
  assert.equal(json.courses[0].noLatinTitles, 0, 'English-first, so the shape check passes');
});

test('an HTML heading whose text wraps onto a second line is one heading', () => {
  const root = fixture({
    'content/demo/a.md':
      '---\ntitle: "Demo page (صفحة)"\n---\n\n<h2 id="resources">Resources\n(الموارد)</h2>\n',
  });
  const { json } = run(root);
  assert.equal(json.courses[0].headings, 1);
  assert.equal(json.courses[0].noLatin, 0);
});

test('an unchanged page reports no clipping against its own base', () => {
  const root = gitFixture({
    'content/demo/a.md':
      '---\ntitle: "Demo page (صفحة)"\n---\n\n<h2 id="resources">Resources (الموارد)</h2>\n',
  });
  const { json } = runAgainst(root, 'HEAD');
  assert.equal(json.courses[0].violations, 0);
});

test('an h1 quoted in an inline code span is not a heading, and the fence after it still closes', () => {
  // The three-line shape: a sentence quoting `<h1>` in backticks, then a fenced
  // block whose body happens to contain a closing tag. Read as an opening tag,
  // the quoted one ran on to that closer, swallowed the fence, and reported the
  // page's prose as one giant heading.
  const root = fixture({
    'content/demo/a.md': '---\ntitle: "Demo page (صفحة)"\n---\n\nUpdate `<h1>` in the page.\n\n```html\n</h1>\n```\n',
  });
  const { status, json } = run(root);
  const course = json.courses[0];
  assert.equal(course.headings, 0, 'the quoted tag is not structure');
  assert.equal(course.violations, 0);
  assert.equal(status, 0);
});

test('after a quoted h1, fence tracking still works for the rest of the page', () => {
  const root = fixture({
    'content/demo/a.md': '---\ntitle: "Demo page (صفحة)"\n---\n\nUpdate `<h1>` in the page.\n\n```html\n</h1>\n```\n\n## Topics (الموضوعات)\n\n```html\n<h2>الموارد</h2>\n```\n',
  });
  const { json } = run(root);
  const course = json.courses[0];
  assert.equal(course.headings, 1, 'only the real markdown heading counts');
  assert.equal(course.violations, 0, 'the h2 inside the later fence stays out of it');
});

test('a heading may re-word its Arabic, as long as it keeps at least as much', () => {
  const root = gitFixture({
    'content/demo/a.md':
      '---\ntitle: "Demo page (صفحة العرض)"\n---\n\n## Topics (الموضوعات والأفكار)\n',
  });
  // Same length, different words: a term correction, which the gate must allow.
  fs.writeFileSync(
    path.join(root, 'content/demo/a.md'),
    '---\ntitle: "Demo page (صفحة العرض)"\n---\n\n## Topics (الموضوعات والمسائل)\n',
  );
  const { json } = runAgainst(root, 'HEAD');
  assert.equal(json.courses[0].clippedArabic, 0, 'different Arabic of equal length is a correction, not a loss');
});

test('a heading whose Arabic is gutted or removed still fails', () => {
  const gutted = gitFixture({
    'content/demo/a.md':
      '---\ntitle: "Demo page (صفحة العرض)"\n---\n\n## Topics (الموضوعات والأفكار)\n',
  });
  fs.writeFileSync(
    path.join(gutted, 'content/demo/a.md'),
    '---\ntitle: "Demo page (صفحة العرض)"\n---\n\n## Topics (الموضوعات)\n',
  );
  assert.equal(runAgainst(gutted, 'HEAD').json.courses[0].clippedArabic, 1, 'shorter Arabic is a loss');

  const removed = gitFixture({
    'content/demo/a.md':
      '---\ntitle: "Demo page (صفحة العرض)"\n---\n\n## Topics (الموضوعات والأفكار)\n',
  });
  fs.writeFileSync(
    path.join(removed, 'content/demo/a.md'),
    '---\ntitle: "Demo page (صفحة العرض)"\n---\n\n## Topics\n',
  );
  assert.equal(runAgainst(removed, 'HEAD').json.courses[0].clippedArabic, 1, 'no Arabic at all is a loss');
});
