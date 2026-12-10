/** Stage the Tasker playlist as one English page per video chapter.
 *
 * Reads the committed transcript `content-src/go-tasker/source.<part>.en.vtt`
 * and the chapter starts in `content-src/go-tasker/manifest.json`, and writes
 *   content-src/go-tasker/<part>--<slug>.md
 * for every chapter: the chapter's own transcript window, stamped with [MM:SS],
 * plus a link to the moment the chapter starts on YouTube.
 *
 * Nothing here touches the network: the transcript is in the repository so the
 * staging step stays reproducible.
 *
 * Usage: `node scripts/import-go-tasker.mjs [--part part1]`
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BOOK_ID, courseManifest, sourceDirectory } from './lib/go-tasker.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = sourceDirectory(root);
const args = process.argv.slice(2);
const partIndex = args.indexOf('--part');
const onlyPart = partIndex === -1 ? null : args[partIndex + 1];

/** Parse a WebVTT file into cues. */
const parseVtt = (text) => {
  const cues = [];
  const blocks = text.replace(/\r\n/g, '\n').split(/\n\s*\n/);
  for (const block of blocks) {
    const lines = block.trim().split('\n');
    const headerIndex = lines.findIndex((line) => /\d{2}:\d{2}:\d{2}\.\d{3}\s*-->/.test(line));
    if (headerIndex === -1) continue;
    const match = lines[headerIndex].match(/^(\d{2}):(\d{2}):(\d{2})\.\d{3}\s*-->/);
    if (!match) continue;
    const start = Number(match[1]) * 3600 + Number(match[2]) * 60 + Number(match[3]);
    const text = lines.slice(headerIndex + 1).join(' ').replace(/\s+/g, ' ').trim();
    if (text) cues.push({ start, text });
  }
  return cues;
};

const stamp = (seconds) => {
  const minutes = Math.floor(seconds / 60);
  return `${String(minutes).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
};

const manifest = courseManifest(root);
let written = 0;

for (const video of manifest.videos) {
  if (onlyPart && video.key !== onlyPart) continue;
  const vttPath = `${source}/source.${video.key}.en.vtt`;
  if (!fs.existsSync(vttPath)) {
    console.warn(`missing transcript: ${path.relative(root, vttPath)}`);
    continue;
  }
  const cues = parseVtt(fs.readFileSync(vttPath, 'utf8'));
  if (!cues.length) {
    console.warn(`no cues parsed from ${video.key}`);
    continue;
  }

  video.chapters.forEach((chapter, index) => {
    const next = video.chapters[index + 1];
    const end = next ? next.start : video.durationSeconds;
    const window = cues.filter((cue) => cue.start >= chapter.start && cue.start < end);
    const transcript = window.map((cue) => `[${stamp(cue.start)}] ${cue.text}`).join('\n\n');
    const front = [
      '---',
      `title: ${JSON.stringify(chapter.title)}`,
      'lang: en',
      `chapter: ${video.key}`,
      `slug: ${chapter.slug}`,
      `order: ${index}`,
      `source: ${JSON.stringify(`https://www.youtube.com/watch?v=${video.videoId}&t=${chapter.start}s`)}`,
      '---',
      '',
      `> **Chapter source**`,
      `>`,
      `> Video: [${video.title}](https://www.youtube.com/watch?v=${video.videoId}&t=${chapter.start}s)`,
      `> Code: [${manifest.repo.replace('https://', '')}](${manifest.repo})`,
      '',
      transcript,
      '',
    ].join('\n');

    fs.writeFileSync(`${source}/${video.key}--${chapter.slug}.md`, front);
    written += 1;
  });
}

console.log(`import-go-tasker: staged ${written} chapter page(s)`);
void BOOK_ID;
