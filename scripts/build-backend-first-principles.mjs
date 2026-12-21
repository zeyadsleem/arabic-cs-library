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
      `---\ntitle: ${JSON.stringify(translation.title)}\nlang: ar\n` +
        (translation.name
          ? `# name is the closing card's name for this page, for the card renderer and the\n` +
            `# gate only. It never reaches the title tag, the h1, a listing, the sitemap, the\n` +
            `# search index or an og: tag; the page keeps printing \`title\` everywhere it did.\n` +
            `name: ${JSON.stringify(translation.name)}\n`
          : '') +
        `source: ${JSON.stringify(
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

  console.log(`${BOOK_ID}: ${published.size}/${lessons.length} lessons published, ${pending} pending, ${invalid} invalid`);
  if (invalid) process.exit(1);
};

main();
