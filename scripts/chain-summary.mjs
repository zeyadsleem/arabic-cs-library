#!/usr/bin/env node
/**
 * Run a chain and say, at the end, which of its gates did not run.
 *
 * A gate that cannot run must not read as a pass. poster-from-film needs ffmpeg,
 * and on a box without it the gate printed a line and exited 0 - honest in the
 * log, invisible in the summary, so a deploy box reported a green chain while a
 * gate had judged nothing. This wrapper runs the same steps and prints the list
 * of gates that said they did not run, so the last line of the chain says what
 * was and was not judged.
 *
 * Usage:
 *   node scripts/chain-summary.mjs check:library:steps
 *   node scripts/chain-summary.mjs check:specs
 *
 * Exit code is the chain's own: a failing gate still fails the wrapper.
 */
import { spawn } from 'node:child_process';

const step = process.argv[2] || 'check:library:steps';
const NOT_RUN = /\bnot run\b|\bNOT RUN\b/i;

const child = spawn('npm', ['run', '--silent', step], { stdio: ['ignore', 'pipe', 'pipe'] });
const notRun = [];
let tail = '';

function scan(chunk, out) {
  out.write(chunk);
  tail += chunk.toString();
  const lines = tail.split('\n');
  tail = lines.pop() ?? '';
  for (const line of lines) {
    if (NOT_RUN.test(line)) notRun.push(line.trim());
  }
}

child.stdout.on('data', (c) => scan(c, process.stdout));
child.stderr.on('data', (c) => scan(c, process.stderr));

child.on('close', (code) => {
  if (tail.trim() && NOT_RUN.test(tail)) notRun.push(tail.trim());
  const unique = [...new Set(notRun)];
  console.log('');
  console.log(code === 0
    ? `chain summary: ${step} passed`
    : `chain summary: ${step} FAILED (exit ${code})`);
  if (unique.length) {
    console.log(`chain summary: ${unique.length} gate(s) did not run - nothing was judged by them:`);
    for (const line of unique) console.log(`  NOT RUN  ${line}`);
  } else {
    console.log('chain summary: every gate ran');
  }
  process.exit(code === null ? 1 : code);
});
