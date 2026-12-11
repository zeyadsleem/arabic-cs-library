/** Build the published TanStack lesson pages from the authored Arabic lessons.
 *
 * `content-src/<book>-translations/<chapter>--<slug>.md` holds the full authored
 * lesson: an Arabic title in the frontmatter and an explanatory body that quotes
 * code from the lesson branch and shows captured screenshots. Nothing is injected
 * here — no video iframe, no transcript stamps. A page is published only when it
 * passes `validateLessonPage`; a missing or invalid lesson is reported and makes
 * the build exit non-zero instead of publishing a transcript under an Arabic title.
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

/** Write `content/<book>/glossary.json` from the authored source, when there is one.
 *
 * `content/<book>/` is wiped on every run, so the term pairs cannot live there, and
 * `scripts/build-content.mjs` reads `content/<course>/glossary.json` to build
 * `src/lib/generated/glossaries.json`. The authored pairs live in
 * `content-src/<book>-glossary.json`, in the same shape the other courses use.
 * No source file means no glossary file, and nothing else changes: a book that
 * has not merged its pairs yet still builds exactly as before.
 */
const writeGlossary = (bookId, outputDirectory) => {
  const glossarySourcePath = path.join(root, 'content-src', `${bookId}-glossary.json`);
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
    course: bookId,
    ...(source.source ? { source: source.source } : {}),
    ...(source.updated ? { updated: source.updated } : {}),
    terms,
  };
  fs.writeFileSync(path.join(outputDirectory, 'glossary.json'), `${JSON.stringify(glossary, null, 2)}\n`);
  console.log(`${bookId}: ${terms.length} glossary terms`);
};

const main = () => {
  let failures = 0;

  for (const bookId of books) {
    const source = `${root}/content-src/${bookId}`;
    const outputDirectory = path.join(root, 'content', bookId);
    const structurePath = path.join(root, 'content', `${bookId}-structure.json`);
    const pages = stagedPages(source);
    const bundles = lessonBundles(root, bookId);
    const translations = translationsDirectory(root, bookId);
    const structure = JSON.parse(fs.readFileSync(structurePath, 'utf8'));

    fs.rmSync(outputDirectory, { recursive: true, force: true });
    fs.mkdirSync(outputDirectory, { recursive: true });

    let published = 0;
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

      fs.writeFileSync(
        path.join(outputDirectory, `${page.key}.md`),
        `---\ntitle: ${JSON.stringify(translation.title)}\nlang: ar\nsource: ${JSON.stringify(page.source)}\n---\n\n${translation.body.trim()}\n`
      );
      published += 1;

      for (const chapter of structure.chapters) {
        if (chapter.key !== page.chapter) continue;
        const section = chapter.sections.find((item) => item.slug === page.slug);
        if (section) section.title = translation.title;
      }
    }

    fs.writeFileSync(structurePath, `${JSON.stringify(structure, null, 2)}\n`);
    writeGlossary(bookId, outputDirectory);

    console.log(`${bookId}: ${published}/${pages.length} lessons published`);
    for (const { key, problems } of invalid) {
      console.warn(`${bookId}: ${key} is not ready`);
      for (const problem of problems) console.warn(`  - ${problem}`);
    }
    failures += invalid.length;
  }

  if (failures) {
    console.error(`build-tanstack: ${failures} lesson(s) missing or invalid`);
    process.exit(1);
  }
  console.log('build-tanstack: done');
};

main();
