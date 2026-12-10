/** Shared rules for the "Production grade Go from scratch" Arabic course.
 *
 * The course is one book, `go-production`, built from a seven-video YouTube
 * playlist. `content-src/go-production/manifest.json` holds the videos, their
 * own chapter markers, and the lesson list: each lesson covers one or more
 * consecutive chapters of one video.
 *
 * A staged page (`content-src/go-production/go--<slug>.md`) is the English
 * transcript of the lesson's time range. A lesson is one authored Arabic
 * explanation in `content-src/go-production-translations/go--<slug>.md`: it
 * teaches the material in its own words, quotes the code the video writes, and
 * links the video, the official Go documentation and the course repository.
 */
import fs from 'node:fs';
import {
  ARABIC_LETTER,
  arabicLetterRatio,
  codeFences,
  imageTargets,
  linkTargets,
  readTranslation,
  stagedPages,
  withoutCodeFences,
} from './translation-rules.mjs';

export {
  ARABIC_LETTER,
  arabicLetterRatio,
  codeFences,
  imageTargets,
  linkTargets,
  readTranslation,
  stagedPages,
  withoutCodeFences,
};

export const BOOK_ID = 'go-production';
export const CHAPTER = 'go';
export const REFERENCES_HEADING = 'المراجع';
export const PLAYING_TITLE = 'Production grade Go from scratch';
export const PLAYING_TITLE_AR = 'برمجة Go الاحترافية من الصفر';
export const COURSE_REPO = 'https://github.com/sriniously/go-boilerplate';
export const DOCS_URL = 'https://go.dev/doc/';

export const sourceDirectory = (root) => `${root}/content-src/${BOOK_ID}`;
export const translationsDirectory = (root) => `${root}/content-src/${BOOK_ID}-translations`;
export const manifestPath = (root) => `${sourceDirectory(root)}/manifest.json`;

export const readManifest = (root) =>
  JSON.parse(fs.readFileSync(manifestPath(root), 'utf8'));

/** Lessons in course order, joined with their video. */
export const lessons = (root) => {
  const manifest = readManifest(root);
  const videos = new Map(manifest.videos.map((video) => [video.videoId, video]));
  return manifest.sections.map((section, index) => ({
    key: `${CHAPTER}--${section.slug}`,
    slug: section.slug,
    order: index,
    titleAr: section.titleAr,
    chapters: section.chapters ?? [],
    start: section.start,
    end: section.end,
    video: videos.get(section.videoId),
  }));
};

const CODE_LANGUAGES = new Set([
  'go',
  'bash',
  'sh',
  'shell',
  'console',
  'text',
  'sql',
  'yaml',
  'yml',
  'json',
  'dockerfile',
  'makefile',
  'ini',
  'toml',
  'http',
  'diff',
  'env',
]);

const IMAGE_DIRECTORY = `/images/${BOOK_ID}/`;

/** Problems that keep a lesson from being published; empty means it may ship. */
export const validateLesson = (key, translation, { root, lesson }) => {
  const problems = [];
  const body = translation.body;

  if (!body.trim()) {
    problems.push(`${key}: empty body`);
    return problems;
  }
  if (!ARABIC_LETTER.test(translation.title)) {
    problems.push(`${key}: title is not Arabic (${JSON.stringify(translation.title)})`);
  }

  if (/\[\d{1,3}:\d{2}\]/.test(body)) problems.push(`${key}: still carries [MM:SS] transcript stamps`);
  if (/<iframe\b/i.test(body)) problems.push(`${key}: embeds an iframe instead of teaching the lesson`);
  if (/(?:التفريغ النصي|transcript)/i.test(body)) problems.push(`${key}: still describes itself as a transcript`);

  const headings = [...body.matchAll(/^#{2,3}[ \t]+\S/gm)];
  if (headings.length < 2) problems.push(`${key}: needs at least two section headings, found ${headings.length}`);

  if (!body.split('\n').some((line) => /^#{2,4}[ \t]+/.test(line) && line.includes(REFERENCES_HEADING))) {
    problems.push(`${key}: missing a "${REFERENCES_HEADING}" section`);
  }

  const links = linkTargets(body);
  if (lesson?.video && !links.some((target) => target.includes(lesson.video.videoId))) {
    problems.push(`${key}: references omit the lesson video`);
  }
  if (!links.some((target) => target.startsWith('https://go.dev/'))) {
    problems.push(`${key}: references omit an official go.dev page`);
  }

  for (const [alt, destination] of [...body.matchAll(/!\[([^\]]*)\]\(\s*([^)\s]+)(?:\s+"[^"\n]*")?\s*\)/g)].map((m) => [m[1], m[2]])) {
    if (!alt.trim()) problems.push(`${key}: image ${destination} has no alt text`);
    if (!destination.startsWith(IMAGE_DIRECTORY)) {
      problems.push(`${key}: image ${destination} is not under ${IMAGE_DIRECTORY}`);
    } else if (!fs.existsSync(`${root}/static${destination}`)) {
      problems.push(`${key}: image ${destination} does not exist`);
    }
  }

  for (const [index, fence] of codeFences(body).entries()) {
    if (!CODE_LANGUAGES.has(fence.lang)) {
      problems.push(`${key}: code block ${index + 1} uses unsupported language ${JSON.stringify(fence.lang)}`);
    }
    if (!fence.body.trim()) problems.push(`${key}: code block ${index + 1} is empty`);
    if (/\\t|\\u003[cе]/i.test(fence.body)) {
      problems.push(`${key}: code block ${index + 1} contains a literal escape sequence (\\t or \\u003c)`);
    }
  }

  const prose = withoutCodeFences(body);
  const ratio = arabicLetterRatio(prose);
  if (ratio < 0.5) problems.push(`${key}: Arabic letter ratio ${ratio.toFixed(2)} is below 0.50`);

  const words = prose.split(/\s+/).filter(Boolean).length;
  if (words < 300) problems.push(`${key}: only ${words} words of prose, a lesson needs at least 300`);

  return problems;
};

/** `[MM:SS]` or `[H:MM:SS]` for a second offset, the way the staged pages print it. */
export const stamp = (seconds) => {
  const total = Math.max(0, Math.round(seconds));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
};
