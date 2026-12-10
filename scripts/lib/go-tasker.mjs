/** Shared rules for the Arabic course built from the Tasker YouTube playlist.
 *
 * The playlist is "Production Ready Task Management Backend in Go" by Sriniously:
 * four videos, each split into the chapters YouTube itself marks on the video.
 * One chapter is one lesson:
 *   content-src/go-tasker/source.partN.en.vtt      the committed transcript
 *   content-src/go-tasker/manifest.json            videos, ids, chapter starts
 *   content-src/go-tasker/partN--<slug>.md         the staged English page
 *   content-src/go-tasker-translations/partN--<slug>.md   the authored Arabic lesson
 *
 * A lesson is written from the chapter, not pasted from it: it explains what the
 * chapter builds and why, quotes code verbatim from the course repository
 * (`code.json`), and shows a frame captured from the video itself.
 */
import fs from 'node:fs';
import {
  ARABIC_LETTER,
  arabicLetterRatio,
  codeFences,
  linkTargets,
  longestLatinRun,
  readTranslation,
  stagedPages as stagedPagesIn,
  unrenderedTags,
  untranslatedLines,
} from './translation-rules.mjs';

export {
  ARABIC_LETTER,
  arabicLetterRatio,
  codeFences,
  linkTargets,
  longestLatinRun,
  readTranslation,
  unrenderedTags,
  untranslatedLines,
  withoutCodeFences,
  withoutDestinations,
} from './translation-rules.mjs';

export const BOOK_ID = 'go-tasker';
export const COURSE_REPO = 'https://github.com/sriniously/tasker';
export const PLAYLIST_URL = 'https://www.youtube.com/playlist?list=PLui3EUkuMTPgZl1uu9zG4y6hPavp6NeGe';

/** The course repository, whose files a lesson's code blocks must quote. */
export const sourceDirectory = (root) => `${root}/content-src/${BOOK_ID}`;
export const translationsDirectory = (root) => `${root}/content-src/${BOOK_ID}-translations`;
export const imagesDirectory = (root) => `${root}/static/images/${BOOK_ID}`;

/** Playlist metadata: videos in course order, each with its chapters. */
export const courseManifest = (root) => JSON.parse(fs.readFileSync(`${sourceDirectory(root)}/manifest.json`, 'utf8'));

/** Every staged English page, in course order (video order, then chapter order). */
export const stagedPages = (root) => {
  const order = new Map(courseManifest(root).videos.map((video, index) => [video.key, index]));
  return stagedPagesIn(sourceDirectory(root)).sort(
    (a, b) => (order.get(a.chapter) ?? 99) - (order.get(b.chapter) ?? 99) || a.order - b.order
  );
};

/** The whole course repository as one searchable corpus. */
export const courseCode = (root) => {
  const file = `${sourceDirectory(root)}/code.json`;
  if (!fs.existsSync(file)) return { branch: 'main', files: [] };
  return JSON.parse(fs.readFileSync(file, 'utf8'));
};

const normalize = (text) =>
  text
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((line) => line.replace(/[ \t]+$/, ''))
    .join('\n');

export const codeCorpus = (code) => code.files.map((file) => normalize(file.content)).join('\n');

/** Languages a lesson code block may use: the repository is Go, SQL, YAML and TypeScript. */
export const LESSON_CODE_LANGUAGES = new Set([
  'go', 'sql', 'yaml', 'yml', 'json', 'ts', 'tsx', 'js', 'jsx', 'bash', 'sh', 'text', 'env', 'makefile', 'dockerfile', 'http',
]);

/** One `##`-level heading whose text contains this is the references section. */
export const REFERENCES_HEADING = 'المراجع';

