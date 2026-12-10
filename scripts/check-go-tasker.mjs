/** Verify the authored Tasker lessons without publishing them.
 *
 * Usage: `node scripts/check-go-tasker.mjs [--pending-ok] [key ...]`
 * Each page is PASS, PENDING (no lesson yet) or FAIL with the rules it broke.
 * Exits non-zero when anything is invalid, and when anything is pending unless
 * `--pending-ok` is passed (the book is still being written part by part).
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  codeCorpus,
  codeFences,
  courseCode,
  arabicLetterRatio,
  readTranslation,
  stagedPages,
  translationsDirectory,
  validateLesson,
} from './lib/go-tasker.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rawArgs = process.argv.slice(2);
const pendingOk = rawArgs.includes('--pending-ok');
const requested = rawArgs.filter((argument) => !argument.startsWith('-'));

const corpus = codeCorpus(courseCode(root));
const pages = stagedPages(root);
const selected = requested.length ? pages.filter((page) => requested.includes(page.key)) : pages;

let passed = 0;
let pending = 0;
const invalid = [];

for (const page of selected) {
  const translation = readTranslation(translationsDirectory(root), page.key);
  if (!translation) {
    pending += 1;
    console.log(`PENDING ${page.key}`);
    continue;
  }
  const problems = validateLesson(page.key, translation, { root, page, corpus });
  if (problems.length) {
    invalid.push({ key: page.key, problems });
    continue;
  }
  passed += 1;
  console.log(
    `PASS ${page.key} ${String(codeFences(translation.body).length).padStart(4)} blocks ` +
      `${String(Math.round(arabicLetterRatio(translation.body) * 100)).padStart(4)}% arabic`
  );
}

for (const { key, problems } of invalid) {
  console.error(`FAIL ${key}`);
  for (const problem of problems) console.error('  -', problem);
}

console.log(`\nall pages: ${selected.length} — pass ${passed} · pending ${pending} · invalid ${invalid.length}`);
if (invalid.length || (pending && !pendingOk)) process.exit(1);
