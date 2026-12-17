/** Build the Hono pages from the staged English source and reviewed translations.
 *
 * The importer stages the docs in content-src/hono; a translator fills
 * content-src/hono-translations.json with the Arabic for each text node, keyed by
 * the SHA-256 of that node. A page is published as Arabic only when every one of
 * its text nodes has been translated, so a page in progress stays English rather
 * than mixing both languages. Code and link URLs are never translated.
 *
 * Re-running rebuilds content/hono from whatever has been translated so far.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { HONO_CHAPTERS } from './lib/hono-chapters.mjs';
import { stripTitleHeadings } from './lib/duplicate-title.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourceDir = path.join(root, 'content-src', 'hono');
const outputDir = path.join(root, 'content', 'hono');
const structurePath = path.join(root, 'content', 'hono-structure.json');
const catalogPath = path.join(sourceDir, 'hono.json');
const translationsPath = path.join(sourceDir, 'hono-translations.json');
/** The course glossary lives outside the generated directory so the rebuild that
 * wipes content/hono cannot drop it; it is copied in on every build. */
const glossarySourcePath = path.join(root, 'content-src', 'hono-glossary.json');

const FENCE = /^ {0,3}(`{3,}|~{3,})(.*)$/;
/** VitePress container markers (`::: code-group`, `::: info`, closing `:::`). The
 * site's markdown-it has no container plugin, so the wrappers are dropped and the
 * code fences or paragraphs inside them render on their own. */
const CONTAINER = /^\s*:::\s*[\w-]*\s*$/;
const FRONTMATTER = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/;
/** A code span, a link or an image, or a raw HTML tag: none of it is prose. */
const TOKEN = /(`+)[^\n]*?\1|!?\[[^\]\n]*\]\([^)\n]*\)|<[^>\n]+>/g;

const pages = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
const translations = fs.existsSync(translationsPath) ? JSON.parse(fs.readFileSync(translationsPath, 'utf8')) : {};
const titles = translations.__titles || {};
const hash = (text) => createHash('sha256').update(text).digest('hex');
const tally = { done: 0, total: 0 };

/** Only fragments that actually carry prose are counted: a bare `:::` or `1.` has
 * nothing to translate, so it must not keep a page marked English forever. */
const TRANSLATABLE = /[a-zA-Z]{2}/;
const ARABIC = /[\u0600-\u06FF]/;
const HEADING = /^(#{1,6})\s+(.*)$/;
const translateText = (text) => {
  const trimmed = text.trim();
  if (!trimmed || !TRANSLATABLE.test(trimmed)) return text;
  const translated = translations[hash(trimmed)];
  if (!translated) {
    tally.total += 1;
    return text;
  }
  tally.done += 1;
  tally.total += 1;
  return text.replace(trimmed, translated);
};

/** The Arabic for a string when a translator supplied it. */
const translateString = (text) => translations[hash(text.trim())] || text;

/** A page title's Arabic half, kept apart from the body's strings.

 * "Cloudflare Workers" is a product name and stays in Latin wherever it appears in
 * prose; as a page title it needs an Arabic half for the closing cards and the
 * hand-forward sentence, which is a different job. One table cannot serve both -
 * glossing the string itself rewrote every link label in two other pages - so a
 * title asks this table first and the body keeps using the translations.
 */
const translateTitle = (text) => titles[text.trim()] || translateString(text);

/** Images are served from the site: a canonical hono.dev image is rewritten to its
 * vendored copy under static/images/hono only when that copy exists, so a missing
 * file never turns into a silently broken link. */
const imageDir = path.join(root, 'static', 'images', 'hono');
const localImages = new Set(fs.existsSync(imageDir) ? fs.readdirSync(imageDir) : []);
const REMOTE_IMAGES = {
  'https://github.com/user-attachments/assets/e4393c80-29dd-408d-93ab-d55c11ccca05': 'rpc-architecture.png',
};
const localizeImages = (body) => {
  const out = body.replace(/https:\/\/hono\.dev\/images\/([A-Za-z0-9._-]+)/g, (match, name) =>
    localImages.has(name) ? `/images/hono/${name}` : match
  );
  return Object.entries(REMOTE_IMAGES).reduce(
    (text, [remote, name]) => text.replaceAll(remote, `/images/hono/${name}`),
    out
  );
};

/** Translate a link's label and leave its URL exactly as the source wrote it. */
const translateToken = (token) => {
  const link = token.match(/^(!?)\[([^\]]*)\]\((.*)\)$/);
  if (!link) return token;
  return `${link[1]}[${translateLine(link[2])}](${link[3]})`;
};

