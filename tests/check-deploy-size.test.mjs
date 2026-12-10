import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { closeSync, ftruncateSync, mkdirSync, mkdtempSync, openSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { BLOCK_BYTES, measureOutput, WARN_BYTES } from '../scripts/check-deploy-size.mjs';

const tool = fileURLToPath(new URL('../scripts/check-deploy-size.mjs', import.meta.url));
function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'deploy-size-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  writeFileSync(join(root, 'index.html'), '');
  return root;
}
function write(root, path, bytes) {
  const file = join(root, path);
  mkdirSync(dirname(file), { recursive: true });
  const fd = openSync(file, 'w');
  try { ftruncateSync(fd, bytes); } finally { closeSync(fd); }
}
const cli = (...args) => spawnSync(process.execPath, [tool, ...args], { encoding: 'utf8' });

test('counts bytes by bucket and course once per published path', (t) => {
  const root = fixture(t);
  write(root, 'book/sicp/ch/lesson/index.html', 60);
  write(root, 'book/sicp/ch/lesson/__data.json', 30);
  write(root, 'images/sicp/chart.webp', 10);
  write(root, 'quiz/quizzes/sicp-ch--lesson.json', 20);
  assert.deepEqual(measureOutput(root), {
    bytes: 120, files: 5,
    buckets: [['Book pages', 60], ['Book data JSON', 30], ['Quiz', 20], ['Images', 10], ['Other', 0]],
    courses: [['sicp', 100]],
  });
});

test('CLI warns and blocks exactly at each boundary', (t) => {
  const root = fixture(t);
  for (const [bytes, code, message] of [
    [WARN_BYTES - 1, 0, null], [WARN_BYTES, 0, /WARNING/],
    [BLOCK_BYTES - 1, 0, /WARNING/], [BLOCK_BYTES, 1, /Deployment blocked/],
  ]) {
    write(root, 'payload.bin', bytes);
    const result = cli(root);
    assert.equal(result.status, code);
    if (message) assert.match(result.stderr, message);
    else assert.equal(result.stderr, '');
  }
});

test('missing output fails closed', (t) => {
  assert.equal(cli(join(fixture(t), 'absent')).status, 1);
});
