#!/usr/bin/env node
/** One command that runs the whole verification suite in the order that fails
 * fastest, and prints a single summary that never lets an unverified class read
 * as a pass.
 *
 *   pnpm verify                     the suite; UNCHECKED is reported, not fatal
 *   pnpm verify --strict-unchecked  UNCHECKED is fatal too (exit 2)
 *   pnpm verify --no-build          skip the content build, for a quick re-run
 *   pnpm verify --only glosses,quiz run named steps only
 *
 * Order matters. The content build comes first because every later step reads
 * what it writes; the diff guard comes next because a build that leaves the tree
 * dirty fails CI on its own; the content tests follow because they are fast and
 * catch structural damage before the per-course scanners run.
 *
 * Exit codes: 0 all passed (UNCHECKED reported, not fatal), 1 something FAILED,
 * 2 nothing failed but something was UNCHECKED under --strict-unchecked.
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const flag = (name) => argv.includes(name);
const option = (name, fallback) => {
  const index = argv.indexOf(name);
  return index >= 0 && argv[index + 1] ? argv[index + 1] : fallback;
};

const strictUnchecked = flag('--strict-unchecked');
const skipBuild = flag('--no-build');
const only = option('--only', '')
  .split(',')
  .map((item) => item.trim())
  .filter(Boolean);

// The generated trees CI compares after a rebuild. A build that changes them and
// does not commit the change is a red build, so this is checked before anything
// reads them.
const GUARDED = [
  'content/frontend-architecture',
  'content/frontend-architecture-structure.json',
  'content/kinney',
  'content/kinney-structure.json',
  'content/tanstack-router',
  'content/tanstack-router-structure.json',
  'content/tanstack-form',
  'content/tanstack-form-structure.json',
  'src/lib/generated',
  'src/lib/tour',
];

// A source that only exists after someone runs a gitignored import. Its glosses
// can be counted locally, but the count does not reproduce on a clean clone, so
// the suite withholds it and says so instead of printing a number nobody else
// can get.
const LOCAL_ONLY_SOURCES = [{ dir: 'content-src/mit-6100l/extracted', course: 'mit-6100l' }];

const STEPS = [
  {
    name: 'content build',
    build: true,
    command: ['pnpm', ['content']],
    timeout: 15 * 60_000,
  },
  {
    name: 'diff guard',
    command: ['git', ['diff', '--exit-code', '--', ...GUARDED]],
  },
  {
    name: 'content tests',
    command: ['pnpm', ['test:content']],
    timeout: 10 * 60_000,
  },
  {
    name: 'headings',
    command: ['node', ['scripts/check-headings.mjs', '--all']],
    unchecked: [/unaudited \(/],
  },
  {
    name: 'quiz',
    command: ['node', ['scripts/check-quiz.mjs']],
  },
  {
    name: 'spans',
    command: ['node', ['scripts/check-spans.mjs', '--all', '--gate']],
  },
  {
    name: 'glosses',
    // Sources that only exist after a local, gitignored import are skipped, so
    // the numbers this prints are the numbers a clean clone gets. What was
    // withheld is named in the UNCHECKED section rather than counted.
    command: ['node', ['scripts/check-glosses.mjs', '--all', ...LOCAL_ONLY_SOURCES.flatMap((source) => ['--skip-source', source.dir])]],
    unchecked: [/courses were not checked/i, /NOT CHECKED:/, /pages with no source file/],
  },
  {
    name: 'anchors',
    script: 'scripts/check-anchors.mjs',
    // Needs the content build, which is why it runs here and not earlier. The
    // plain exit code is the gate: 1 means some course has a dead in-page anchor.
    command: ['node', ['scripts/check-anchors.mjs', '--summary']],
    unchecked: [/NOT CHECKED:/, /no source/i],
  },
  {
    name: 'joins',
    script: 'scripts/check-joins.mjs',
    command: ['node', ['scripts/check-joins.mjs', '--all']],
    unchecked: [/NOT CHECKED:/, /no source/i],
  },
  {
    name: 'routes',
    script: 'scripts/check-routes.mjs',
    // Reads the built manifest and the section files, so it costs about two
    // seconds over every route in the library.
    command: ['node', ['scripts/check-routes.mjs', '--summary']],
    unchecked: [/NOT CHECKED:/, /no manifest/],
  },
  {
    name: 'foreign tokens',
    // A gate against a checked-in baseline. Every Latin token the library
    // already carries is listed in scripts/foreign-token-baseline.json with the
    // reason it is allowed, and anything else fails: a leaked English word in an
    // Arabic sentence is repaired, and only a legitimate name, unit or code
    // identifier is added to the baseline.
    command: ['node', ['scripts/check-foreign-tokens.mjs', '--all', '--summary', '--gate']],
    report: [/Latin words in Arabic prose/],
  },
];

const selected = STEPS.filter((step) => !only.length || only.includes(step.name) || only.includes(step.name.split(' ')[0]));
if (!selected.length) {
  console.error(`verify: --only ${only.join(',')} matched no step. Steps: ${STEPS.map((step) => step.name).join(', ')}`);
  process.exit(2);
}

const results = [];
const started = Date.now();

for (const step of selected) {
  if (step.build && skipBuild) {
    results.push({ name: step.name, status: 'SKIP', ms: 0, detail: '--no-build' });
    continue;
  }
  // A step whose script is not in the tree is not a pass: it is a class of
  // verification nobody is running, and it says so.
  if (step.script && !fs.existsSync(path.join(root, step.script))) {
    results.push({ name: step.name, status: 'UNCHECKED', ms: 0, detail: `${step.script} is not in this tree` });
    continue;
  }
  const [command, args] = step.command;
  const at = Date.now();
  const run = spawnSync(command, args, {
    cwd: root,
    encoding: 'utf8',
    maxBuffer: 128 * 1024 * 1024,
    timeout: step.timeout ?? 5 * 60_000,
    env: { ...process.env, CI: process.env.CI ?? '1' },
  });
  const ms = Date.now() - at;
  const output = `${run.stdout ?? ''}${run.stderr ?? ''}`;
  const failed = run.status !== 0;
  const unchecked = (step.unchecked ?? [])
    .flatMap((pattern) => output.split('\n').filter((line) => pattern.test(line)))
    .map((line) => line.trim())
    .filter(Boolean);
  const report = (step.report ?? [])
    .flatMap((pattern) => output.split('\n').filter((line) => pattern.test(line)))
    .map((line) => line.trim());
  const tail = output
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .filter((line) => !/^# (tests|suites|pass|fail|cancelled|skipped|todo|duration_ms)/.test(line))
    .slice(-3);

  results.push({
    name: step.name,
    status: failed ? 'FAIL' : unchecked.length ? 'PASS*' : 'PASS',
    ms,
    detail: failed ? tail.join(' | ').slice(0, 240) : '',
    unchecked,
    report,
  });

  // Nothing after a broken build can be trusted, so stop there.
  if (failed && step.build) break;
}

const seconds = (ms) => (ms >= 1000 ? `${(ms / 1000).toFixed(1)}s` : `${ms}ms`);
for (const source of LOCAL_ONLY_SOURCES) {
  if (!fs.existsSync(path.join(root, source.dir))) continue;
  results.push({
    name: `${source.course} glosses`,
    status: 'UNCHECKED',
    ms: 0,
    detail: `sources are a local import (${source.dir}); a clean clone has none, so this count is withheld`,
  });
}

const failures = results.filter((item) => item.status === 'FAIL');
const uncheckedResults = results.filter((item) => item.status === 'UNCHECKED' || item.unchecked?.length);
const reports = results.filter((item) => item.report?.length);
const total = Date.now() - started;

console.log('');
console.log(`verify: ${results.length} step(s) in ${seconds(total)}`);
console.log('');
for (const item of results) {
  const label = item.name.padEnd(16);
  const note = item.status === 'FAIL' ? item.detail : item.status === 'SKIP' ? item.detail : '';
  console.log(`  ${item.status.padEnd(9)} ${label} ${seconds(item.ms).padStart(7)}  ${note}`.trimEnd());
}

if (failures.length) {
  console.log('');
  console.log(`FAIL (${failures.length}):`);
  for (const item of failures) console.log(`  ${item.name}: ${item.detail || 'exited non-zero'}`);
}

if (uncheckedResults.length) {
  console.log('');
  console.log(
    `UNCHECKED (${uncheckedResults.length}) - nothing was verified by these; this is not a pass` +
      (strictUnchecked ? ', and --strict-unchecked makes it fatal' : ', and it is not fatal unless you pass --strict-unchecked'),
  );
  for (const item of uncheckedResults) {
    if (item.status === 'UNCHECKED') {
      console.log(`  ${item.name}: ${item.detail}`);
      continue;
    }
    for (const line of item.unchecked.slice(0, 6)) console.log(`  ${item.name}: ${line.slice(0, 220)}`);
    if (item.unchecked.length > 6) console.log(`  ${item.name}: ... ${item.unchecked.length - 6} more`);
  }
}

if (reports.length) {
  console.log('');
  console.log('REPORT (counts a step prints for context; its exit code is the verdict):');
  for (const item of reports) for (const line of item.report) console.log(`  ${item.name}: ${line.slice(0, 240)}`);
}

console.log('');
if (failures.length) {
  console.log(`verify: FAIL (${failures.length} step(s)), ${uncheckedResults.length} class(es) unchecked`);
  process.exit(1);
}
if (uncheckedResults.length && strictUnchecked) {
  console.log(`verify: no failures, ${uncheckedResults.length} class(es) unchecked, --strict-unchecked turns that into exit 2`);
  process.exit(2);
}
console.log(`verify: ok${uncheckedResults.length ? `, ${uncheckedResults.length} class(es) unchecked` : ''}`);
