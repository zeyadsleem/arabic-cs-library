/**
 * يتحقق أن كل خطوة في المسار التعليمي تشير إلى شيء موجود فعلًا في المكتبة.
 *
 * الصفحة تبني وصلاتها من مفاتيح الفصول، فإن حُذف فصل أو أُعيدت تسميته يبقى
 * المفتاح في study-path.js ويصبح الوصل إلى صفحة غير موجودة. هذا السكربت يمسك
 * ذلك قبل النشر، ويفشل باسم المرحلة والكتاب والمفتاح.
 *
 * التشغيل: node scripts/check-study-path.mjs
 */

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const manifest = JSON.parse(
  readFileSync(path.join(root, 'src/lib/generated/manifest.json'), 'utf8')
);
const { studyPath, totalListings } = await import(
  path.join(root, 'src/lib/study-path.js')
);

const books = new Map(manifest.books.map((book) => [book.id, book]));
const problems = [];
let steps = 0;
let units = 0;

const stageIds = new Set();

for (const stage of studyPath.stages) {
  if (stageIds.has(stage.id)) problems.push(`مرحلة مكرّرة: ${stage.id}`);
  stageIds.add(stage.id);

  if (!stage.title) problems.push(`مرحلة بلا عنوان: ${stage.id}`);
  if (!stage.work?.length) problems.push(`مرحلة بلا عمل بيد القارئ: ${stage.id}`);
  if (!stage.done?.length) problems.push(`مرحلة بلا اختبار إتمام: ${stage.id}`);

  for (const step of stage.steps) {
    steps += 1;
    const book = books.get(step.book);
    if (!book) {
      problems.push(`${stage.id}: كتاب غير موجود: ${step.book}`);
      continue;
    }

    const chapters = book.chapters || [];

    for (const key of step.chapters || []) {
      const chapter = chapters.find((item) => item.key === key);
      if (!chapter) {
        problems.push(`${stage.id}/${book.id}: فصل غير موجود: ${key}`);
        continue;
      }
      if (!chapter.sections?.length) {
        problems.push(`${stage.id}/${book.id}: فصل بلا صفحات: ${key}`);
        continue;
      }
      units += 1;
    }

    for (const ref of step.pick || []) {
      const [key, slug] = String(ref).split('/');
      const chapter = chapters.find((item) => item.key === key);
      if (!chapter) {
        problems.push(`${stage.id}/${book.id}: فصل غير موجود في pick: ${ref}`);
        continue;
      }
      if (!chapter.sections?.some((item) => item.slug === slug)) {
        problems.push(`${stage.id}/${book.id}: صفحة غير موجودة في pick: ${ref}`);
        continue;
      }
      units += 1;
    }

    if (!step.chapters?.length && !step.pick?.length && chapters.length) {
      problems.push(
        `${stage.id}/${book.id}: الكتاب عنده فصول ولا خطوة تقول أيها يُقرأ`
      );
    }
  }

  if (stage.demand && stage.demand.required > totalListings) {
    problems.push(
      `${stage.id}: عدّاد المتطلب ${stage.demand.required} أكبر من ${totalListings}`
    );
  }
}

for (const row of studyPath.missing || []) {
  if (!row.label || typeof row.required !== 'number') {
    problems.push(`صف ناقص في جدول النواقص: ${JSON.stringify(row)}`);
  }
  if (row.required > totalListings) {
    problems.push(`جدول النواقص: ${row.label} أكبر من ${totalListings}`);
  }
}

if (problems.length) {
  console.error(`المسار التعليمي: ${problems.length} مشكلة`);
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exit(1);
}

console.log(
  `المسار التعليمي: ${studyPath.stages.length} مراحل، ${steps} خطوة، ${units} وحدة قراءة، كلها موجودة في manifest.json`
);
