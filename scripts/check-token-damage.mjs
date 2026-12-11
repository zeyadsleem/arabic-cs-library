#!/usr/bin/env node
// Finds the token a rename broke.
//
// A term pass swaps one word for another across a course. When the swap runs
// inside a word, the result is not a word: replacing تابع inside التابعة gives
// الطريقةة, and every gate the library had passed it, because a gloss checker
// reads pairs and a heading checker reads headings, and neither reads a token.
//
// The corpus is the test. A token that appears once in the whole course and is
// one letter away from a word the course uses many times is a broken swap or a
// typo. That is the only cheap signal there is, so it is the one used here.
//
//   node scripts/check-token-damage.mjs kinney            # whole course
//   node scripts/check-token-damage.mjs kinney --changed   # only git-changed files
//   node scripts/check-token-damage.mjs kinney --json
//
// It reports. It exits 1 when it finds something, so a pass cannot call itself
// finished with a broken word in it.

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { AR_TOKEN_SOURCE, countArabicTokens, suspectTokens } from './lib/gloss-shapes.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function usage(message) {
  if (message) console.error(`\n${message}`);
  console.error('\nusage: node scripts/check-token-damage.mjs <course> [--changed] [--limit N] [--json]');
  process.exit(2);
}

const argv = process.argv.slice(2);
const flags = { changed: false, json: false, limit: 40, baseline: true, all: false };
const positional = [];
for (let i = 0; i < argv.length; i += 1) {
  const arg = argv[i];
  if (arg === '--changed') flags.changed = true;
  else if (arg === '--json') flags.json = true;
  else if (arg === '--limit') flags.limit = Number(argv[++i]);
  else if (arg.startsWith('-')) usage(`unknown flag ${arg}`);
  else positional.push(arg);
}
if (positional.length !== 1) usage('Give one course name.');

const course = positional[0];

function markdown(dir) {
  const out = [];
  const walk = (current) => {
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith('.md')) out.push(full);
    }
  };
  if (fs.existsSync(dir)) walk(dir);
  return out.sort();
}

// The corpus is every page of the course: the token counts have to come from the
// whole book, because "appears once" is the signal.
const pageDirs = [path.join(root, 'content', course), path.join(root, 'content-src', `${course}-translations`)];
const corpusFiles = pageDirs.flatMap((dir) => markdown(dir));
if (!corpusFiles.length) usage(`no pages for ${course} under content/${course}/ or content-src/${course}-translations/`);

const counts = countArabicTokens(corpusFiles.map((file) => fs.readFileSync(file, 'utf8')));

let targets = corpusFiles;
if (flags.changed) {
  const changed = execFileSync('git', ['diff', '--name-only', 'HEAD'], { cwd: root, encoding: 'utf8' })
    .split('\n').map((line) => line.trim()).filter(Boolean)
    .map((line) => path.resolve(root, line));
  const wanted = new Set(changed);
  targets = corpusFiles.filter((file) => wanted.has(file));
  if (!targets.length) {
    console.log(`${course}: no changed pages to check (git diff --name-only HEAD matched nothing in the course)`);
    process.exit(0);
  }
}

// Baseline mode, the shape the collision gate uses. The course's existing damage
// is a backlog, not this branch's problem: a course halfway through a pass should
// not be blocked by its own older typos. What fails is a token the branch
// introduces, measured against the merge base, so a rename cannot ship a broken
// word. One git grep reads the base corpus, so this stays cheap.
function baseCounts() {
  let base = null;
  try {
    base = execFileSync('git', ['merge-base', 'HEAD', 'origin/main'], { cwd: root, encoding: 'utf8' }).trim();
  } catch {
    try {
      base = execFileSync('git', ['rev-parse', 'main'], { cwd: root, encoding: 'utf8' }).trim();
    } catch {
      return null;
    }
  }
  const dirs = pageDirs.filter((dir) => fs.existsSync(dir)).map((dir) => path.relative(root, dir));
  if (!dirs.length) return null;
  try {
    const tokens = execFileSync('git', ['grep', '-h', '-o', '-E', AR_TOKEN_SOURCE, base, '--', ...dirs],
      { cwd: root, encoding: 'utf8', maxBuffer: 512 * 1024 * 1024 });
    return countArabicTokens([tokens]);
  } catch {
    return new Map();
  }
}

const findings = [];
for (const file of targets) {
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  lines.forEach((line, index) => {
    for (const suspect of suspectTokens(line, counts)) {
      findings.push({ file: path.relative(root, file), line: index + 1, ...suspect });
    }
  });
}

let introduced = findings;
let backlog = 0;
let base = null;
if (flags.baseline) {
  base = baseCounts();
  if (base) {
    introduced = findings.filter((finding) => !base.has(finding.token));
    backlog = findings.length - introduced.length;
  }
}

if (flags.json) {
  console.log(JSON.stringify({
    course, checked: targets.length, corpus: corpusFiles.length,
    baseline: Boolean(base), introduced, backlog,
  }, null, 2));
} else if (!findings.length) {
  console.log(`${course}: ${targets.length} page(s) checked against ${corpusFiles.length}, no damaged token found`);
} else {
  if (base) {
    console.log(`${course}: ${introduced.length} damaged token(s) this branch introduces, ${backlog} already on the merge base (backlog)`);
  } else {
    console.log(`${course}: ${findings.length} damaged token(s) in ${targets.length} page(s) checked against ${corpusFiles.length}`);
  }
  for (const finding of introduced.slice(0, flags.limit)) {
    console.log(`   ${finding.file}:${finding.line}  ${finding.token} -> ${finding.repair} (${finding.repairCount} uses)`);
  }
  if (introduced.length > flags.limit) console.log(`   … ${introduced.length - flags.limit} more (--limit)`);
}
process.exit(introduced.length ? 1 : 0);
