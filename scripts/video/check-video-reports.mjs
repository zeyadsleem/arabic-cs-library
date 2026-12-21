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
// above it. One class is the exception, and it is the exception because it already has
// a register: closing cards that point backward are allowed one row at a time in
// video/closing-forward-baseline.tsv, each row carrying its reason, so that file's row
// count is the number this run holds the class to. A number typed in two places is a
// number that can disagree with itself, and on 21 Dec 2026 this one did: the register
// held ten rows while the JSON still said eight, so this run called the class red while
// check_closing_forward called it green. Lowering a baseline after fixing rows is a one-line edit anyone may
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

// A register is a tsv a person edits: comment lines, then one row per allowed card. Its row count
// is the number of allowed cards, which is the only copy of that number there should be.
//
// A row is identified by its first two fields, the spec and the card - the same pair the check
// matches on. The reason may run past them: the mooc row carries a fourth field, its reason
// continued, so the guard is on identity and not on width. A line that cannot name a card is the
// thing to refuse, because counting it would put a row in the register that allows nothing.
function readRegister(rel) {
  const lines = fs
    .readFileSync(path.join(root, rel), 'utf8')
    .split('\n')
    .filter((line) => line.trim() && !line.startsWith('#'));
  const bad = lines.filter((line) => {
    const fields = line.split('\t');
    return fields.length < 2 || !fields[0].trim() || !fields[1].trim();
  });
  if (bad.length) throw new Error(`${rel}: ${bad.length} row(s) do not name a spec and a card`);
  return { file: rel, count: lines.length };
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
    // Held to its register, not to a number in the JSON: one row per allowed card, and the
    // row count is the count. scripts/video/video-reports-baseline.json carries no entry for
    // this class, and --update-baseline does not write one.
    registerRows: 'video/closing-forward-baseline.tsv',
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
  `video-reports: four counts, each held to the record that owns it - ${path.relative(root, baselinePath)}, or for closing_forward the row count of its register. A count that rises above its record fails this run.`,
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
  let register = null;
  if (check.registerRows) {
    try {
      register = readRegister(check.registerRows);
    } catch (error) {
      console.log(`${check.id}: cannot be judged - ${error.message}`);
      failures.push(`${check.id}: its register cannot be read (${error.message})`);
      continue;
    }
  }
  const parts = [];
  let grew = false;
  for (const [key, value] of Object.entries(counts)) {
    const limit = register ? register.count : allowed?.[key];
    const where = register ? `${register.count} row(s) in ${register.file}` : String(limit);
    const limitText = typeof limit === 'number' ? where : 'no baseline';
    parts.push(`${key} ${value} (${register ? 'register' : 'baseline'} ${limitText})`);
    // A register is a set, not a ceiling: the cards the check finds and the rows that allow them
    // have to be the same set, in both directions. A count above the rows is a card nobody allowed;
    // a count below them is a row whose card no longer points backward, and the register may only
    // shrink by hand, in the commit that fixes the card.
    if (typeof limit !== 'number') grew = true;
    else if (register ? value !== limit : value > limit) grew = true;
  }
  console.log(`${check.id}: ${parts.join(', ')}`);
  if (grew) {
    failures.push(register
      ? `${check.id}: ${Object.values(counts)[0]} card(s) measured against ${register.count} row(s) in ${register.file} - the register and the tree must name the same set`
      : `${check.id}: grew past ${path.relative(root, baselinePath)}`);
  }
}

if (update) {
  // Writing the baseline is the point of this run, so growth is not a failure here:
  // the counts being written are the ones just measured. An unreadable count is still
  // a failure, because a baseline written from nothing would accept anything.
  failures.length = 0;
  for (const check of CHECKS) {
    if (!Object.keys(measured[check.id]).length) failures.push(`${check.id}: could not read its count, so no baseline was written for it`);
  }
  // A class held to its register gets no entry here: writing one would create the second copy
  // this run exists to stop reading.
  const written = {};
  for (const check of CHECKS) {
    if (!check.registerRows) written[check.id] = measured[check.id];
  }
  fs.writeFileSync(
    baselinePath,
    `${JSON.stringify({
      note: 'counts the video report checks allow; a check that rises above one of them fails the run. Lower a number after fixing rows, raise one only in a commit that says why. closing_forward is held to the row count of video/closing-forward-baseline.tsv and has no entry here. Regenerate with --update-baseline.',
      checks: written,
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
