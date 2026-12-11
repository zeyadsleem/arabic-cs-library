/** Build the published "Production grade Go from scratch" lessons.
 *
 * `content-src/go-production-translations/go--<slug>.md` holds one authored
 * Arabic lesson: a title in the frontmatter and a body that explains the
 * material, quotes code from the video, and links the video and the docs.
 * Nothing is injected here. A lesson is published only when it passes
 * `validateLesson`; a missing or invalid lesson is reported and makes the build
 * exit non-zero rather than publishing a transcript under an Arabic title.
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

/** Write `content/go-production/glossary.json` from the authored source.
 *
 * `content/go-production/` is wiped on every run, so the pairs cannot live
 * there, and `scripts/build-content.mjs` reads `content/<course>/glossary.json`
 * to build `src/lib/generated/glossaries.json`. The pairs therefore live in
 * `content-src/go-production-glossary.json`, in the same shape the other
 * courses use. No source file means no glossary file.
 */
const writeGlossary = (outputDirectory) => {
  const sourcePath = path.join(root, 'content-src', 'go-production-glossary.json');
  if (!fs.existsSync(sourcePath)) return;
  const source = JSON.parse(fs.readFileSync(sourcePath, 'utf8'));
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
  const outputDirectory = path.join(root, 'content', BOOK_ID);
  const structurePath = path.join(root, 'content', `${BOOK_ID}-structure.json`);
  const all = lessons(root);
  const translations = translationsDirectory(root);
  const structure = JSON.parse(fs.readFileSync(structurePath, 'utf8'));

  fs.rmSync(outputDirectory, { recursive: true, force: true });
  fs.mkdirSync(outputDirectory, { recursive: true });

  let published = 0;
  const invalid = [];

  for (const lesson of all) {
    const translation = readTranslation(translations, lesson.key);
    if (!translation) {
      invalid.push({ key: lesson.key, problems: [`${lesson.key}: no lesson file`] });
      continue;
    }
    const problems = validateLesson(lesson.key, translation, { root, lesson });
    if (problems.length) {
      invalid.push({ key: lesson.key, problems });
      continue;
    }

    fs.writeFileSync(
      path.join(outputDirectory, `${lesson.key}.md`),
      `---\ntitle: ${JSON.stringify(translation.title)}\nlang: ar\nsource: ${JSON.stringify(
        `https://www.youtube.com/watch?v=${lesson.video.videoId}&t=${lesson.start}s`
      )}\n---\n\n${translation.body.trim()}\n`
    );
    published += 1;

    for (const chapter of structure.chapters) {
      const section = chapter.sections.find((item) => item.slug === lesson.slug);
      if (section) section.title = translation.title;
    }
  }

  writeGlossary(outputDirectory);

  fs.writeFileSync(structurePath, `${JSON.stringify(structure, null, 2)}\n`);

  console.log(`${BOOK_ID}: ${published}/${all.length} lessons published`);
  for (const { key, problems } of invalid) {
    console.warn(`${BOOK_ID}: ${key} is not ready`);
    for (const problem of problems) console.warn(`  - ${problem}`);
  }
  if (invalid.length) {
    console.error(`build-go-production: ${invalid.length} lesson(s) missing or invalid`);
    process.exit(1);
  }
  console.log('build-go-production: done');
};

main();
