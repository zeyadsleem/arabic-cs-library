#!/usr/bin/env node
/**
 * The repo side of one-video-per-course: joins and size, checked before a build.
 *
 *   node scripts/check-video.mjs            # fail with a list of problems
 *   node scripts/check-video.mjs --json     # same, for a script
 *
 * What it refuses:
 *
 *   video-map-bad-page     an entry whose /book/<book>/<chapter>/<slug>/ has no
 *                          lesson in content/library.json (a video on a page
 *                          that does not exist is invisible, and one on the
 *                          wrong page is worse)
 *   video-map-missing-file an entry naming an mp4, poster or captions file that
 *                          is not on disk under static/
 *   (a video over 10 MB is printed as a note, not a problem: quality leads and
 *    the number we watch is the total)
 *   video-budget           all of them together over the library budget
 *   video-file-orphan      a file in static/media/<book>/ that no entry names
 *                          (a re-encode that renamed the lesson leaves these)
 *
 * The caps live here so the number in the README and the number CI enforces are
 * the same number.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

export const PER_FILE_REPORT_BYTES = 10_000_000;
export const MAX_POSTER_BYTES = 400_000;
// Above this the videos move to archive.org streaming and the site keeps the
// player pointed at it; the threshold is in the video README with the plan.
export const VIDEO_BUDGET_BYTES = 850_000_000;
export const MEDIA_ROOT = 'static/media';

const mb = (bytes) => `${(bytes / 1e6).toFixed(2)} MB`;

export function checkVideo({ mapPath = 'src/lib/video-map.json', manifestPath = 'src/lib/generated/manifest.json' } = {}) {
  const problems = [];
  const warnings = [];
  const add = (kind, page, detail) => problems.push({ kind, page, detail });

  if (!existsSync(mapPath)) return { problems, entries: 0, bytes: 0 };
  const map = JSON.parse(readFileSync(mapPath, 'utf8'));
  const entries = Object.entries(map.videos || {});
  if (!entries.length) return { problems, entries: 0, bytes: 0 };

  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  const pages = new Set((manifest.sections || []).map((s) => `/book/${s.book}/${s.chapter}/${s.slug}/`));
  const referenced = new Set();
  let bytes = 0;

  for (const [pagePath, entry] of entries) {
    const match = /^\/book\/([^/]+)\/([^/]+)\/([^/]+)\/$/.exec(pagePath);
    if (!match) {
      add('video-map-bad-page', pagePath, 'key is not /book/<book>/<chapter>/<slug>/');
      continue;
    }
    const [, bookId, chapterKey, slug] = match;
    if (!pages.has(pagePath)) {
      add('video-map-bad-page', pagePath, `no such lesson in src/lib/generated/manifest.json (${bookId}/${chapterKey}/${slug})`);
    }
    if (!entry.src) add('video-map-missing-file', pagePath, 'entry has no src');
    for (const key of ['src', 'poster', 'captions']) {
      const rel = entry[key];
      if (!rel) continue;
      // A video hosted off the site (archive.org) is not a file we can weigh.
      if (key === 'src' && /^(?:[a-z][a-z0-9+.-]*:)?\/\//i.test(rel)) continue;
      const path = join('static', rel.replace(/^\//, ''));
      referenced.add(path);
      if (!existsSync(path)) {
        add('video-map-missing-file', pagePath, `${key} -> ${path} does not exist`);
        continue;
      }
      const size = statSync(path).size;
      bytes += size;
      if (key === 'poster') {
        if (size > MAX_POSTER_BYTES) add('poster-too-big', pagePath, `${key} is ${mb(size)}, cap ${mb(MAX_POSTER_BYTES)}: ${path}`);
      } else if (key === 'src' && size > PER_FILE_REPORT_BYTES) {
        warnings.push(`${pagePath} ${key} is ${mb(size)}: reported, not refused`);
      }
    }
  }

  if (bytes > VIDEO_BUDGET_BYTES) {
    add('video-budget', '(all)', `${mb(bytes)} of media against a ${mb(VIDEO_BUDGET_BYTES)} budget`);
  }

  // A book-level video (the SICP overview) lives in content/library.json, not in
  // the map, and its files are just as legitimate: count them as referenced.
  const library = JSON.parse(readFileSync('content/library.json', 'utf8'));
  for (const book of library.books || []) {
    for (const key of ['src', 'poster', 'captions']) {
      const rel = book.video?.[key];
      if (rel) referenced.add(join('static', rel.replace(/^\//, '')));
    }
  }

  // Files nobody references: the residue of a renamed lesson or a deleted entry.
  const walk = (dir) => {
    if (!existsSync(dir)) return [];
    return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const path = join(dir, entry.name);
      return entry.isDirectory() ? walk(path) : [path];
    });
  };
  for (const path of walk(MEDIA_ROOT)) {
    if (!referenced.has(path)) add('video-file-orphan', '(files)', `${path} is not named by any entry`);
  }

  return { problems, warnings, entries: entries.length, bytes };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { problems, warnings, entries, bytes } = checkVideo();
  for (const warning of warnings) console.log(`note: ${warning}`);
  if (process.argv.includes('--json')) {
    console.log(JSON.stringify({ problems, entries, bytes, budget: VIDEO_BUDGET_BYTES }, null, 2));
  } else if (!problems.length) {
    console.log(`videos: ${entries} lesson video(s), ${mb(bytes)} of ${mb(VIDEO_BUDGET_BYTES)}`);
  } else {
    for (const problem of problems) console.log(`${problem.kind}: ${problem.page} - ${problem.detail}`);
    console.log(`\n${problems.length} problem(s); ${entries} entries, ${mb(bytes)} of ${mb(VIDEO_BUDGET_BYTES)}`);
  }
  process.exit(problems.length ? 1 : 0);
}
