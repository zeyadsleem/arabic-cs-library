/** Rules for the "Backend from First Principles" course book.
 *
 * The book is built from a YouTube playlist (Sriniously). One video is one
 * chapter of the book; a video is split into lessons at its own chapter
 * markers, and every lesson is an authored Arabic explanation, not a
 * transcript translation.
 *
 * Sources of truth, all committed:
 *   content-src/backend-first-principles/plan.json           the course plan (videos + lesson ranges)
 *   content-src/backend-first-principles/transcripts/*.vtt   the committed English transcript per video
 *   content-src/backend-first-principles/<chapter>--<slug>.md           staged English page per lesson (generated)
 *   content-src/backend-first-principles-translations/<chapter>--<slug>.md  authored Arabic lesson
 */
import fs from 'node:fs';
import {
  ARABIC_LETTER,
  arabicLetterRatio,
  codeFences,
  leakedText,
  linkTargets,
  longestLatinRun,
  readTranslation,
  stagedPages,
  untranslatedLines,
  withoutCodeFences,
  withoutDestinations,
} from './translation-rules.mjs';

export {
  ARABIC_LETTER,
  arabicLetterRatio,
  codeFences,
  leakedText,
  linkTargets,
  longestLatinRun,
  readTranslation,
  stagedPages,
  untranslatedLines,
  withoutCodeFences,
  withoutDestinations,
};

export const BOOK_ID = 'backend-first-principles';
export const SOURCE_DIRECTORY = (root) => `${root}/content-src/${BOOK_ID}`;
export const TRANSLATIONS_DIRECTORY = (root) => `${root}/content-src/${BOOK_ID}-translations`;
export const IMAGES_DIRECTORY = (root) => `${root}/static/images/${BOOK_ID}`;
export const REFERENCES_HEADING = 'المراجع';
export const LESSON_CODE_LANGUAGES = new Set(['go', 'bash', 'sh', 'http', 'json', 'yaml', 'sql', 'text', 'ini', 'nginx', 'js', 'ts', 'html', 'toml', 'dockerfile']);
export const ARABIC_RATIO_FLOOR = 0.7;

/** Reference list only.
 *
 * The course rule is now English-led prose: the English term carries the
 * sentence and the Arabic gloss appears once at first mention, so a word
 * allowlist can no longer be the gate (it grows toward every English word and
 * each chapter needs a new batch). The check that replaced it is
 * `latinOnlyProse` below: a line with Latin words and no Arabic at all. This
 * list is kept so a reviewer can see which terms the course treats as
 * standard, but nothing fails on a Latin word inside an Arabic sentence.
 */
const ALLOWED_LATIN = new Set(`
http https http1 http2 http3 tcp udp ip dns tls ssl sni alpn url urls uri uris api apis rest restful
json xml html css yaml go golang goroutine goroutines postgres postgresql redis elasticsearch kibana
docker kubernetes k8s ci cd crud jwt oauth oauth2 cors csrf xss sql mdn rfc ietf w3c openapi swagger
webhook webhooks grpc protobuf graphql websocket websockets sse nginx linux unix heroku saas aws s3 cdn
ram cpu io gpu id uuid env dotenv smtp imap pop3 etag cache caching cookie cookies session sessions
token tokens header headers payload payloads endpoint endpoints route routes router routing middleware
middlewares handler handlers controller controllers service services repository repositories dto dtos
bll orm migration migrations schema schemas index indexes query queries join joins transaction
transactions queue queues worker workers cron job jobs log logs logging metric metrics trace traces
tracing health status timeout timeouts retry retries backoff circuit breaker load balancer proxy
reverse server client servers clients backend frontend browser browsers request requests response
responses body bodies mime utf ascii base64 gzip brotli deflate chunked multipart formdata keepalive
idempotent idempotency options get post put patch delete head connect postman curl burp chrome firefox
devtools vscode github git dockerfile compose procfile twelve factor openapi pagination cursor offset
filter filters sort version versions versioning rate limit limits throttle sharding replica replicas
cluster clustering blob bucket buckets object objects storage upload uploads stream streaming buffer
buffers socket sockets poll polling long event events pubsub kafka rabbitmq sqs elastic search
fulltext inverted shard shards byte bytes bit bits ttl lru memory disk thread threads process
processes async sync blocking nonblocking iops latency throughput concurrency parallelism benchmark
profiling pprof mock mocks tdd coverage test tests testing fixture fixtures stub stubs pipeline
pipelines deploy deployment deployments rollback monolith microservice microservices mesh ingress pod
pods container containers vm vms ssh systemd stdout stderr signal signals sigterm sigint graceful
shutdown startup liveness readiness probe probes autoscaling horizontal vertical stateless stateful
sticky parity dev prod staging config configuration secret secrets vault environment variables
codebase backing disposability disposable build release run commit observability isolation
dependencies lockfile formation handle
manifest immutable immutability ledger state scale web loop pid file boot fast drain
streams tasks connection pool out
snowflake software erosion platform revision control monorepo
`.trim().split(/\s+/));

