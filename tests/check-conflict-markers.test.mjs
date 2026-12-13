import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const script = path.join('scripts', 'check-conflict-markers.mjs');

function run(target) {
  try {
    const out = execFileSync(process.execPath, [script, target], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    return { code: 0, out };
  } catch (error) {
    return { code: error.status ?? 1, out: `${error.stdout ?? ''}${error.stderr ?? ''}` };
  }
}

test('a committed conflict marker block fails the check', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'markers-'));
  try {
    const page = path.join(dir, 'page.md');
    fs.writeFileSync(page, ['# A page', '', '<<<<<<< HEAD', 'one side', '=======', 'the other side', '>>>>>>> branch', ''].join('\n'));
    const result = run(page);
    assert.equal(result.code, 1, 'the checker must exit non-zero on a marker block');
    assert.match(result.out, /opener/);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('a clean page passes the check', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'markers-'));
  try {
    const page = path.join(dir, 'page.md');
    fs.writeFileSync(page, ['# A page', '', 'Prose with no markers.', ''].join('\n'));
    assert.equal(run(page).code, 0);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
