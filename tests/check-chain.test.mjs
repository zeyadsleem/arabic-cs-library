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

test('every gate in the captured log ran and none reported itself as not run', () => {
  const { status, out } = judge([
    '### npm run --silent check:x',
    'poster-from-film: 12 posters, every one pre-reveal',
    'exit=0',
  ]);
  assert.equal(status, 0);
  // The line does not say "every gate ran": --log judges a log it did not produce, so the most
  // it can honestly claim is that nothing in the log reported itself as not run.
  assert.match(out, /chain: PASS - the captured run exited 0 and no gate reported itself as not run/);
});

// The && chain is fail-fast: the first failing gate ends the shell line, so a red run named one
// failure and the eight behind it were invisible. These two fixtures are the reason to believe the
// runner now reports the rest - one shows a later gate still ran, the other shows both are listed.
function runChain(chain) {
  const run = spawnSync(process.execPath, [path.join(root, 'scripts/check-chain.mjs'), '--chain', chain],
    { cwd: root, encoding: 'utf8' });
  return { status: run.status, out: `${run.stdout}${run.stderr}` };
}

test('a failing gate does not stop the gates behind it', () => {
  const { status, out } = runChain("node -e \"process.exit(1)\" && node -e \"console.log('after the failure')\"");
  assert.equal(status, 1);
  assert.match(out, /after the failure/, 'the gate after the failure must still run');
  assert.match(out, /chain: FAIL - 1 of 2 gate\(s\) failed/);
});

test('every failing gate is listed, not just the first', () => {
  const { status, out } = runChain("node -e \"process.exit(1)\" && node -e \"process.exit(2)\" && node -e \"process.exit(0)\"");
  assert.equal(status, 1);
  assert.match(out, /FAILED \(exit 1\)/);
  assert.match(out, /FAILED \(exit 2\)/);
  assert.match(out, /chain: FAIL - 2 of 3 gate\(s\) failed/);
});