const titleWords = (title) =>
  String(title ?? '')
    .split(/[^\p{L}\p{N}'’-]+/u)
    .filter((word) => /^[A-Za-z][A-Za-z'’-]*$/.test(word))
    .map((word) => word.toLowerCase());

/** Latin words left inside Arabic sentences (prose drift). */
export const latinDrift = (markdown, extraAllowed = []) => {
  const allowed = new Set([...ALLOWED_LATIN, ...extraAllowed.map((word) => word.toLowerCase())]);
  const found = [];
  for (const line of withoutDestinations(withoutCodeFences(markdown)).split('\n')) {
    if (!ARABIC_LETTER.test(line)) continue;
    const words = line
      .split(/[^\p{L}\p{N}'’-]+/u)
      .filter((word) => /^[A-Za-z][A-Za-z'’-]*$/.test(word) && word.length >= 3 && !/[-_]/.test(word) && !/\d/.test(word));
    const offending = [...new Set(words.filter((word) => !allowed.has(word.toLowerCase())))];
    if (offending.length) found.push(`${offending.join(', ')} — ${line.trim().slice(0, 80)}`);
  }
  return found;
};

/** Lines that are Latin prose with no Arabic in them at all.
 *
 * Under English-led prose a single Latin term inside an Arabic sentence is the
 * norm, so the gate only fails a line that has real Latin words and no Arabic
 * letter anywhere in it: an untranslated sentence, not a term.
 * @param {string} markdown @returns {string[]}
 */
export const latinOnlyProse = (markdown) => {
  const found = [];
  for (const line of withoutCodeFences(withoutDestinations(markdown)).split('\n')) {
    const words = line
      .split(/[^\p{L}\p{N}'\u2019-]+/u)
      .filter((word) => /^[A-Za-z][A-Za-z'\u2019-]*$/.test(word) && word.length >= 3);
    if (words.length < 2) continue;
    if (ARABIC_LETTER.test(line)) continue;
    found.push(line.trim());
  }
  return found;
};

export const readPlan = (root) => JSON.parse(fs.readFileSync(`${SOURCE_DIRECTORY(root)}/plan.json`, 'utf8'));

export const allVideos = (root) => readPlan(root).videos;

export const videoById = (root, id) => allVideos(root).find((video) => video.id === id);

/** Every planned lesson with its video, in course order. */
export const plannedLessons = (root) => {
  const out = [];
  for (const video of allVideos(root)) {
    for (const [index, lesson] of video.lessons.entries()) {
      out.push({
        key: `${video.chapter}--${lesson.slug}`,
        chapter: video.chapter,
        slug: lesson.slug,
        order: out.length,
        indexInVideo: index,
        lesson,
        video,
      });
    }
  }
  return out;
};

export const lessonByKey = (root, key) => plannedLessons(root).find((entry) => entry.key === key);

export const pages = (root) => stagedPages(SOURCE_DIRECTORY(root));

const imagesIn = (markdown) => [...markdown.matchAll(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)];

/**
 * Compare one authored Arabic lesson against the rules of this book.
 * @param {string} key page key, `<chapter>--<slug>`
 * @param {{title: string, body: string}} translation
 * @param {{root: string, entry: object}} context
 * @returns {string[]} problems, empty when the page may be published
 */
export const validateLesson = (key, translation, { root, entry }) => {
  const problems = [];
  const body = translation.body;
  if (!body.trim()) return [`${key}: empty body`];

  if (!ARABIC_LETTER.test(translation.title)) problems.push(`${key}: title is not Arabic (${JSON.stringify(translation.title)})`);
  if (/\[\d{1,3}:\d{2}\]/.test(body)) problems.push(`${key}: still carries [MM:SS] transcript stamps`);
  if (/<iframe\b/i.test(body)) problems.push(`${key}: embeds an iframe instead of teaching the lesson`);
  if (/(?:التفريغ النصي|transcript)/i.test(body)) problems.push(`${key}: describes itself as a transcript`);

  const headings = [...body.matchAll(/^#{2,3}[ \t]+\S/gm)];
  if (headings.length < 2) problems.push(`${key}: needs at least two section headings, found ${headings.length}`);
  if (!body.split('\n').some((line) => /^#{2,4}[ \t]+/.test(line) && line.includes(REFERENCES_HEADING))) {
    problems.push(`${key}: missing a "${REFERENCES_HEADING}" section`);
  }

  const links = linkTargets(body);
  const videoUrl = `https://www.youtube.com/watch?v=${entry.video.id}`;
  if (!links.some((target) => target.startsWith(videoUrl))) problems.push(`${key}: references omit the lesson video (${videoUrl})`);
  const docs = entry.video.docs ?? [];
  if (docs.length && !links.some((target) => docs.some((doc) => target.startsWith(doc)))) {
    problems.push(`${key}: references omit an official source (${docs.join(' | ')})`);
  }

  const images = imagesIn(body);
  if (!images.length) problems.push(`${key}: carries no screenshot from the video`);
  for (const [, alt, destination] of images) {
    if (!alt.trim()) problems.push(`${key}: image ${destination} has no alt text`);
    if (!destination.startsWith(`/images/${BOOK_ID}/`)) {
      problems.push(`${key}: image ${destination} is not under /images/${BOOK_ID}/`);
    } else if (!fs.existsSync(`${root}/static${destination}`)) {
      problems.push(`${key}: image ${destination} does not exist`);
    }
  }

  if (entry.lesson.code) {
    const fences = codeFences(body).filter((fence) => fence.body.trim());
    if (!fences.length) problems.push(`${key}: this lesson must quote code from the video`);
    for (const fence of fences) {
      if (fence.lang && !LESSON_CODE_LANGUAGES.has(fence.lang)) problems.push(`${key}: unexpected code language "${fence.lang}"`);
    }
  }

  const ratio = arabicLetterRatio(body);
  if (ratio < ARABIC_RATIO_FLOOR) {
    problems.push(`${key}: only ${Math.round(ratio * 100)}% Arabic letters outside code — the text is still English`);
  }
  const latinRun = longestLatinRun(body);
  if (latinRun > 20) problems.push(`${key}: ${latinRun} Latin words in a row outside code`);
  for (const line of untranslatedLines(body)) problems.push(`${key}: untranslated line — ${line.slice(0, 80)}`);
  for (const leak of leakedText(body)) problems.push(`${key}: leaked text — ${leak}`);
  for (const line of latinOnlyProse(body)) problems.push(`${key}: Latin-only line — ${line.slice(0, 80)}`);

  return problems;
};
