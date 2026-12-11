#!/usr/bin/env node
// Conflict markers that were committed instead of resolved.
//
// A merge conflict left in a file and committed is invisible to every other
// gate: the three marker lines are valid text, the markdown still parses, and
// the page ships with git's own output inside it. That is how
// content/mit-6100l/defects.md reached main with <<<<<<< HEAD, ======= and
// >>>>>>> in it while the heading, quiz, span and gloss checks all read clean.
//
// Two shapes are reported and one is not:
//
//   opener  a line starting with seven < and a space, outside a fenced code block.
//   closer  a line starting with seven > and a space, outside a fenced code block.
//   divider a line of seven = or more, but only when it sits between an opener
//           and a closer in the same file. Alone it is an RST or setext heading
//           underline, which content-src holds plenty of, and flagging those
//           would make the check useless.
//
// A fenced code block is skipped, so a page that legitimately shows a conflict
// in a code sample is not a hit.
//
// Usage: node scripts/check-conflict-markers.mjs [--all | <path> ...] [--self-test] [--json]
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DEFAULTS = ['content', 'content-src', 'static'];
const TEXT = /\.(md|mdx|markdown|json|jsonl|txt|rst|csv|tsv|ya?ml|toml|html?|js|mjs|cjs|ts|tsx|jsx|svelte|css|scss|py|go|sh|xml|svg)$/i;

const OPENER = /^<{7}(?: |$)/;
const CLOSER = /^>{7}(?: |$)/;
const DIVIDER = /^={7,}$/;

function walk(target, out) {
  if (!fs.existsSync(target)) return;
  const stat = fs.statSync(target);
  if (stat.isDirectory()) {
    for (const entry of fs.readdirSync(target).sort()) {
      if (entry === 'node_modules' || entry === '.git') continue;
      walk(path.join(target, entry), out);
    }
    return;
  }
  if (stat.isFile() && TEXT.test(target)) out.push(target);
}

/** @returns {{line:number, kind:string, text:string}[]} */
export function markersIn(text) {
  const hits = [];
  const lines = text.split('\n');
  let fence = null;
  let open = null;
  let pendingDivider = null;
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    const fenceMatch = /^\s*(```+|~~~+)/.exec(line);
    if (fenceMatch) {
      if (!fence) fence = fenceMatch[1][0];
      else if (fence === fenceMatch[1][0]) fence = null;
      continue;
    }
    if (fence) continue;
    if (OPENER.test(line)) {
      hits.push({ line: i + 1, kind: 'opener', text: line.trim() });
      open = i + 1;
      pendingDivider = null;
      continue;
    }
    if (DIVIDER.test(line)) {
      pendingDivider = i + 1;
      continue;
    }
    if (CLOSER.test(line)) {
      hits.push({ line: i + 1, kind: 'closer', text: line.trim() });
      if (open && pendingDivider) hits.push({ line: pendingDivider, kind: 'divider', text: '=======' });
      open = null;
      pendingDivider = null;
      continue;
    }
  }
  return hits.sort((a, b) => a.line - b.line);
}

function scan(targets) {
  const files = [];
  for (const target of targets) walk(path.resolve(root, target), files);
  const findings = [];
  for (const file of files) {
    const hits = markersIn(fs.readFileSync(file, 'utf8'));
    if (hits.length) findings.push({ file: path.relative(root, file), hits });
  }
  return { files: files.length, findings };
}

function selfTest() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'markers-'));
  const planted = path.join(dir, 'planted.md');
  const sample = path.join(dir, 'code-sample.md');
  const underline = path.join(dir, 'preface.rst');
  fs.writeFileSync(planted, ['# A page', '', '<<<<<<< HEAD', 'kept by one side', '=======', 'kept by the other', '>>>>>>> other-branch', ''].join('\n'));
  fs.writeFileSync(sample, ['# A page that shows a conflict', '', '```text', '<<<<<<< HEAD', 'ours', '=======', 'theirs', '>>>>>>> other-branch', '```', ''].join('\n'));
  fs.writeFileSync(underline, ['Preface', '=======', '', 'A heading underline is not a conflict.', ''].join('\n'));
  const caught = markersIn(fs.readFileSync(planted, 'utf8')).length;
  const sampleHits = markersIn(fs.readFileSync(sample, 'utf8')).length;
  const underlineHits = markersIn(fs.readFileSync(underline, 'utf8')).length;
  const failures = [];
  if (caught !== 3) failures.push(`a planted conflict should be 3 hits, got ${caught}`);
  if (sampleHits !== 0) failures.push(`a conflict inside a fenced code block should be ignored, got ${sampleHits}`);
  if (underlineHits !== 0) failures.push(`a setext underline should be ignored, got ${underlineHits}`);
  fs.rmSync(dir, { recursive: true, force: true });
  for (const failure of failures) console.error(`  FAIL ${failure}`);
  console.log(failures.length ? 'self-test: failed' : 'self-test: ok (catches a planted marker, ignores a code sample and a setext underline)');
  return failures.length === 0;
}

const args = process.argv.slice(2);
const selfTestOnly = args.includes('--self-test');
const json = args.includes('--json');
const explicit = args.filter((a) => !a.startsWith('--') && a !== '--all');

if (selfTestOnly && !explicit.length) {
  process.exit(selfTest() ? 0 : 1);
}

if (selfTestOnly && !selfTest()) process.exit(1);

const targets = explicit.length ? explicit : DEFAULTS;
const { files, findings } = scan(targets);

if (json) {
  console.log(JSON.stringify({ files, findings }, null, 2));
} else {
  for (const { file, hits } of findings) {
    for (const hit of hits) console.log(`  ${hit.kind} ${file}:${hit.line}  ${hit.text}`);
  }
  console.log(`${findings.length} file(s) with conflict markers, ${findings.reduce((n, f) => n + f.hits.length, 0)} marker line(s), ${files} file(s) scanned`);
}

process.exit(findings.length ? 1 : 0);
