#!/usr/bin/env node
// Every course's quizzes, in one run, with the courses the checker never reached
// named separately from the courses that are clean.
//
// A quiz quotes a page. A wording edit on that page breaks the quote, and the
// build succeeds, the heading gate passes, and the quiz ships pointing at text
// that is no longer there. prepush runs check-quiz for the courses a push
// touches, which catches the edit on the branch that made it; it cannot catch a
// merge, because a merge is not a push of the pages it moved. This is the sweep
// that closes that hole: the course list comes from content/, never from the quiz
// file names, and a course with no quizzes is reported as such rather than
// counting as clean.
//
//   node scripts/check-quizzes.mjs          # one line per course, then a summary
//   node scripts/check-quizzes.mjs --json
//
// Exit 1 when any course has an error, 2 when a course could not be checked.

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const json = process.argv.includes('--json');

const courses = fs.readdirSync(path.join(root, 'content'), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();

const quizDir = path.join(root, 'static', 'quiz', 'quizzes');
const quizFiles = fs.existsSync(quizDir) ? fs.readdirSync(quizDir) : [];

const rows = [];
for (const course of courses) {
  const hasQuizzes = quizFiles.some((file) => file.startsWith(`${course}-`) && file.endsWith('.json'));
  if (!hasQuizzes) {
    rows.push({ course, status: 'no-quizzes', questions: 0, errors: 0, warnings: 0 });
    continue;
  }
  let out = '';
  let code = 0;
  try {
    out = execFileSync(process.execPath, [path.join('scripts', 'check-quiz.mjs'), course], {
      cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'],
    });
  } catch (error) {
    out = `${error.stdout || ''}${error.stderr || ''}`;
    code = error.status ?? 1;
  }
  const questions = Number((out.match(/(\d+) questions checked/) || [])[1] ?? 0);
  const errors = Number((out.match(/errors: (\d+)/) || [])[1] ?? 0);
  const warnings = Number((out.match(/warnings: (\d+)/) || [])[1] ?? 0);
  const status = code >= 2 || (questions === 0 && errors === 0) ? 'not-checked'
    : errors > 0 ? 'errors' : 'clean';
  rows.push({ course, status, questions, errors, warnings });
}

const bad = rows.filter((row) => row.status === 'errors');
const notChecked = rows.filter((row) => row.status === 'not-checked');
const withQuizzes = rows.filter((row) => row.status !== 'no-quizzes');

if (json) {
  console.log(JSON.stringify({ courses: rows.length, withQuizzes: withQuizzes.length, bad, notChecked, rows }, null, 2));
} else {
  for (const row of withQuizzes) {
    const flag = row.status === 'clean' ? 'ok  ' : row.status === 'errors' ? 'FAIL' : 'SKIP';
    console.log(`${flag} ${row.course.padEnd(28)} ${String(row.questions).padStart(5)} questions  errors ${String(row.errors).padStart(3)}  warnings ${String(row.warnings).padStart(4)}`);
  }
  console.log(`\n${withQuizzes.length} course(s) with quizzes out of ${rows.length} in content/: `
    + `${withQuizzes.length - bad.length - notChecked.length} clean, ${bad.length} with errors, ${notChecked.length} not checked`);
  if (notChecked.length) console.log(`not checked: ${notChecked.map((row) => row.course).join(', ')}`);
  if (bad.length) console.log(`errors: ${bad.map((row) => `${row.course} (${row.errors})`).join(', ')}`);
}
process.exit(bad.length ? 1 : notChecked.length ? 2 : 0);
