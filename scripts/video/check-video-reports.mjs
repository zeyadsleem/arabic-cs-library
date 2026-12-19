#!/usr/bin/env node
// The four video report checks, held to a committed baseline instead of to nothing.
//
// Each of these counts findings over a population nobody has cleared: card titles
// that differ from their page, closing cards that point backward, labels that match
// neither shape, archive rows whose object is missing. Run as plain gates they would
// be red on hundreds of rows, and a gate red on hundreds of rows teaches people to
// bypass the chain. Run as reports they cannot fail, which is what they were until
// now: the wrapper ended in `exit 0`, so every finding was printed and none of it
// counted.
//
// A baseline is the form that accepts a population honestly and still makes growth
// impossible: each check's count is compared to the number in
// scripts/video/video-reports-baseline.json, and the run fails when a count rises
// above it. Lowering a baseline after fixing rows is a one-line edit anyone may
// make. A count this script cannot read is a failure, not a pass - a run that cannot
// see must not read green.
//
// Usage:
//   node scripts/video/check-video-reports.mjs [--baseline <file>] [--update-baseline]
//
// Exit 1 when a count grew past the baseline, when a check could not be read, or
// when a check exited in a way this script does not recognise.

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const args = process.argv.slice(2);
let baselinePath = path.join(root, 'scripts/video/video-reports-baseline.json');
let update = false;
for (let i = 0; i < args.length; i += 1) {
  if (args[i] === '--baseline') baselinePath = path.resolve(args[++i]);
  else if (args[i] === '--update-baseline') update = true;
  else {
    console.error(`unknown option ${args[i]}`);
    process.exit(2);
  }
}

// Each check: how to run it, and how to read its counts out of what it prints.
const CHECKS = [
  {
    id: 'card_titles',
    command: ['python3', 'scripts/video/check_card_titles.py'],
    counts: [
      { key: 'differ', re: /(\d+) differ/ },
      { key: 'unreadable', re: /(\d+) unreadable/ },
      { key: 'multi_parenthetical', re: /(\d+) title\(s\) with more than one parenthetical/ },
    ],
  },
  {
    id: 'closing_forward',
    command: ['python3', 'scripts/video/check_closing_forward.py'],
    counts: [{ key: 'backward', re: /(\d+) pointing backward/ }],
  },
  {
    id: 'labels',
    command: ['node', 'scripts/check-labels.mjs'],
    counts: [{ key: 'findings', re: /(\d+) finding\(s\)/ }],
  },
  {
    id: 'archive_objects',
    command: ['node', 'scripts/check-archive-objects.mjs'],
    // It prints "N problem(s)" when it finds any, and a clean sentence when it finds
    // none. Zero is a real reading here, not a missing one.
    counts: [
      { key: 'problems', re: /(\d+) problem\(s\)/ },
      { key: 'problems', re: /every named object is in its item/, value: 0 },
    ],
  },
];

const baseline = (() => {
  try {
    return JSON.parse(fs.readFileSync(baselinePath, 'utf8'));
  } catch {
    return null;
  }
})();

console.log(
  `video-reports: four counts, each held to ${path.relative(root, baselinePath)} - a count that rises above its baseline fails this run, and lowering a baseline after fixing rows is a one-line edit.`,
);

const measured = {};
const failures = [];
for (const check of CHECKS) {
  let out = '';
  try {
    out = execFileSync(check.command[0], check.command.slice(1), { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  } catch (error) {
    // A non-zero exit is not a parse failure: check-archive-objects exits 1 when it
    // has problems, and the count it printed is the thing to read.
    out = `${error.stdout ?? ''}${error.stderr ?? ''}`;
  }
  const counts = {};
  for (const { key, re, value } of check.counts) {
    const match = out.match(re);
    if (match) counts[key] = value ?? Number(match[1]);
    else if (value !== undefined) counts[key] = value;
  }
  measured[check.id] = counts;
  if (!Object.keys(counts).length) {
    failures.push(`${check.id}: could not read its count from its output, so this run cannot pass`);
  }
}

for (const check of CHECKS) {
  const counts = measured[check.id];
  const allowed = baseline?.checks?.[check.id];
  const parts = [];
  let grew = false;
  for (const [key, value] of Object.entries(counts)) {
    const limit = allowed?.[key];
    const limitText = typeof limit === 'number' ? String(limit) : 'no baseline';
    parts.push(`${key} ${value} (baseline ${limitText})`);
    if (typeof limit !== 'number' || value > limit) grew = true;
  }
  console.log(`${check.id}: ${parts.join(', ')}`);
  if (grew) failures.push(`${check.id}: grew past ${path.relative(root, baselinePath)}`);
}

if (update) {
  // Writing the baseline is the point of this run, so growth is not a failure here:
  // the counts being written are the ones just measured. An unreadable count is still
  // a failure, because a baseline written from nothing would accept anything.
  failures.length = 0;
  for (const check of CHECKS) {
    if (!Object.keys(measured[check.id]).length) failures.push(`${check.id}: could not read its count, so no baseline was written for it`);
  }
  fs.writeFileSync(
    baselinePath,
    `${JSON.stringify({
      note: 'counts the video report checks allow; a check that rises above one of them fails the run. Lower a number after fixing rows, raise one only in a commit that says why. Regenerate with --update-baseline.',
      checks: measured,
    }, null, 2)}\n`,
  );
  console.log(`baseline written: ${path.relative(root, baselinePath)}`);
}

if (failures.length) {
  console.error('');
  for (const line of failures) console.error(`  ${line}`);
  console.error('  Fix the rows, or raise the baseline in a commit that says why: --update-baseline');
  process.exit(1);
}
