/**
 * "Backend from First Principles": the course plan, the committed transcripts,
 * the staged pages, the authored Arabic lessons and the published book must
 * agree, and every lesson must clear the book's authoring rules.
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  BOOK_ID,
  TRANSLATIONS_DIRECTORY,
  plannedLessons,
  readPlan,
  readTranslation,
  stagedPages,
  validateLesson,
} from '../scripts/lib/backend-fp-translation.mjs';
import { parseVtt } from '../scripts/import-backend-first-principles.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const plan = readPlan(root);
const lessons = plannedLessons(root);
const pages = stagedPages(`${root}/content-src/${BOOK_ID}`);
const library = JSON.parse(fs.readFileSync(path.join(root, 'content/library.json'), 'utf8'));
const book = library.books.find((entry) => entry.id === BOOK_ID);
const structure = JSON.parse(fs.readFileSync(path.join(root, `content/${BOOK_ID}-structure.json`), 'utf8'));
const FOREIGN_SCRIPT = /[\u0400-\u04FF\u3040-\u30FF\u4E00-\u9FFF\uAC00-\uD7AF]/;

const authored = lessons.filter((entry) => readTranslation(TRANSLATIONS_DIRECTORY(root), entry.key));

test('the plan is a single course in order', () => {
  const plannedChapters = plan.videos.map((video) => video.chapter);
  assert.deepEqual(
    structure.chapters.map((chapter) => chapter.key),
    plannedChapters.slice(0, structure.chapters.length),
    'published chapters must follow the plan in order'
  );
  for (const chapter of structure.chapters) assert.ok(chapter.sections.length, `${chapter.key}: chapter has no lessons`);
  const chapters = plan.videos.map((video) => video.chapter);
  assert.equal(new Set(chapters).size, chapters.length, 'duplicate chapter key');
  for (const video of plan.videos) {
    assert.ok(video.id && video.titleEn && video.titleAr, `${video.chapter}: incomplete video entry`);
    assert.ok(video.duration > 0, `${video.chapter}: no duration`);
    const slugs = video.lessons.map((lesson) => lesson.slug);
    assert.equal(new Set(slugs).size, slugs.length, `${video.chapter}: duplicate lesson slug`);
    assert.equal(slugs[0], 'index', `${video.chapter}: the first lesson must be "index"`);
    let previous = -1;
    for (const lesson of video.lessons) {
      assert.ok(lesson.start > previous, `${video.chapter}--${lesson.slug}: lessons must move forward`);
      assert.ok(lesson.end > lesson.start, `${video.chapter}--${lesson.slug}: empty range`);
      assert.ok(lesson.end <= video.duration + 60, `${video.chapter}--${lesson.slug}: range runs past the video`);
      previous = lesson.start;
    }
  }
});

test('every planned video has a transcript that covers the whole recording', () => {
  for (const video of plan.videos) {
    const file = path.join(root, `content-src/${BOOK_ID}/transcripts/${video.id}.en.vtt`);
    assert.ok(fs.existsSync(file), `${video.chapter}: transcript missing`);
    const cues = parseVtt(fs.readFileSync(file, 'utf8'));
    assert.ok(cues.length > 20, `${video.chapter}: transcript is too short to be the recording`);
    const last = cues[cues.length - 1].start;
    assert.ok(last >= video.duration * 0.95, `${video.chapter}: transcript stops at ${last}s of ${video.duration}s`);
  }
});

test('staged pages match the plan exactly, in course order', () => {
  assert.equal(pages.length, lessons.length, 'staged pages differ from the plan');
  const byOrder = [...pages].sort((a, b) => a.order - b.order);
  assert.deepEqual(
    lessons.map((entry) => `${entry.chapter}--${entry.slug}`),
    byOrder.map((page) => `${page.chapter}--${page.slug}`)
  );
  for (const page of pages) {
    assert.match(page.source, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]+&t=\d+s$/, `${page.key}: source is not a timed video link`);
    assert.match(page.body, /\[\d{2,}:\d{2}\]/, `${page.key}: staged page carries no transcript`);
  }
});

test('every authored lesson is Arabic and clears the book rules', () => {
  for (const entry of authored) {
    const translation = readTranslation(TRANSLATIONS_DIRECTORY(root), entry.key);
    assert.ok(!FOREIGN_SCRIPT.test(translation.body), `${entry.key}: carries a third script`);
    const problems = validateLesson(entry.key, translation, { root, entry });
    assert.deepEqual(problems, [], `${entry.key}: ${problems.join('; ')}`);
  }
});

test('the published book matches the authored lessons', () => {
  const published = structure.chapters.flatMap((chapter) =>
    chapter.sections.map((section) => `${chapter.key}--${section.slug}`)
  );
  assert.deepEqual(published, authored.map((entry) => entry.key), 'published pages differ from the authored lessons');
  if (!authored.length) return;
  assert.ok(book, 'library.json has no entry for a book that has authored lessons');
  assert.equal(book.pages, authored.length, 'library.json page count differs from the authored lessons');
  const expectedStatus = authored.length === lessons.length ? 'translated' : 'in-progress';
  assert.equal(
    book.status,
    expectedStatus,
    'the book publishes as in-progress until every planned lesson is authored, then as complete'
  );
  assert.equal(
    book.completeCourse,
    expectedStatus === 'translated',
    'completeCourse follows the authored state of the book'
  );
  for (const chapter of structure.chapters) {
    assert.ok(chapter.titleAr, `${chapter.key}: chapter has no Arabic title`);
    for (const section of chapter.sections) {
      assert.match(section.title, /[\u0621-\u064A]/, `${chapter.key}--${section.slug}: section title is not Arabic`);
      const file = path.join(root, 'content', BOOK_ID, `${chapter.key}--${section.slug}.md`);
      assert.ok(fs.existsSync(file), `${chapter.key}--${section.slug}: not published`);
    }
  }
});
