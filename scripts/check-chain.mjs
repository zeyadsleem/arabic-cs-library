#!/usr/bin/env node
// Run a package chain gate by gate, and report every failure instead of the first.
//
// The chain is one `&&` line, so the shell stops at the first gate that fails and the rest
// never run. That is why "the chain is red for eight findings" was ever true: the eight all
// came from one gate, and everything behind it was invisible. Adding a gate earlier in the
// line made the chain stricter and less informative at the same time.
//
// So this splits the chain on `&&`, runs each gate itself, keeps each one's output, and ends
// with a list of every gate that failed - not the first. It also names every gate that
// reported itself as not run, because a gate that could not run is not a gate that passed.
//
// Usage:
//   node scripts/check-chain.mjs --chain "npm run --silent content:blocking"
//   node scripts/check-chain.mjs --chain "npm run --silent check:library:blocking"
//   node scripts/check-chain.mjs --log /tmp/chain.log --status 1   # judge a captured run
//
// Exit code: 1 if any gate failed, 3 if every gate passed but one did not run, else 0.

import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
let chain = null;
let scriptName = null;
let logPath = null;
let slice = null;
let status = 0;
for (let i = 0; i < argv.length; i += 1) {
  if (argv[i] === '--chain') chain = argv[++i];
  else if (argv[i] === '--script') scriptName = argv[++i];
  else if (argv[i] === '--slice') slice = argv[++i];
  else if (argv[i] === '--log') logPath = path.resolve(argv[++i]);
  else if (argv[i] === '--status') status = Number(argv[++i]);
  else {
    console.error(`unknown option ${argv[i]}`);
    process.exit(2);
  }
}
if (Number.isNaN(status)) {
  console.error('--status needs a number');
  process.exit(2);
}

const notRun = [];
function scan(text) {
  for (const line of text.split('\n')) {
    const m = line.match(/^\s*([a-z0-9_.-]+):\s*(?:not run\b|NOT RUN\b)\s*[-:]?\s*(.*)$/i);
    if (m) notRun.push({ gate: m[1], why: (m[2] || '').trim() });
  }
}

if (logPath) {
  if (!fs.existsSync(logPath)) {
    console.log('chain: NO LOG - nothing was captured at ' + logPath + ', so this says nothing about the tree');
    process.exit(3);
  }
  const text = fs.readFileSync(logPath, 'utf8');
  process.stdout.write(text);
  scan(text);
  if (status !== 0) {
    console.log('\nchain: FAIL - the captured run exited ' + status + ', and this log does not say which gate did it');
    process.exit(status);
  }
} else {
  const scripts = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).scripts;
  // Expand `npm run --silent <name>` into that script's own gates, so a nested chain is
  // reported gate by gate rather than as one opaque line that fails once and hides the rest.
  function expand(text, depth = 0) {
    const parts = text.split(/\s+&&\s+/).map((g) => g.trim()).filter(Boolean);
    const out = [];
    for (const part of parts) {
      const m = part.match(/^npm run (?:--silent )?([\w:.-]+)$/);
      if (m && scripts[m[1]] && depth < 3) out.push(...expand(scripts[m[1]], depth + 1));
      else out.push(part);
    }
    return out;
  }
  const source = scriptName ? (scripts[scriptName] ?? '') : (chain ?? '');
  if (!source) {
    console.error(scriptName ? `no script ${scriptName} in package.json` : 'nothing to run: pass --script or --chain');
    process.exit(2);
  }
  let gates = expand(source);
  let sliceNote = '';
  if (slice) {
    const [a, b] = slice.split(':').map((n) => Number.parseInt(n, 10));
    const total = gates.length;
    gates = gates.slice(a, b);
    sliceNote = ` (slice ${a}:${b} of ${total} gates)`;
    if (!gates.length) {
      console.error(`slice ${slice} selects no gates out of ${total}`);
      process.exit(2);
    }
  }
  const failures = [];
  let ran = 0;
  for (const gate of gates) {
    const run = spawnSync(gate, { cwd: root, shell: true, encoding: 'utf8', maxBuffer: 512 * 1024 * 1024 });
    const out = `${run.stdout ?? ''}${run.stderr ?? ''}`;
    process.stdout.write(out);
    scan(out);
    ran += 1;
    if ((run.status ?? 1) !== 0) {
      failures.push({ gate, status: run.status ?? 1, tail: out.trimEnd().split('\n').slice(-6) });
    }
  }
  if (failures.length) {
    console.log('');
    console.log(`chain: FAIL - ${failures.length} of ${ran} gate(s) failed, and every one is listed here${sliceNote}`);
    for (const f of failures) {
      console.log(`  FAILED (exit ${f.status}): ${f.gate}`);
      for (const line of f.tail) console.log(`      ${line}`);
    }
  } else if (notRun.length) {
    console.log('');
    console.log(`chain: PASS EXCEPT ${notRun.length} gate(s) that did NOT RUN here - this is not a green tree:`);
    for (const { gate, why } of notRun) console.log(`  NOT RUN: ${gate}${why ? ' - ' + why : ''}`);
    console.log('  CI runs these. Treat a local pass as provisional until the run prints.');
  } else {
    console.log('');
    console.log(`chain: PASS - all ${ran} gate(s) ran and none reported itself as not run${sliceNote}`);
  }
  if (failures.length) process.exit(1);
  process.exit(notRun.length ? 3 : 0);
}

if (notRun.length) {
  console.log(`\nchain: PASS EXCEPT ${notRun.length} gate(s) that did NOT RUN here - this is not a green tree:`);
  for (const { gate, why } of notRun) console.log(`  NOT RUN: ${gate}${why ? ' - ' + why : ''}`);
  process.exit(3);
}
console.log('\nchain: PASS - the captured run exited 0 and no gate reported itself as not run');
process.exit(0);