function translateLine(line) {
  let out = '';
  let cursor = 0;
  for (const match of line.matchAll(TOKEN)) {
    out += translateText(line.slice(cursor, match.index));
    out += translateToken(match[0]);
    cursor = match.index + match[0].length;
  }
  return out + translateText(line.slice(cursor));
}

/**
 * Translate every line except the inside of a fenced code block.
 *
 * Headings come back separately so the caller can decide whether to write them
 * bilingual: the terminology standard asks for `English (عربي)` on a heading, and
 * the English here is the source line the page was built from, which this build
 * already has in hand. A heading is only paired once every prose node in it has a
 * translation, so a page still in progress never mixes the two languages.
 */
const translateBody = (body) => {
  const lines = [];
  const headings = [];
  let fence = null;
  for (const line of body.split('\n')) {
    const marker = line.match(FENCE);
    if (fence) {
      if (marker && marker[1][0] === fence[0] && marker[1].length >= fence.length && !marker[2].trim()) fence = null;
      lines.push(line);
      continue;
    }
    if (marker) {
      fence = marker[1];
      lines.push(line);
      continue;
    }
    if (CONTAINER.test(line)) continue;
    const heading = line.match(HEADING);
    if (heading) {
      // The catalogue keys a whole line, prefix included, so the heading is
      // translated as it stands and only the markers come off afterwards.
      const before = tally.done;
      const translatedLine = translateLine(line);
      const english = heading[2].trim();
      const arabic = translatedLine.replace(/^#{1,6}\s*/, '').trim();
      lines.push(translatedLine);
      headings.push({
        index: lines.length - 1,
        level: heading[1],
        english,
        arabic,
        paired: tally.done > before && arabic !== english && ARABIC.test(arabic),
      });
      continue;
    }
    lines.push(translateLine(line));
  }
  return { lines, headings };
};

/** `English (عربي)` for a pair, with the shape the standard carves out of it.
 *
 * When the Arabic half keeps a parenthetical of its own, the outer pair takes
 * square brackets instead of nesting two sets of parentheses, which renders
 * badly in a right-to-left line. The Arabic inside the brackets is word for
 * word what the page had. The one thing that may go is a leading Latin word
 * that is already the English half's own word and leaves the rest of the
 * Arabic wrapped in that parenthetical, as in `WebAssembly (مع WASI)`.
 */
const composeGloss = (english, arabic) => {
  let ar = arabic.trim();
  const lead = ar.match(/^([A-Za-z][A-Za-z0-9.+#/-]*)\s+\(([^()]*)\)$/);
  if (lead && english.toLowerCase().includes(lead[1].toLowerCase()) && ARABIC.test(lead[2])) ar = lead[2].trim();
  // brackets only when the Arabic carries a parenthetical of its own; an empty
  // pair inside a code span (`fire()`) is not one
  const arabicParen = /\([^()]*[\u0600-\u06FF][^()]*\)/.test(ar);
  return arabicParen ? `${english} [${ar}]` : `${english} (${ar})`;
};

/** `English (عربي)` for a heading, or the Arabic alone when there is no pair. */
const bilingualHeading = (heading) => (heading.paired ? composeGloss(heading.english, heading.arabic) : heading.arabic);

/** The source page's own heading slug, which is what the docs' prose links use.
 *
 * The published page composes a bilingual heading, so the id the build derives
 * from it contains the Arabic half and no longer answers a link written against
 * the English source (`#payload-validation`, `#supported-algorithmtypes`). The
 * source slug is carried beside it as `{#slug}` so those links resolve.
 */
const sourceHeadingSlug = (english) => english
  .replace(/<[^>]+>/g, '')
  .replace(/`/g, '')
  .trim()
  .toLowerCase()
  .replace(/[^\w\s-]/g, '')
  .replace(/\s+/g, '-');

const run = () => {
  fs.rmSync(outputDir, { recursive: true, force: true });
  fs.mkdirSync(outputDir, { recursive: true });

  const structure = HONO_CHAPTERS.map((chapter) => ({ key: chapter.key, title: chapter.title, titleAr: chapter.titleAr, sections: [] }));
  const chapters = new Map(structure.map((chapter) => [chapter.key, chapter]));
  let arabic = 0;
  let paired = 0;

  for (const page of pages) {
    const chapter = chapters.get(page.key);
    if (!chapter) throw new Error(`Unknown chapter in the catalogue: ${page.key}`);
    const source = fs.readFileSync(path.join(sourceDir, `${page.key}--${page.slug}.md`), 'utf8');
    const parts = source.match(FRONTMATTER);
    if (!parts) throw new Error(`${page.key}--${page.slug}.md: no frontmatter to build from`);
    const [, head, body] = parts;
    const beforeDone = tally.done;
    const beforeTotal = tally.total;
    const { lines, headings } = translateBody(body);
    const done = tally.done - beforeDone;
    const pending = tally.total - beforeTotal - done;
    const language = pending === 0 ? 'ar' : 'en';
    if (language === 'ar') arabic += 1;
    else console.log(`hono: ${page.key}--${page.slug} translated ${done} text nodes, ${pending} still to translate`);
    // Only a page that is Arabic throughout carries the bilingual headings, so an
    // English page in progress stays plain English.
    if (language === 'ar') {
      for (const heading of headings) {
        const anchor = sourceHeadingSlug(heading.english);
        lines[heading.index] = `${heading.level} ${bilingualHeading(heading)}${anchor ? ` {#${anchor}}` : ''}`;
      }
      paired += headings.filter((heading) => heading.paired).length;
    }
    const translated = lines.join('\n');
    const arabicTitle = translateTitle(page.title);
    const title = language === 'ar' && arabicTitle !== page.title && ARABIC.test(arabicTitle)
      ? composeGloss(page.title, arabicTitle)
      : arabicTitle;
    // The upstream page opens with an h1 carrying its own title, and the sheet
    // prints the title again above the body. Keep the body's anchor, drop the
    // repeated heading.
    const { content: pageBody } = stripTitleHeadings(translated, title);
    fs.writeFileSync(
      path.join(outputDir, `${page.key}--${page.slug}.md`),
      `---\n${head
        .replace(/^title: .*$/m, `title: ${JSON.stringify(title)}`)
        .replace(/^lang: .*$/m, `lang: ${language}`)}\n---\n\n${localizeImages(pageBody).trim()}\n`
    );
    chapter.sections.push({ slug: page.slug, title, order: page.order });
  }

  const glossary = JSON.parse(fs.readFileSync(glossarySourcePath, 'utf8'));
  glossary.terms = [...glossary.terms].sort((a, b) => a.en.localeCompare(b.en));
  fs.writeFileSync(path.join(outputDir, 'glossary.json'), `${JSON.stringify(glossary, null, 2)}\n`);

  // The marker goes first so the next person who opens this file to change a title
  // reads what writes it before they read the title they came for: this file is an
  // artifact, and editing it is a no-op that appears to work until the build runs.
  const generated = {
    _generated: 'written by scripts/build-hono.mjs from content-src/hono and '
      + 'content-src/hono/hono-translations.json (titles from its __titles table). '
      + 'Do not edit: the build rewrites this file.',
    chapters: structure,
  };
  fs.writeFileSync(structurePath, `${JSON.stringify(generated, null, 2)}\n`);
  console.log(`hono: ${pages.length} pages built (${arabic} Arabic, ${pages.length - arabic} still English), ${tally.done}/${tally.total} text nodes translated, ${paired} headings paired`);
};

run();