/** Latin words an Arabic lesson may keep in prose: product names and Go vocabulary. */
const ALLOWED_LATIN = new Set([
  'go', 'golang', 'sql', 'postgres', 'postgresql', 'redis', 's3', 'aws', 'minio', 'docker', 'dockerfile',
  'api', 'apis', 'http', 'https', 'json', 'yaml', 'toml', 'url', 'urls', 'uri', 'uuid', 'jwt', 'hmac',
  'rest', 'crud', 'openapi', 'swagger', 'swaggerui', 'swag', 'gin', 'gonic', 'gorm', 'pgx', 'sqlc',
  'migrate', 'migration', 'migrations', 'dto', 'dtos', 'repository', 'service', 'handler', 'handlers',
  'router', 'middleware', 'config', 'env', 'cli', 'task', 'taskfile', 'makefile', 'cron', 'crons',
  'job', 'jobs', 'queue', 'worker', 'workers', 'email', 'emails', 'smtp', 'resend', 'react', 'emailjs',
  'frontend', 'backend', 'app', 'apps', 'server', 'client', 'database', 'db', 'schema', 'schemas',
  'index', 'indices', 'query', 'queries', 'table', 'tables', 'column', 'columns', 'row', 'rows',
  'select', 'insert', 'update', 'delete', 'join', 'where', 'order', 'limit', 'offset', 'count',
  'null', 'nulls', 'bool', 'boolean', 'int', 'int64', 'string', 'strings', 'float', 'time', 'context',
  'error', 'errors', 'err', 'log', 'logger', 'logs', 'otel', 'jaeger', 'sentry', 'prometheus',
  'metrics', 'trace', 'traces', 'span', 'spans', 'observability', 'grafana', 'loki', 'tempo',
  'sevalla', 'vercel', 'github', 'git', 'ci', 'cd', 'pr', 'prs', 'ide', 'vscode', 'terminal', 'bash',
  'shell', 'npm', 'pnpm', 'npx', 'node', 'vite', 'tailwind', 'typescript', 'javascript', 'tsx',
  'html', 'css', 'svg', 'png', 'jpeg', 'pdf', 'sdk', 'oauth', 'auth', 'authentication',
  'authorization', 'token', 'tokens', 'cookie', 'cookies', 'session', 'sessions', 'password', 'hash',
  'bcrypt', 'argon', 'encrypt', 'decrypt', 'secret', 'secrets', 'key', 'keys', 'bucket', 'buckets',
  'upload', 'uploads', 'download', 'downloads', 'presigned', 'multipart', 'attachment', 'attachments',
  'file', 'files', 'path', 'paths', 'dir', 'directory', 'image', 'images', 'mime', 'pdf', 'size',
  'todo', 'todos', 'tasker', 'category', 'categories', 'comment', 'comments', 'attachment',
  'user', 'users', 'account', 'accounts', 'profile', 'title', 'description', 'status', 'priority',
  'due', 'date', 'dates', 'timestamp', 'timestamps', 'created', 'updated', 'deleted', 'at',
  'test', 'tests', 'testing', 'unit', 'integration', 'e2e', 'mock', 'mocks', 'fixture', 'fixtures',
  'testcontainers', 'assert', 'require', 'suite', 'code', 'codes', 'build', 'dev', 'start', 'run',
  'deploy', 'deployment', 'production', 'staging', 'local', 'branch', 'commit', 'repo', 'repository',
  'pattern', 'patterns', 'layer', 'layers', 'architecture', 'interface', 'interfaces', 'struct',
  'structs', 'type', 'types', 'generic', 'generics', 'pointer', 'pointers', 'slice', 'slices',
  'map', 'maps', 'chan', 'channel', 'channels', 'goroutine', 'goroutines', 'mutex', 'async', 'sync',
  'await', 'promise', 'promises', 'react', 'component', 'components', 'hook', 'hooks', 'state',
  'props', 'route', 'routes', 'routing', 'param', 'params', 'query', 'body', 'header', 'headers',
  'status', 'response', 'request', 'requests', 'endpoint', 'endpoints', 'payload', 'client',
  'validation', 'validator', 'validate', 'bind', 'binding', 'decode', 'encode', 'marshal',
  'unmarshal', 'cache', 'caching', 'retry', 'retries', 'idempotent', 'webhook', 'webhooks',
  'health', 'readiness', 'liveness', 'graceful', 'shutdown', 'signal', 'signals', 'cors',
  'ratelimit', 'rate', 'limiting', 'tracing', 'logging', 'slog', 'zap', 'zerolog', 'chi',
  'net', 'main', 'init', 'func', 'var', 'const', 'import', 'package', 'return', 'nil', 'true',
  'false', 'defer', 'go', 'range', 'switch', 'case', 'default', 'if', 'else', 'for', 'break',
  'continue', 'struct', 'field', 'fields', 'method', 'methods', 'receiver', 'embed', 'embedded',
  'prompt', 'template', 'templates', 'reactemail', 'resend', 'smtp', 'sendgrid', 'mailpit',
  'sevalla', 'railway', 'render', 'fly', 'heroku', 'koyeb', 'cloud', 'region', 'endpoint',
  'dokploy', 'coolify', 'nginx', 'proxy', 'tls', 'ssl', 'dns', 'domain', 'domains', 'env',
  'boilerplate', 'clerk', 'r2', 'echo', 'labstack', 'golangci', 'lint', 'linter', 'air', 'reflex',
  'swaggo', 'oas', 'apikey', 'sriniously', 'alialaa', 'packages', 'yml', 'apps', 'cmd', 'scalar', 'tableplus', 'pgadmin', 'asynq', 'asyncq', 'tern', 'koanf', 'pgxpool', 'pgx', 'zerolog', 'turbo', 'bun', 'cursor', 'newrelic', 'otel', 'slog', 'bcrypt', 'argon2', 'monorepo', 'monorrepo', 'jsdoc', 'tsrest', 'zod', 'new', 'relic', 'repositories', 'global', 'named', 'parameters', 'effective', 'services', 'dependency', 'injection', 'newrouter', 'router', 'anonymous', 'cobra', 'google', 'nixpacks', 'setuptest', 'now', 'transactions', 'run', 'jsonb', 'camel', 'patch', 'group', 'total', 'page', 'stats',
]);

