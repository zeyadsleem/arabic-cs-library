/** Verify the authored lessons of the "Backend from First Principles" book.
 *
 * Usage: `node scripts/check-backend-first-principles.mjs [key ...]`
 * Each planned lesson is PASS, PENDING (no lesson file yet) or FAIL with the
 * rules it broke. Exits non-zero only when a lesson file exists and is invalid,
 * so the command is the authoring gate for the batch in progress.
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  TRANSLATIONS_DIRECTORY,
  arabicLetterRatio,
  codeFences,
  plannedLessons,
  readTranslation,
  validateLesson,
} from './lib/backend-fp-translation.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const requested = process.argv.slice(2).filter((arg) => !arg.startsWith('-'));

const main = () => {
  const lessons = plannedLessons(root);
  const selected = requested.length ? lessons.filter((entry) => requested.includes(entry.key)) : lessons;
  let passed = 0;
  let pending = 0;
  const failures = [];

  for (const entry of selected) {
    const translation = readTranslation(TRANSLATIONS_DIRECTORY(root), entry.key);
    if (!translation) {
      pending += 1;
      console.error(`PENDING ${entry.key}`);
      continue;
    }
    const problems = validateLesson(entry.key, translation, { root, entry });
    if (problems.length) {
      failures.push({ key: entry.key, problems });
      continue;
    }
    passed += 1;
    if (requested.length) {
      console.log(
        `PASS ${entry.key} ${String(codeFences(translation.body).length).padStart(3)} blocks ${String(
          Math.round(arabicLetterRatio(translation.body) * 100)
        ).padStart(3)}% arabic`
      );
    }
  }

  const unknown = requested.filter((key) => !lessons.some((entry) => entry.key === key));
  for (const failure of failures) {
    console.error(`FAIL ${failure.key}`);
    for (const problem of failure.problems) console.error('  -', problem);
  }
  if (unknown.length) console.error(`unknown lesson(s): ${unknown.join(', ')}`);

  const total = passed + pending + failures.length;
  console.log(`${total} lessons: ${passed} pass, ${pending} pending, ${failures.length} invalid`);
  if (failures.length || unknown.length) process.exit(1);
};

main();
