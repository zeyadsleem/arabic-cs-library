/** Stage the "Backend from First Principles" playlist into English pages.
 *
 * Reads the committed transcript of each planned video
 * (`content-src/backend-first-principles/transcripts/<videoId>.en.vtt`) and the
 * course plan, and writes one staged page per lesson:
 *   content-src/backend-first-principles/<chapter>--<slug>.md
 *
 * Nothing here reaches the published book: the builder only publishes an
 * authored Arabic lesson. A staged page is the English evidence a lesson was
 * written from.
 *
 * Usage: `node scripts/import-backend-first-principles.mjs`
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SOURCE_DIRECTORY, readPlan } from './lib/backend-fp-translation.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const clock = (seconds) => {
  const total = Math.max(0, Math.round(seconds));
  const minutes = Math.floor(total / 60);
  const rest = total % 60;
  return `${String(minutes).padStart(2, '0')}:${String(rest).padStart(2, '0')}`;
};

const stamp = (seconds) => {
  const total = Math.max(0, Math.round(seconds));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const rest = total % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(rest).padStart(2, '0')}`;
};

/** Cues of a WebVTT file: `{ start, text }`. */
export const parseVtt = (text) => {
  const cues = [];
  for (const block of text.replace(/\r\n/g, '\n').split(/\n\s*\n/)) {
    const lines = block.trim().split('\n');
    const headerIndex = lines.findIndex((line) => /\d{2}:\d{2}:\d{2}\.\d{3}\s*-->/.test(line));
    if (headerIndex === -1) continue;
    const match = lines[headerIndex].match(/^(\d{2}):(\d{2}):(\d{2})\.\d{3}/);
    if (!match) continue;
    const start = Number(match[1]) * 3600 + Number(match[2]) * 60 + Number(match[3]);
    const body = lines
      .slice(headerIndex + 1)
      .map((line) => line.replace(/<[^>]*>/g, '').trim())
      .filter(Boolean)
      .join(' ');
    if (body) cues.push({ start, text: body.replace(/\s+/g, ' ') });
  }
  return cues;
};

/** Cues of one lesson, joined into short paragraphs that each open with a timestamp. */
const paragraphs = (cues) => {
  const out = [];
  let current = null;
  for (const cue of cues) {
    const words = cue.text.split(' ').length;
    if (!current || current.words > 45 || cue.start - current.last > 6) {
      if (current) out.push(current);
      current = { start: cue.start, last: cue.start, words, text: cue.text };
      continue;
    }
    current.text += ` ${cue.text}`;
    current.words += words;
    current.last = cue.start;
  }
  if (current) out.push(current);
  return out.map((paragraph) => `[${clock(paragraph.start)}] ${paragraph.text}`);
};

const main = () => {
  const plan = readPlan(root);
  const source = SOURCE_DIRECTORY(root);
  const transcriptDirectory = `${source}/transcripts`;
  let written = 0;
  let missing = 0;
  let globalOrder = 0;

  for (const video of plan.videos) {
    const transcriptPath = `${transcriptDirectory}/${video.id}.en.vtt`;
    if (!fs.existsSync(transcriptPath)) {
      console.error(`${video.chapter}: transcript missing for ${video.id}`);
      missing += 1;
      continue;
    }
    const cues = parseVtt(fs.readFileSync(transcriptPath, 'utf8'));
    if (!cues.length) {
      console.error(`${video.chapter}: transcript for ${video.id} has no cues`);
      missing += 1;
      continue;
    }
    const duration = cues[cues.length - 1].start;
    for (const lesson of video.lessons) {
      const end = Math.min(lesson.end || duration, duration + 60);
      const selected = cues.filter((cue) => cue.start >= lesson.start && cue.start < end);
      if (!selected.length) {
        console.error(`${video.chapter}--${lesson.slug}: no transcript cues between ${lesson.start}s and ${end}s`);
        missing += 1;
        continue;
      }
      const body = [
        `> **Lesson video**`,
        `>`,
        `> [${video.order}. ${video.titleEn}](https://www.youtube.com/watch?v=${video.id}&t=${lesson.start}s)`,
        `> — from ${stamp(lesson.start)} to ${stamp(end)} of the recording.`,
        ``,
        ...paragraphs(selected),
        ``,
      ].join('\n');
      const page = [
        '---',
        `title: ${JSON.stringify(lesson.titleEn)}`,
        'lang: en',
        `chapter: ${video.chapter}`,
        `slug: ${lesson.slug}`,
        `order: ${globalOrder}`,
        `source: ${JSON.stringify(`https://www.youtube.com/watch?v=${video.id}&t=${lesson.start}s`)}`,
        '---',
        '',
        body,
      ].join('\n');
      fs.writeFileSync(`${source}/${video.chapter}--${lesson.slug}.md`, page);
      written += 1;
      globalOrder += 1;
    }
    console.log(`${video.chapter}: ${video.lessons.length} lessons staged from ${cues.length} cues (${stamp(duration)})`);
  }

  console.log(`staged pages: ${written}`);
  if (missing) {
    console.error(`missing: ${missing}`);
    process.exit(1);
  }
};

main();
