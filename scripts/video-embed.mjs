#!/usr/bin/env node
/**
 * Put one finished lesson video into the repo, on the lesson page that owns it.
 *
 *   node scripts/video-embed.mjs \
 *     --book sicp --chapter c1-building-abstractions-with-procedures --slug 1-1 \
 *     --mp4 /tmp/video/web/1-1-elements-v2.mp4 \
 *     --poster /tmp/video/web/poster.jpg \
 *     --vtt /tmp/video/web/1-1-elements-v2.ar.vtt \
 *     --label "الفيديو الأول · عناصر البرمجة" --duration 5:05
 *
 * What it does, in order, and why in this order:
 *
 *   1. Checks the lesson exists in content/library.json, by chapter key and
 *      section slug. A video on the wrong page is worse than a missing video,
 *      so a typo stops here instead of shipping.
 *   2. Checks the size budget before copying a byte.
 *   3. Copies the mp4, poster and captions into static/media/<book>/, which is
 *      where the site already keeps the SICP overview and what GitHub Pages
 *      serves directly.
 *   4. Records the entry in src/lib/video-map.json, keyed by the lesson's URL
 *      path, exactly like src/lib/quiz-map.json keys quizzes. The lesson page
 *      reads that map, so the embed appears without touching markdown.
 *
 * Idempotent: the same inputs produce the same files and the same entry, and a
 * second run with nothing changed writes nothing at all (so `git status` stays
 * clean). Re-running with a new mp4 replaces that lesson's video in place and
 * leaves every other lesson alone.
 *
 * --dry-run prints the plan and the entry it would write, and touches nothing.
 * --remove unpublishes: drops the entry and deletes that lesson's three files.
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync, unlinkSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';

export const MAP_PATH = 'src/lib/video-map.json';
export const MEDIA_ROOT = 'static/media';
/** One file, one lesson: keep it well under what a phone can stream quickly. */
export const PER_FILE_REPORT_BYTES = 10_000_000;
export const MAX_POSTER_BYTES = 400_000;
/** The whole library's videos together, against a 1 GB Pages site. */
export const VIDEO_BUDGET_BYTES = 850_000_000;

const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const value = (name) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? undefined : args[i + 1];
};

const die = (message, code = 1) => {
  console.error(message);
  process.exit(code);
};
const mb = (bytes) => `${(bytes / 1e6).toFixed(2)} MB`;
const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'));
const sha256 = (path) => createHash('sha256').update(readFileSync(path)).digest('hex');

/**
 * Fetch a release asset and refuse unless it serves what we were told it holds.
 *
 * A map entry is a promise that a page plays a video. If the asset is not there
 * yet, the promise is broken in a way no gate can see: the build is clean, the
 * page renders, and the player sits on nothing. So the URL is checked here,
 * before a single byte of the map is touched, and a 404, a short body or a
 * different hash stops the run.
 */
async function verifyRemoteAsset(url, bytes, sha) {
  let res;
  try {
    res = await fetch(url, { redirect: 'follow' });
  } catch (err) {
    die(`${url} could not be fetched (${err.message}); nothing written.`);
  }
  if (res.status !== 200) {
    die(`${url} answers ${res.status}${res.status === 404 ? ' (not uploaded yet, or the name is wrong)' : ''}; nothing written.\n`
      + 'Probe again once the uploader says it is up; an entry that points at nothing is worse than no entry.');
  }
  const body = Buffer.from(await res.arrayBuffer());
  const got = createHash('sha256').update(body).digest('hex');
  if (bytes && body.length !== bytes) {
    die(`${url} served ${body.length} bytes, not the ${bytes} we were told; nothing written.`);
  }
  if (sha && got !== sha.toLowerCase()) {
    die(`${url} hashes to ${got}, not the ${sha} we were told; nothing written.\n`
      + 'The upload may still be in flight, or this is a different build than the one quoted.');
  }
  return { bytes: body.length, sha256: got };
}

function findLesson(bookId, chapterKey, slug) {
  // The site renders from the generated manifest, not from content/library.json
  // (which holds the books but no chapters). Checking the manifest is checking
  // the page that will actually exist.
  const manifest = readJson('src/lib/generated/manifest.json');
  const book = (manifest.books || []).find((b) => b.id === bookId);
  if (!book) {
    die(`no book "${bookId}" in src/lib/generated/manifest.json. Books: ${(manifest.books || []).map((b) => b.id).join(', ')}`);
  }
  const sections = (manifest.sections || []).filter((item) => item.book === bookId);
  if (!sections.length) die(`"${bookId}" has no lesson pages; it is a link-out book, not a course`);
  const chapters = [...new Set(sections.map((item) => item.chapter))];
  if (!chapters.includes(chapterKey)) {
    die(`no chapter "${chapterKey}" in ${bookId}. Chapters: ${chapters.join(', ')}`);
  }
  const section = sections.find((item) => item.chapter === chapterKey && item.slug === slug);
  if (!section) {
    die(`no section "${slug}" in ${bookId}/${chapterKey}. Sections: ${sections.filter((i) => i.chapter === chapterKey).map((i) => i.slug).join(', ')}`);
  }
  return { book, section };
}

