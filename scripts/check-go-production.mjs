/** Report the state of the "Production grade Go from scratch" course.
 *
 * Prints one line per lesson: ready, missing, or the problems that block it.
 * Exits non-zero when any lesson is not ready.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  BOOK_ID,
  lessons,
  readTranslation,
  translationsDirectory,
  validateLesson,
} from './lib/go-production.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const translations = translationsDirectory(root);
const all = lessons(root);

let ready = 0;
let missing = 0;
let invalid = 0;

for (const lesson of all) {
  const translation = readTranslation(translations, lesson.key);
  if (!translation) {
    missing += 1;
    console.log(`missing  ${lesson.key}`);
    continue;
  }
  const problems = validateLesson(lesson.key, translation, { root, lesson });
  if (problems.length) {
    invalid += 1;
    console.log(`invalid  ${lesson.key}`);
    for (const problem of problems) console.log(`         - ${problem}`);
    continue;
  }
  ready += 1;
  console.log(`ready    ${lesson.key}`);
}

console.log(`\n${BOOK_ID}: ${all.length} lessons, ${ready} ready, ${invalid} invalid, ${missing} missing`);
if (ready !== all.length) process.exit(1);
