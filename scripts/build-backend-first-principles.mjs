/** Publish the authored Arabic lessons of the "Backend from First Principles" book.
 *
 * A page is published only when its authored lesson passes `validateLesson`:
 * an Arabic explanation that cites the lesson video (and an official source
 * when the video has one), quotes the code the video shows, and carries a
 * screenshot captured from the video. A planned lesson without a lesson file
 * stays unpublished, which is how a batch lands before the next one.
 *
 * Usage: `node scripts/build-backend-first-principles.mjs`
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  BOOK_ID,
  TRANSLATIONS_DIRECTORY,
  plannedLessons,
  readPlan,
  readTranslation,
  validateLesson,
} from './lib/backend-fp-translation.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** Write `content/<book>/glossary.json` from the authored source, when there is one.
 *
 * `content/backend-first-principles/` is wiped on every run, so the term pairs
 * cannot live there, and `scripts/build-content.mjs` reads
 * `content/<course>/glossary.json` to build `src/lib/generated/glossaries.json`.
 * The authored pairs live in `content-src/backend-first-principles-glossary.json`,
 * in the same shape the other courses use. No source file means no glossary
 * file, and the build is otherwise unchanged.
 */
const writeGlossary = (outputDirectory) => {
  const glossarySourcePath = path.join(root, 'content-src', `${BOOK_ID}-glossary.json`);
  if (!fs.existsSync(glossarySourcePath)) return;
  const source = JSON.parse(fs.readFileSync(glossarySourcePath, 'utf8'));
  const terms = (Array.isArray(source.terms) ? source.terms : [])
    .map((term) => ({
      en: term.en,
      ar: term.ar,
      ...(term.firstPage ? { firstPage: term.firstPage } : {}),
      ...(term.firstSection ? { firstSection: term.firstSection } : {}),
      ...(term.note ? { note: term.note } : {}),
    }))
    .sort((a, b) => a.en.localeCompare(b.en));
  const glossary = {
    course: BOOK_ID,
    ...(source.source ? { source: source.source } : {}),
    ...(source.updated ? { updated: source.updated } : {}),
    terms,
  };
  fs.writeFileSync(path.join(outputDirectory, 'glossary.json'), `${JSON.stringify(glossary, null, 2)}\n`);
  console.log(`${BOOK_ID}: ${terms.length} glossary terms`);
};

const main = () => {
  const plan = readPlan(root);
  const output = path.join(root, 'content', BOOK_ID);
  fs.rmSync(output, { recursive: true, force: true });
  fs.mkdirSync(output, { recursive: true });

  const lessons = plannedLessons(root);
  const published = new Map();
  let pending = 0;
  let invalid = 0;

  for (const entry of lessons) {
    const translation = readTranslation(TRANSLATIONS_DIRECTORY(root), entry.key);
    if (!translation) {
      pending += 1;
      continue;
    }
    const problems = validateLesson(entry.key, translation, { root, entry });
    if (problems.length) {
      invalid += 1;
      console.error(`FAIL ${entry.key}`);
      for (const problem of problems) console.error('  -', problem);
      continue;
    }
    fs.writeFileSync(
      path.join(output, `${entry.key}.md`),
      `---\ntitle: ${JSON.stringify(translation.title)}\nlang: ar\nsource: ${JSON.stringify(
        `https://www.youtube.com/watch?v=${entry.video.id}&t=${entry.lesson.start}s`
      )}\n---\n\n${translation.body.trim()}\n`
    );
    published.set(entry.key, translation.title);
  }

  const chapters = [];
  for (const video of plan.videos) {
    const sections = [];
    for (const lesson of video.lessons) {
      const key = `${video.chapter}--${lesson.slug}`;
      const title = published.get(key);
      if (!title) continue;
      sections.push({ slug: lesson.slug, title, order: sections.length });
    }
    if (!sections.length) continue;
    chapters.push({
      key: video.chapter,
      title: video.titleEn,
      titleAr: video.titleAr,
      order: chapters.length,
      sourceUrl: `https://www.youtube.com/watch?v=${video.id}`,
      sections,
    });
  }

  fs.writeFileSync(
    path.join(root, 'content', `${BOOK_ID}-structure.json`),
    `${JSON.stringify({ chapters }, null, 2)}\n`
  );

  writeGlossary(output);

  console.log(`${BOOK_ID}: ${published.size}/${lessons.length} lessons published, ${pending} pending, ${invalid} invalid`);
  if (invalid) process.exit(1);
};

main();