function mediaBytes(exclude = []) {
  const library = readJson(MAP_PATH);
  let total = 0;
  for (const entry of Object.values(library.videos || {})) {
    for (const key of ['src', 'poster', 'captions']) {
      const rel = entry[key];
      if (!rel) continue;
      const path = join('static', rel.replace(/^\//, ''));
      if (exclude.includes(path)) continue;
      if (existsSync(path)) total += statSync(path).size;
    }
  }
  return total;
}

function main() {
  return mainAsync();
}

async function mainAsync() {
  const bookId = value('book');
  const chapterKey = value('chapter');
  const slug = value('slug');
  if (!bookId || !chapterKey || !slug) {
    die('usage: node scripts/video-embed.mjs --book <book> --chapter <chapter> --slug <slug> [--mp4 <file> | --src-url <url>] [--bytes <n>] [--sha <hex>] [--poster <jpg>] [--vtt <vtt>] [--label <text>] [--duration <m:ss>] [--note <text>] [--dry-run] [--remove]');
  }

  const { section } = findLesson(bookId, chapterKey, slug);
  const map = readJson(MAP_PATH);
  map.videos ||= {};
  const pagePath = `/book/${bookId}/${chapterKey}/${slug}/`;
  const stem = `${chapterKey}--${slug}`;
  const targets = {
    src: `/${MEDIA_ROOT.replace(/^static\//, '')}/${bookId}/${stem}.mp4`,
    poster: `/${MEDIA_ROOT.replace(/^static\//, '')}/${bookId}/${stem}-poster.jpg`,
    captions: `/${MEDIA_ROOT.replace(/^static\//, '')}/${bookId}/${stem}.ar.vtt`,
  };

  if (flag('remove')) {
    const existing = map.videos[pagePath];
    if (!existing) {
      console.log(`${pagePath} has no video; nothing to remove`);
      return;
    }
    for (const key of ['src', 'poster', 'captions']) {
      const path = join('static', String(existing[key]).replace(/^\//, ''));
      if (existsSync(path)) {
        if (!flag('dry-run')) unlinkSync(path);
        console.log(`${flag('dry-run') ? 'would delete' : 'deleted'} ${path}`);
      }
    }
    delete map.videos[pagePath];
    if (!flag('dry-run')) writeMap(map);
    console.log(`${flag('dry-run') ? 'would drop' : 'dropped'} the entry for ${pagePath}`);
    return;
  }

  // A lesson can be hosted off the site (archive.org): --src-url records the
  // absolute URL and nothing is copied, so the repo holds only the poster and
  // the captions. --mp4 stays the in-repo form.
  const srcUrl = value('src-url');
  if (srcUrl && !/^https?:\/\//i.test(srcUrl)) die(`--src-url must be an absolute http(s) URL: ${srcUrl}`);
  const declaredBytes = Number(value('bytes') || 0);
  const declaredSha = (value('sha') || '').toLowerCase();
  if (srcUrl && (!declaredBytes || !declaredSha)) {
    die('--src-url needs --bytes and --sha: this tool fetches the asset and refuses to record a URL it could not verify.\n'
      + 'A page that plays a missing or different file is worse than a page with no video.');
  }
  const mp4 = value('mp4');
  if (!srcUrl && (!mp4 || !existsSync(mp4))) die(`--mp4 or --src-url is required (--mp4 must exist; got ${mp4})`);
  if (mp4 && !existsSync(mp4)) die(`--mp4 does not exist: ${mp4}`);
  const poster = value('poster');
  const vtt = value('vtt');
  if (poster && !existsSync(poster)) die(`--poster does not exist: ${poster}`);
  if (vtt && !existsSync(vtt)) die(`--vtt does not exist: ${vtt}`);

  // Before anything is copied or recorded: the asset has to serve, at the size
  // and hash we were told, or there is nothing to wire.
  let verified = null;
  if (srcUrl) {
    verified = await verifyRemoteAsset(srcUrl, declaredBytes, declaredSha);
    console.log(`verified ${srcUrl}: 200, ${verified.bytes} bytes, sha ${verified.sha256.slice(0, 12)}`);
  }

  const mp4Bytes = srcUrl ? Number(value('bytes') || 0) : statSync(mp4).size;
  if (!srcUrl && mp4Bytes > PER_FILE_REPORT_BYTES) {
    console.warn(`${mp4} is ${mb(mp4Bytes)}, over the ${mb(PER_FILE_REPORT_BYTES)} line we used to cap at: publishing it anyway, quality leads.\n`
      + 'This used to be a hard cap. It is reported so the total stays honest, not refused.');
  }
  if (poster && statSync(poster).size > MAX_POSTER_BYTES) {
    die(`${poster} is ${mb(statSync(poster).size)}, over the ${mb(MAX_POSTER_BYTES)} poster cap`);
  }

  const files = {
    src: srcUrl ? null : [mp4, targets.src],
    poster: poster && [poster, targets.poster],
    captions: vtt && [vtt, targets.captions],
  };
  const written = [];
  const replacing = new Set(Object.values(files).filter(Boolean).map(([, to]) => join('static', to.replace(/^\//, ''))));
  const projected = mediaBytes([...replacing]) + (srcUrl ? 0 : mp4Bytes)
    + (poster ? statSync(poster).size : 0) + (vtt ? statSync(vtt).size : 0);
  if (projected > VIDEO_BUDGET_BYTES) {
    die(`this video would take the library to ${mb(projected)}, over the ${mb(VIDEO_BUDGET_BYTES)} budget.\n`
      + 'Either shrink the encodes or raise VIDEO_BUDGET_BYTES in this script and check-deploy-size on purpose.');
  }

  const entry = {
    label: value('label') || section.title,
    src: srcUrl || targets.src,
    ...(poster ? { poster: targets.poster } : {}),
    ...(vtt ? { captions: targets.captions } : {}),
    ...(value('duration') ? { duration: value('duration') } : {}),
    ...(value('note') ? { note: value('note') } : {}),
    bytes: mp4Bytes,
    sha256: srcUrl ? (value('sha') || undefined) : sha256(mp4),
    added: new Date().toISOString().slice(0, 10),
  };

  for (const [key, pair] of Object.entries(files)) {
    if (!pair) continue;
    const [from, to] = pair;
    const dest = join('static', to.replace(/^\//, ''));
    mkdirSync(dirname(dest), { recursive: true });
    if (existsSync(dest) && sha256(dest) === sha256(from)) {
      console.log(`unchanged ${dest}`);
      continue;
    }
    if (flag('dry-run')) {
      console.log(`would copy ${from} -> ${dest}`);
    } else {
      copyFileSync(from, dest);
      console.log(`copied ${from} -> ${dest}`);
    }
    written.push(dest);
  }

  const before = map.videos[pagePath];
  const same = before && JSON.stringify({ ...before, added: undefined }) === JSON.stringify({ ...entry, added: undefined });
  if (same) {
    console.log(`unchanged entry for ${pagePath}`);
  } else {
    map.videos[pagePath] = entry;
    if (flag('dry-run')) {
      console.log(`would record ${pagePath} -> ${JSON.stringify(entry, null, 2)}`);
    } else {
      writeMap(map);
      console.log(`recorded ${pagePath} in ${MAP_PATH}`);
    }
  }

  const total = mediaBytes();
  console.log(`\n${pagePath}`);
  console.log(`  video  ${entry.src}  ${mb(entry.bytes)}  ${entry.sha256 ? entry.sha256.slice(0, 12) : '(sha not recorded)'}`);
  if (entry.poster) console.log(`  poster ${entry.poster}`);
  if (entry.captions) console.log(`  subs   ${entry.captions}`);
  if (srcUrl) console.log(`  hosted off-site: ${srcUrl} (nothing copied, poster and captions stay local)`);
  console.log(`  media budget: ${mb(total)} of ${mb(VIDEO_BUDGET_BYTES)}`);
  if (flag('dry-run')) console.log('\n(dry run: nothing written)');
  if (written.length) console.log(`\nfiles to commit: ${written.join(' ')} ${MAP_PATH}`);
}

function writeMap(map) {
  const sorted = Object.fromEntries(Object.entries(map.videos).sort(([a], [b]) => a.localeCompare(b, 'en')));
  const body = { ...map, videos: sorted };
  writeFileSync(MAP_PATH, JSON.stringify(body, null, 2) + '\n');
}

main().catch((err) => die(err?.stack || String(err)));
