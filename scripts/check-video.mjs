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
 * And one list that is not a problem: closing cards whose target page has no
 * video yet. A card pointing at the next section is right before that section
 * ships, so this never fails the check; it exists so a card that has been
 * promising a video-less page for a week is a line someone can read.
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

  // Closing cards that point at a page with no video yet. Not a failure: the
  // page is real and the reader lands on a lesson rather than a 404. It is a
  // list so that a card one build behind disappears on its own, and a card
  // pointing at something never finished stays visible.
  const awaiting = [];
  const specWalk = (dir) => {
    if (!existsSync(dir)) return [];
    return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const path = join(dir, entry.name);
      return entry.isDirectory() ? specWalk(path) : path.endsWith('.json') ? [path] : [];
    });
  };
  const mapKeys = new Set(entries.map(([pagePath]) => pagePath));
  const specs = [];
  for (const specPath of specWalk('video/specs')) {
    try {
      specs.push({ path: specPath, spec: JSON.parse(readFileSync(specPath, 'utf8')) });
    } catch {
      // an unreadable spec is check_spec's business, not this list's
    }
  }
  // A page with a spec is a queue; a page with neither is a promise nobody has
  // started. The spec names the content file it came from, and a page path maps
  // back to one: /book/<book>/<chapter>/<slug>/ is content/<book>/<chapter>--<slug>.md.
  // A spec names the page it serves, and the set is used to answer "does this page
  // have a spec". It is the raw field: the content-src/ shim that used to rewrite a
  // source path into a content path is gone, because it let a spec claim a page while
  // naming the file the page was generated from rather than the page (main, 16 Dec).
  const specPages = new Set(specs.map(({ spec }) => String(spec.provenance?.page || '').trim()));
  for (const { path: specPath, spec } of specs) {
    for (const scene of spec.scenes || []) {
      const url = String(scene.url || '').trim();
      if (!url.startsWith('/')) continue;
      const target = url.endsWith('/') ? url : `${url}/`;
      if (mapKeys.has(target)) continue;
      const from = String(spec.id || '').split('/')[0];
      const parts = target.split('/').filter(Boolean);
      const to = parts[0] === 'book' ? parts[1] : '?';
      const contentPath = parts.length === 4 && parts[0] === 'book'
        ? `content/${parts[1]}/${parts[2]}--${parts[3]}.md` : '';
      awaiting.push({
        spec: spec.id || specPath,
        target,
        sameBook: from === to,
        hasSpec: specPages.has(contentPath),
      });
    }
  }

  // Every closing card's destination, resolved against the build instead of
  // pattern-matched. main, 14 Dec: a destination is wrong when it does not
  // resolve, not when it looks odd. /book/sql-mystery/index/index/ is that
  // book's real URL because its only chapter is literally named index, and a
  // rule about repeated segments called a correct card wrong. So this asks the
  // build's own page set, prints the destinations that do not resolve, and
  // judges nothing else: a path the build does not carry is a line for a person
  // to read, not a rule invented here.
  const builtPages = new Set();
  const builtBooks = new Set();
  let resolved = false;
  try {
    const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
    for (const section of manifest.sections || []) {
      builtPages.add(`${section.book}/${section.chapter}/${section.slug}`);
    }
    for (const book of manifest.books || []) builtBooks.add(book.id);
    resolved = builtPages.size > 0;
  } catch {
    resolved = false;
  }
  const unresolved = [];
  if (resolved) {
    for (const { path: specPath, spec } of specs) {
      for (const scene of spec.scenes || []) {
        if (scene.template !== 'closing') continue;
        const raw = String(scene.url || '').trim();
        if (!raw.startsWith('/')) continue;
        const url = raw.endsWith('/') ? raw : `${raw}/`;
        const parts = url.split('/').filter(Boolean);
        let ok = false;
        if (parts[0] === 'book' && parts.length === 4) {
          ok = builtPages.has(`${parts[1]}/${parts[2]}/${parts[3]}`);
        } else if (parts[0] === 'book' && parts.length === 2) {
          ok = builtBooks.has(parts[1]);
        }
        if (!ok) {
          unresolved.push({ spec: spec.id || specPath, scene: scene.id || '?', target: raw });
        }
      }
    }
  }

  // Every page that serves a video and has no spec belongs on the shared list.
  // The list's own header promises this check; without it the file is a false
  // green, and a page nobody has planned a spec for disappears from view.
  //
  // "Has a spec" cannot be an equality on a content path: books name their
  // sources differently. use-the-index-luke writes sql-anatomy-slow-indexes.md
  // for the page whose slug is sql-anatomy-slow-indexes and chapter is empty,
  // ostep points at content-src/ostep/xml/cpu-api.xml, and the hono specs say
  // content-src/ where the newer ones say content/. So a spec covers a page when
  // its own source file name is one of the names that page could have: the
  // chapter and slug joined, the slug with an index suffix, or the slug alone.
  const withoutSpecsPath = 'video/rows-without-specs.tsv';
  const listed = new Set();
  if (existsSync(withoutSpecsPath)) {
    for (const line of readFileSync(withoutSpecsPath, 'utf8').split('\n')) {
      const entry = line.trim();
      if (!entry || entry.startsWith('#')) continue;
      listed.add(entry.endsWith('/') ? entry : `${entry}/`);
    }
  }
  // ONE PREDICATE, shared with scripts/video/check_rows_have_specs.py. A spec claims a
  // page by the basename of the file its provenance.page names, and only when that file
  // exists on main. Matching by spec id and by spec file stem is gone on the Python side
  // and is not reintroduced here: one spec, one named file. A bare "index" basename is a
  // hard error and matches nothing, because it would claim every --index page in the book
  // at once. The two checkers must answer "is this page covered" identically or a page is
  // ordered onto the shared list by one and off it by the other. (main, 14 Dec 21:03)
  // TWO KINDS OF EVIDENCE, and only two (main, 16 Dec 18:12). A spec names either the
  // content file the page is built from, or the page key the manifest lists. The second
  // is for books whose pages are generated rather than written - go-tour's come from
  // src/lib/tour/translations/*.json, so there is no content file to name. The key is
  // <book>/<chapter>/<slug>, not the /book/.../ path, because a basename of "index"
  // would claim every index page in the book at once. This is the same rule as
  // scripts/video/check_rows_have_specs.py; the two must answer "is this page covered"
  // identically or a page is ordered onto the shared list by one and off it by the other.
  const specStems = new Set();
  const specPageKeys = new Set();
  for (const { path: specPath, spec } of specs) {
    const raw = String(spec.provenance?.page || '').trim();
    if (!raw.startsWith('content/') && !raw.startsWith('content-src/') && !raw.startsWith('src/')
        && /^[^/]+\/[^/]+\/[^/]+$/.test(raw)) {
      specPageKeys.add(raw);
      continue;
    }
    const name = raw.split('/').pop() || '';
    const stem = name.replace(/\.[a-z0-9]+$/i, '');
    if (!stem) continue;
    if (stem === 'index') {
      add('spec-names-index', specPath,
        `provenance.page names a bare index file (${raw}); name the real file, page--index.md style, because a basename of index matches nothing`);
      continue;
    }
    if (!raw.startsWith('content/') || !existsSync(raw)) continue;
    specStems.add(stem);
  }
  for (const [pagePath] of entries) {
    const parts = pagePath.split('/').filter(Boolean);
    if (parts.length !== 4 || parts[0] !== 'book') continue;
    const [, book, chapter, slug] = parts;
    if (specPageKeys.has(`${book}/${chapter}/${slug}`)) continue;
    // A bare "index" is not a name: it would match every spec whose source file
    // ends in --index. The index page of a chapter is named by its chapter.
    const stems = slug === 'index' ? [`${chapter}--index`, chapter] : [`${chapter}--${slug}`, slug];
    if (stems.some((stem) => specStems.has(stem))) continue;
    if (listed.has(pagePath)) continue;
    add('video-row-without-spec', pagePath,
      `no spec names this page's source and the page is not listed in ${withoutSpecsPath}`);
  }

  return { problems, warnings, awaiting, unresolved, resolved, entries: entries.length, bytes };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { problems, warnings, awaiting = [], unresolved = [], resolved = false, entries, bytes } = checkVideo();
  for (const warning of warnings) console.log(`note: ${warning}`);
  if (process.argv.includes('--json')) {
    console.log(JSON.stringify({ problems, awaiting, unresolved, resolved, entries, bytes, budget: VIDEO_BUDGET_BYTES }, null, 2));
  } else if (!problems.length) {
    console.log(`videos: ${entries} lesson video(s), ${mb(bytes)} of ${mb(VIDEO_BUDGET_BYTES)}`);
    if (awaiting.length) {
      // Most of these are the next section in the same book, which is the normal
      // shape while a book is half wired: the card points at a real lesson and the
      // video arrives later. The ones worth reading are cards that leave the book,
      // because there the promise is about a page nobody here is building.
      const same = awaiting.filter((item) => item.sameBook);
      const across = awaiting.filter((item) => !item.sameBook);
      const unstarted = awaiting.filter((item) => !item.hasSpec);
      console.log(`closing cards pointing at a page with no video yet: ${awaiting.length} `
        + `(${same.length} next section in the same book, ${across.length} into another book, `
        + `${unstarted.length} with no spec at all)`);
      // Only the cross-book cards get a line each: a card pointing at the next
      // section of its own book is the normal shape, and 46 lines of it would be
      // a wall nobody reads. --json carries every entry with its hasSpec flag.
      for (const item of across) console.log(`  ${item.spec} -> ${item.target}`);
      // Resolved, not pattern-matched: a destination the build does not carry is
      // printed for a person to read, and never fails the check on its own.
      if (!resolved) {
        console.log('closing destinations: the manifest is not in this checkout, so no destination could be resolved');
      } else {
        console.log(`closing destinations that do not resolve: ${unresolved.length}`);
        for (const item of unresolved) console.log(`  ${item.spec} ${item.scene} -> ${item.target}`);
      }
    }
  } else {
    for (const problem of problems) console.log(`${problem.kind}: ${problem.page} - ${problem.detail}`);
    console.log(`\n${problems.length} problem(s); ${entries} entries, ${mb(bytes)} of ${mb(VIDEO_BUDGET_BYTES)}`);
  }
  process.exit(problems.length ? 1 : 0);
}
