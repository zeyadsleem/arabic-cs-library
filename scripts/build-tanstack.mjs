/** Build the published TanStack lesson pages from the authored Arabic lessons.
 *
 * `content-src/<book>-translations/<chapter>--<slug>.md` holds the full authored
 * lesson: an Arabic title in the frontmatter and an explanatory body that quotes
 * code from the lesson branch and shows captured screenshots. Nothing is injected
 * here — no video iframe, no transcript stamps. A page is published only when it
 * passes `validateLessonPage`; a missing or invalid lesson is reported and makes
 * the build exit non-zero instead of publishing a transcript under an Arabic title.
 *
 * The run is two phases, and the order is the point. Every selected book is
 * validated first, with no writes at all; only when nothing is invalid does the
 * run replace `content/<book>/` and rewrite the structure file. Until 2026-12-17
 * the writes came first, so a missing input (a screenshot that is not in
 * `static/images/`) failed after the directory had already been emptied and the
 * invalid lesson's published page was gone from the tree — an honest non-zero exit
 * that left damage behind. Now a refusal leaves the tree exactly as it was found.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  lessonBundles,
  readTranslation,
  selectedBooks,
  stagedPages,
  translationsDirectory,
  validateLessonPage,
} from './lib/tanstack-translation.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const books = selectedBooks(process.argv.slice(2));

/** Read-only: everything a book needs to publish, or the problems that stop it. */
const prepare = (bookId) => {
  const source = `${root}/content-src/${bookId}`;
  const outputDirectory = path.join(root, 'content', bookId);
  const structurePath = path.join(root, 'content', `${bookId}-structure.json`);
  const pages = stagedPages(source);
  const bundles = lessonBundles(root, bookId);
  const translations = translationsDirectory(root, bookId);
  const structure = JSON.parse(fs.readFileSync(structurePath, 'utf8'));

  const ready = [];
  const invalid = [];
  for (const page of pages) {
    const translation = readTranslation(translations, page.key);
    if (!translation) {
      invalid.push({ key: page.key, problems: [`${page.key}: no lesson file`] });
      continue;
    }
    const problems = validateLessonPage(page.key, translation, {
      root,
      bookId,
      lesson: bundles.get(page.key),
    });
    if (problems.length) {
      invalid.push({ key: page.key, problems });
      continue;
    }
    ready.push({ page, translation });
  }

  return { bookId, outputDirectory, structurePath, structure, pages, ready, invalid };
};

/** Writes: only reached when every selected book has nothing invalid. */
const publish = ({ bookId, outputDirectory, structurePath, structure, pages, ready }) => {
  fs.rmSync(outputDirectory, { recursive: true, force: true });
  fs.mkdirSync(outputDirectory, { recursive: true });

  for (const { page, translation } of ready) {
    fs.writeFileSync(
      path.join(outputDirectory, `${page.key}.md`),
      `---\ntitle: ${JSON.stringify(translation.title)}\nlang: ar\nsource: ${JSON.stringify(page.source)}\n---\n\n${translation.body.trim()}\n`
    );

    for (const chapter of structure.chapters) {
      if (chapter.key !== page.chapter) continue;
      const section = chapter.sections.find((item) => item.slug === page.slug);
      if (section) section.title = translation.title;
    }
  }

  fs.writeFileSync(structurePath, `${JSON.stringify(structure, null, 2)}\n`);
  console.log(`${bookId}: ${ready.length}/${pages.length} lessons published`);
};

const main = () => {
  const prepared = books.map(prepare);
  const invalid = prepared.flatMap((book) => book.invalid.map((entry) => ({ bookId: book.bookId, ...entry })));

  if (invalid.length) {
    for (const { bookId, key, problems } of invalid) {
      console.warn(`${bookId}: ${key} is not ready`);
      for (const problem of problems) console.warn(`  - ${problem}`);
    }
    console.error(`build-tanstack: ${invalid.length} lesson(s) missing or invalid`);
    console.error('build-tanstack: refusing before writing — content/ and the structure files are untouched');
    process.exit(1);
  }

  for (const book of prepared) publish(book);
  console.log('build-tanstack: done');
};

main();
