#!/usr/bin/env node
/**
 * Point integrated videos at URLs hosted off the site, and drop their mp4s.
 *
 *   node scripts/video-remote.mjs urls.tsv --dry-run   # default: print the plan
 *   node scripts/video-remote.mjs urls.tsv --apply     # rewrite, then delete the mp4s
 *
 * urls.tsv is one line per video, tab separated:
 *
 *   /book/<book>/<chapter>/<slug>/<TAB>https://archive.org/download/...
 *   book:<book slug><TAB>https://archive.org/download/...        (a book-level video)
 *
 * Optional third column: the sha256 the uploader reports, kept in the entry so
 * the map still says which bytes are behind the URL.
 *
 * A lesson entry's src becomes the URL; poster and captions stay local files and
 * are left alone. With --apply the old mp4 is deleted from static/media, which
 * is the point: the site stops publishing it. Nothing is deleted until the URL
 * for that entry is in the map.
 */
import { existsSync, readFileSync, statSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MAP_PATH = 'src/lib/video-map.json';
const LIBRARY_PATH = 'content/library.json';
const args = process.argv.slice(2);
const apply = args.includes('--apply');
const listPath = args.find((a) => !a.startsWith('--'));

if (!listPath || !existsSync(listPath)) {
  console.error('usage: node scripts/video-remote.mjs <urls.tsv> [--apply]');
  process.exit(1);
}
const readJson = (p) => JSON.parse(readFileSync(p, 'utf8'));
const writeJson = (p, value) => writeFileSync(p, `${JSON.stringify(value, null, 2)}\n`);
const mb = (b) => `${(b / 1e6).toFixed(2)} MB`;
const isUrl = (value) => /^https?:\/\//i.test(String(value || ''));

const map = readJson(MAP_PATH);
const library = readJson(LIBRARY_PATH);
map.videos ||= {};

const lines = readFileSync(listPath, 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
let rewired = 0;
let removed = 0;
let freed = 0;
const problems = [];

for (const line of lines) {
  const [key, url, sha] = line.split('\t');
  if (!key || !isUrl(url)) {
    problems.push(`not a page/book and an absolute URL: ${line}`);
    continue;
  }
  if (key.startsWith('book:')) {
    const slug = key.slice('book:'.length).trim();
    const book = (library.books || []).find((b) => b.slug === slug || b.id === slug || b.title === slug);
    if (!book) { problems.push(`no book "${slug}" in ${LIBRARY_PATH}`); continue; }
    if (!book.video) { problems.push(`book "${slug}" has no video block`); continue; }
    const old = book.video.src;
    book.video.src = url;
    if (sha) book.video.sha256 = sha;
    console.log(`book ${slug}: ${old} -> ${url}`);
    if (old && !isUrl(old)) {
      const path = join('static', old.replace(/^\//, ''));
      if (existsSync(path)) {
        const size = statSync(path).size;   // read it before the unlink, not after
        freed += size;
        removed += 1;
        if (apply) unlinkSync(path);
        console.log(`  ${apply ? 'deleted' : 'would delete'} ${path} (${mb(size)})`);
      }
    }
    rewired += 1;
    continue;
  }
  const entry = map.videos[key];
  if (!entry) { problems.push(`no entry for ${key}`); continue; }
  const old = entry.src;
  entry.src = url;
  if (sha) entry.sha256 = sha;
  console.log(`${key}: ${old} -> ${url}`);
  if (old && !isUrl(old)) {
    const path = join('static', old.replace(/^\//, ''));
    if (existsSync(path)) {
      const size = statSync(path).size;
      freed += size;
      removed += 1;
      if (apply) unlinkSync(path);
      console.log(`  ${apply ? 'deleted' : 'would delete'} ${path} (${mb(size)})`);
    }
  }
  rewired += 1;
}

if (apply && rewired) {
  writeJson(MAP_PATH, map);
  writeJson(LIBRARY_PATH, library);
}

console.log(`\n${rewired} rewired, ${removed} mp4(s) ${apply ? 'deleted' : 'would be deleted'}, ${mb(freed)} off the site`);
for (const p of problems) console.log(`problem: ${p}`);
if (!apply) console.log('(dry run: nothing written)');
process.exit(problems.length ? 1 : 0);
