/**
 * The Tasker Go course: staged chapters, authored lessons, and the
 * machine-checkable contract (verbatim code from the course repository,
 * screenshots from the video, references to the chapter, the repo and go.dev).
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  BOOK_ID,
  codeCorpus,
  courseCode,
  courseManifest,
  readTranslation,
  stagedPages,
  translationsDirectory,
  validateLesson,
  withoutCodeFences,
} from '../scripts/lib/go-tasker.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FOREIGN_SCRIPT = /[\u0400-\u04FF\u3040-\u30FF\u4E00-\u9FFF\uAC00-\uD7AF]/;

const manifest = courseManifest(root);
const pages = stagedPages(root);
const corpus = codeCorpus(courseCode(root));
const structure = JSON.parse(fs.readFileSync(path.join(root, `content/${BOOK_ID}-structure.json`), 'utf8'));
const library = JSON.parse(fs.readFileSync(path.join(root, 'content/library.json'), 'utf8'));
const book = library.books.find((entry) => entry.id === BOOK_ID);

const authored = pages.filter((page) => readTranslation(translationsDirectory(root), page.key));

test('go-tasker: the playlist is staged as four videos', () => {
  assert.equal(manifest.videos.length, 4, 'the playlist has four videos');
  for (const video of manifest.videos) {
    assert.ok(video.videoId, `${video.key} lacks a video id`);
    assert.ok(video.chapters.length >= 10, `${video.key} has too few chapters`);
    assert.equal(video.chapters[0].slug, 'index', `${video.key} must open with the index lesson`);
    const slugs = video.chapters.map((chapter) => chapter.slug);
    assert.equal(new Set(slugs).size, slugs.length, `${video.key} repeats a slug`);
  }
});

test('go-tasker: the committed transcript covers every chapter', () => {
  for (const video of manifest.videos) {
    const vtt = fs.readFileSync(path.join(root, `content-src/${BOOK_ID}/source.${video.key}.en.vtt`), 'utf8');
    const cues = [...vtt.matchAll(/^(\d{2}):(\d{2}):(\d{2})\.\d{3} -->/gm)].map(
      (match) => Number(match[1]) * 3600 + Number(match[2]) * 60 + Number(match[3])
    );
    assert.ok(cues.length > 300, `${video.key} transcript looks truncated`);
    const last = cues[cues.length - 1];
    assert.ok(
      last >= video.durationSeconds - 60,
      `${video.key} transcript stops at ${last}s of ${video.durationSeconds}s`
    );
  }
});

test('go-tasker: staged pages and the published structure agree', () => {
  assert.ok(structure.chapters.length >= 1, 'no chapter is published yet');
  let total = 0;
  for (const chapter of structure.chapters) {
    assert.ok(chapter.titleAr, `chapter ${chapter.key} lacks an Arabic title`);
    const staged = pages.filter((page) => page.chapter === chapter.key);
    assert.ok(staged.length > 0, `chapter ${chapter.key} has no staged pages`);
    assert.deepEqual(
      chapter.sections.map((section) => `${chapter.key}--${section.slug}`),
      [...staged].sort((a, b) => a.order - b.order).map((page) => page.key)
    );
    total += staged.length;
  }
  assert.equal(book.pages, total, 'library.json page count differs from the staged parts');
});

test('go-tasker: the course repository is committed as the code corpus', () => {
  assert.ok(corpus.length > 100000, 'the code corpus looks empty');
  assert.ok(corpus.includes('type Todo struct'), 'the todo model is missing from the corpus');
});

for (const page of authored) {
  test(`${BOOK_ID}/${page.key}: authored lesson is complete and grounded`, () => {
    const entry = readTranslation(translationsDirectory(root), page.key);
    assert.ok(entry, `${page.key} has no lesson file`);
    assert.deepEqual(validateLesson(page.key, entry, { root, page, corpus }), [], `${page.key} fails the lesson rules`);
    assert.doesNotMatch(entry.body, /\[\d{1,3}:\d{2}\]/, 'transcript stamps leaked in');
    assert.doesNotMatch(entry.body, /<iframe\b/i, 'video iframe leaked in');
    assert.doesNotMatch(withoutCodeFences(entry.body), FOREIGN_SCRIPT, 'foreign-script text leaked in');
  });
}

test('go-tasker: every published lesson exists under content/', () => {
  for (const page of authored) {
    assert.ok(
      fs.existsSync(path.join(root, 'content', BOOK_ID, `${page.key}.md`)),
      `${page.key} was not published`
    );
  }
});
