/** Publish the authored Tasker Arabic lessons into `content/go-tasker/`.
 *
 * `content-src/go-tasker-translations/<part>--<slug>.md` holds the authored
 * lesson: an Arabic title in the frontmatter and a body that explains the
 * chapter, quotes the course repository verbatim and shows a frame captured
 * from the video. Nothing is injected here — no iframe, no transcript stamps.
 * A lesson is published only when it passes `validateLesson`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  BOOK_ID,
  codeCorpus,
  courseCode,
  readTranslation,
  stagedPages,
  translationsDirectory,
  validateLesson,
} from './lib/go-tasker.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const corpus = codeCorpus(courseCode(root));
const pages = stagedPages(root);
const translations = translationsDirectory(root);
const outputDirectory = path.join(root, 'content', BOOK_ID);
const structurePath = path.join(root, 'content', `${BOOK_ID}-structure.json`);

fs.mkdirSync(outputDirectory, { recursive: true });

let published = 0;
let pending = 0;
const invalid = [];

for (const page of pages) {
  const translation = readTranslation(translations, page.key);
  if (!translation) {
    pending += 1;
    continue;
  }
  const problems = validateLesson(page.key, translation, { root, page, corpus });
  if (problems.length) {
    invalid.push({ key: page.key, problems });
    continue;
  }
  fs.writeFileSync(
    path.join(outputDirectory, `${page.key}.md`),
    `---\ntitle: ${JSON.stringify(translation.title)}\nlang: ar\nsource: ${JSON.stringify(page.source)}\n---\n\n${translation.body.trim()}\n`
  );
  published += 1;

  if (fs.existsSync(structurePath)) {
    const structure = JSON.parse(fs.readFileSync(structurePath, 'utf8'));
    for (const chapter of structure.chapters) {
      if (chapter.key !== page.chapter) continue;
      const section = chapter.sections.find((item) => item.slug === page.slug);
      if (section) section.title = translation.title;
    }
    fs.writeFileSync(structurePath, `${JSON.stringify(structure, null, 2)}\n`);
  }
}

console.log(`build-go-tasker: ${published}/${pages.length} lessons published (${pending} pending)`);
for (const { key, problems } of invalid) {
  console.warn(`build-go-tasker: ${key} is not ready`);
  for (const problem of problems) console.warn(`  - ${problem}`);
}
if (invalid.length) {
  console.error(`build-go-tasker: ${invalid.length} lesson(s) invalid`);
  process.exit(1);
}
