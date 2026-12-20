#!/usr/bin/env node
// Run the package chain and say plainly whether every gate actually ran.
//
// On 19 Dec the local chain read green and CI read red on the same tree, because
// one gate prints "not run" where its dependency is missing - check_poster_follows_spec
// needs ffmpeg, and a box without it prints "poster-from-film: not run" and passes.
// A gate that could not run is not a gate that passed, and a summary that cannot
// tell the two apart is worse than no summary.
//
// So this runs the chain, keeps its output, and ends with one line that names every
// gate that reported itself as not run. A local green is provisional until CI prints;
// this makes the provisional part visible instead of implied.
//
// Usage:
//   node scripts/check-chain.mjs                     # run `npm run --silent content`
//   node scripts/check-chain.mjs --chain "npm run --silent check:library"
//   node scripts/check-chain.mjs --log /tmp/chain.log  # judge an existing log only
//
// Exit code is the chain's own; the summary line never turns a failure into a pass.

import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const args = process.argv.slice(2);
let chain = 'npm run --silent content';
let logPath = null;
let status = 0;
for (let i = 0; i < args.length; i += 1) {
  if (args[i] === '--chain') chain = args[++i];
  else if (args[i] === '--log') logPath = path.resolve(args[++i]);
  // The exit code of the chain that wrote the log. A log carries the text of a run, not
  // its verdict, so a captured log has to be told the status it belongs to - otherwise
  // this summary would read a failed chain as a pass and say so with confidence.
  else if (args[i] === '--status') status = Number(args[++i]);
  else {
    console.error(`unknown option ${args[i]}`);
    process.exit(2);
  }
}
if (Number.isNaN(status)) {
  console.error('--status needs a number');
  process.exit(2);
}

let out = '';
if (logPath) {
  if (!fs.existsSync(logPath)) {
    // No log is not a green chain: the chain never ran, so nothing here is judged.
    console.log('');
    console.log('chain: NO LOG - nothing was captured at ' + logPath + ', so this says nothing about the tree');
    process.exit(3);
  }
  out = fs.readFileSync(logPath, 'utf8');
} else {
  const run = spawnSync(chain, { cwd: root, shell: true, encoding: 'utf8', maxBuffer: 512 * 1024 * 1024 });
  out = `${run.stdout ?? ''}${run.stderr ?? ''}`;
  process.stdout.write(out);
  status = run.status ?? 1;
}

// A gate says it did not run in its own words. Both shapes seen in this tree:
// "poster-from-film: not run - ffmpeg is not installed here, and this gate decodes ..."
// and any line of the form "<gate>: NOT RUN".
const notRun = [];
for (const line of out.split('\n')) {
  const m = line.match(/^\s*([a-z0-9_.-]+):\s*(?:not run\b|NOT RUN\b)\s*[-:]?\s*(.*)$/i);
  if (m) notRun.push({ gate: m[1], why: (m[2] || '').trim() });
}

// A log passed in with --log carries the exit of each command as "exit=N" lines;
// read them so a failing gate in a captured log is a failure here too, rather than
// a pass this script never judged.
const logFailures = [];
if (logPath) {
  let current = null;
  for (const line of out.split('\n')) {
    const head = line.match(/^### (.+)$/);
    if (head) current = head[1];
    const exit = line.match(/^exit=(\d+)$/);
    if (exit && Number(exit[1]) !== 0 && current) logFailures.push(current);
  }
}

const failed = status !== 0 || logFailures.length > 0;
if (failed) {
  console.log('');
  if (logFailures.length) {
    console.log('chain: FAIL - ' + logFailures.length + ' gate(s) exited non-zero in this log:');
    for (const cmd of logFailures) console.log('  FAILED: ' + cmd);
  } else {
    console.log('chain: FAIL - the chain exited ' + status + ', so nothing here is green');
  }
} else if (notRun.length) {
  console.log('');
  console.log('chain: PASS EXCEPT ' + notRun.length + ' gate(s) that did NOT RUN here - this is not a green tree:');
  for (const { gate, why } of notRun) console.log(`  NOT RUN: ${gate}${why ? ' - ' + why : ''}`);
  console.log('  CI runs these. Treat a local pass as provisional until the run prints.');
} else {
  console.log('');
  console.log('chain: PASS - every gate ran and none reported itself as not run');
}
// A gate that did not run is not a gate that passed. This used to exit 0 with
// "PASS EXCEPT ..." on screen, which is the same lie in a different word: the caller reads
// the exit code, and the caller was reading green.
process.exit(failed ? status : (notRun.length ? 3 : 0));