/** Latin words of a lesson's English chapter title, which the Arabic page may quote. */
const titleWords = (title) =>
  String(title ?? '')
    .split(/[^\p{L}\p{N}'’-]+/u)
    .filter((word) => /^[A-Za-z][A-Za-z'’-]*$/.test(word))
    .map((word) => word.toLowerCase());

/** Latin words left inside Arabic sentences, ignoring code and link destinations. */
export const latinDrift = (markdown, extraAllowed = []) => {
  const allowed = new Set([...ALLOWED_LATIN, ...extraAllowed.map((word) => word.toLowerCase())]);
  const found = [];
  for (const line of withoutCodeAndLinks(markdown).split('\n')) {
    if (!ARABIC_LETTER.test(line)) continue;
    // A heading is `English (عربي)` by the terminology standard, so the Latin in
    // it is required rather than drift. Skipping heading lines is what makes this
    // check mean something on a course whose headings have been converted.
    if (/^\s{0,3}#{1,6}\s/.test(line)) continue;
    const words = line
      .split(/[^\p{L}\p{N}'’-]+/u)
      .filter(
        (word) =>
          /^[A-Za-z][A-Za-z'’-]*$/.test(word) &&
          word.length >= 3 &&
          !/[-_]/.test(word) &&
          !/\d/.test(word)
      );
    const offending = [...new Set(words.filter((word) => !allowed.has(word.toLowerCase())))];
    if (offending.length) found.push(`${offending.join(', ')} — ${line.trim().slice(0, 80)}`);
  }
  return found;
};

const withoutCodeAndLinks = (markdown) => {
  const lines = [];
  let open = null;
  for (const line of markdown.split('\n')) {
    const marker = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
    if (open) {
      if (marker && marker[1][0] === open.char && marker[1].length >= open.len) open = null;
      continue;
    }
    if (marker) {
      open = { char: marker[1][0], len: marker[1].length };
      continue;
    }
    lines.push(line.replace(/`[^`]*`/g, ' ').replace(/\]\([^)]*\)/g, ']'));
  }
  return lines.join('\n');
};

const imagesIn = (markdown) => [...markdown.matchAll(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)];

const hasScreenshots = (root, key) => {
  const directory = imagesDirectory(root);
  if (!fs.existsSync(directory)) return false;
  return fs.readdirSync(directory).some((file) => file.startsWith(`${key}--`));
};

/**
 * Compare one authored Arabic lesson against the course rules.
 * @param {string} key page key, `<chapter>--<slug>`
 * @param {{title: string, body: string}} translation
 * @param {{root: string, page?: object, corpus?: string}} context
 * @returns {string[]} problems, empty when the page may be published
 */
export const validateLesson = (key, translation, { root, page, corpus }) => {
  const problems = [];
  const body = translation.body;

  if (!body.trim()) return [`${key}: empty body`];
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

  const video = courseManifest(root).videos.find((entry) => entry.key === page?.chapter);
  const links = linkTargets(body);
  if (video && !links.some((target) => target.includes(video.videoId))) {
    problems.push(`${key}: references omit the chapter video`);
  }
  if (!links.some((target) => target.startsWith(`${COURSE_REPO}/`))) {
    problems.push(`${key}: references omit the course repository`);
  }
  if (!links.some((target) => target.startsWith('https://go.dev/'))) {
    problems.push(`${key}: references omit an official go.dev page`);
  }

  const images = imagesIn(body);
  for (const [, alt, destination] of images) {
    if (!alt.trim()) problems.push(`${key}: image ${destination} has no alt text`);
    if (!destination.startsWith(`/images/${BOOK_ID}/`)) {
      problems.push(`${key}: image ${destination} is not under /images/${BOOK_ID}/`);
    } else if (!fs.existsSync(`${root}/static${destination}`)) {
      problems.push(`${key}: image ${destination} does not exist`);
    }
  }
  if (hasScreenshots(root, key) && images.length === 0) {
    problems.push(`${key}: screenshots exist for this lesson but the page shows none`);
  }

  const text = corpus ?? '';
  for (const [index, fence] of codeFences(body).entries()) {
    // A code block must carry real characters. A literal backslash-t means the
    // block was double-escaped on its way in, and it renders as `\t` in the page.
    if (/\\[tn]|\\u00[0-9a-f]{2}/i.test(fence.body)) {
      problems.push(`${key}: code block ${index + 1} carries literal escape sequences instead of real characters`);
    }
    if (!LESSON_CODE_LANGUAGES.has(fence.lang)) {
      problems.push(`${key}: code block ${index + 1} uses unsupported language ${JSON.stringify(fence.lang)}`);
    }
    if (!fence.body.trim()) {
      problems.push(`${key}: code block ${index + 1} is empty`);
    } else if (!text.includes(normalize(fence.body))) {
      problems.push(`${key}: code block ${index + 1} is not a verbatim excerpt of the course repository`);
    }
  }

  const ratio = arabicLetterRatio(body);
  if (ratio < 0.5) {
    problems.push(`${key}: only ${Math.round(ratio * 100)}% Arabic letters outside code — the text is still English`);
  }
  const latinRun = longestLatinRun(body);
  if (latinRun > 20) problems.push(`${key}: line of ${latinRun} consecutive Latin words outside code`);
  const untranslated = untranslatedLines(body);
  if (untranslated.length) {
    problems.push(`${key}: ${untranslated.length} line(s) still in English, first: ${JSON.stringify(untranslated[0].slice(0, 90))}`);
  }
  const tags = unrenderedTags(body);
  if (tags.length) {
    const names = [...new Set(tags)].slice(0, 4).join(', ');
    problems.push(`${key}: unrendered component ${names}${tags.length > 4 ? ` (+${tags.length - 4})` : ''}`);
  }

  const drift = latinDrift(body, titleWords(page?.title ?? translation.title));
  if (drift.length) {
    problems.push(
      `${key}: ${drift.length} Arabic line(s) keep untranslated Latin words, first: ${JSON.stringify(drift[0].slice(0, 90))}`
    );
  }

  return problems;
};
