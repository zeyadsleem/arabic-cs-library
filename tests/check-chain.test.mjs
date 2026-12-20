// The two fixtures check-chain needs to be worth anything: a chain where a gate did not
// run, and a chain where every gate ran. Until both were shown to behave, "it detects NOT
// RUN lines" was a claim about code nobody had seen work - and the first version of it
// exited 0 while printing PASS EXCEPT, which is the same green in a different word.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function judge(lines) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'chain-'));
  const log = path.join(dir, 'chain.log');
  fs.writeFileSync(log, lines.join('\n') + '\n', 'utf8');
  const run = spawnSync(process.execPath, [path.join(root, 'scripts/check-chain.mjs'), '--log', log],
    { cwd: root, encoding: 'utf8' });
  return { status: run.status, out: `${run.stdout}${run.stderr}` };
}

test('a gate that did not run is not a pass', () => {
  const { status, out } = judge([
    '### npm run --silent check:x',
    'poster-from-film: not run - ffmpeg is not installed here, and this gate decodes video',
    'exit=0',
  ]);
  assert.notEqual(status, 0, 'a skipped gate must not exit 0');
  assert.match(out, /NOT RUN: poster-from-film/);
});

test('every gate ran and none reported itself as not run', () => {
  const { status, out } = judge([
    '### npm run --silent check:x',
    'poster-from-film: 12 posters, every one pre-reveal',
    'exit=0',
  ]);
  assert.equal(status, 0);
  assert.match(out, /chain: PASS - every gate ran/);
});
