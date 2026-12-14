#!/usr/bin/env node
/**
 * Every row names an archive object, and the item has to hold it.
 *
 *   node scripts/check-archive-objects.mjs
 *
 * check-video resolves a row's destination page and media_present checks the
 * files we hold, but neither asks whether the object a row points at exists in
 * the item. A row can therefore name an object that was never uploaded and
 * still pass every other gate; the page then serves the archive's not-found
 * page. This reads each item's metadata once and fails on any row naming an
 * object the item does not list.
 *
 * It also fails when an item's metadata cannot be read at all: a check that
 * silently passes when it could not look is how a missing object survives.
 */
import { readFileSync } from 'node:fs';

const MAP = 'src/lib/video-map.json';
const TIMEOUT_MS = 20_000;

const map = JSON.parse(readFileSync(MAP, 'utf8'));
const entries = Object.entries(map.videos || {});
if (!entries.length) {
  console.log('archive objects: no rows');
  process.exit(0);
}

// Group the rows by the item their src names.
const byItem = new Map();
for (const [page, entry] of entries) {
  const src = entry.src || '';
  const m = /^https?:\/\/archive\.org\/download\/([^/]+)\/(.+)$/.exec(src);
  if (!m) {
    // A row that serves a file from the repo is check-video's business, not this
    // check's: there is no item to look the object up in.
    byItem.set('(local media)', byItem.get('(local media)') || []);
    byItem.get('(local media)').push([page, src]);
    continue;
  }
  const [, item, object] = m;
  if (!byItem.has(item)) byItem.set(item, []);
  byItem.get(item).push([page, object]);
}

const problems = [];

for (const [item, rows] of byItem) {
  if (item === '(local media)') {
    console.log(`archive objects: ${rows.length} row(s) serve a repo file, not an archive object; not checked here`);
    continue;
  }
  let files;
  try {
    const res = await fetch(`https://archive.org/metadata/${item}`, {
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    files = new Set((data.files || []).map((f) => f.name));
  } catch (err) {
    problems.push(`archive-metadata-unavailable: ${item} - could not read the item's metadata (${err.message}); every row pointing at it is unchecked`);
    continue;
  }
  for (const [page, object] of rows) {
    if (!files.has(object)) {
      problems.push(`archive-object-missing: ${page} - ${item}/${object} is not in the item`);
    }
  }
  console.log(`archive objects: ${item} holds ${files.size} files, ${rows.length} row(s) checked`);
}

if (problems.length) {
  for (const p of problems) console.log(p);
  console.log(`${problems.length} problem(s); ${entries.length} rows, ${byItem.size} item(s)`);
  process.exit(1);
}
console.log(`archive objects: ${entries.length} row(s), every named object is in its item`);
