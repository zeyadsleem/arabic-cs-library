import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import MarkdownIt from 'markdown-it';
import footnotes from 'markdown-it-footnote';
import hljs from 'highlight.js';
import { installContentMath } from './lib/content-math.mjs';
import { normalizeSourceMarkup, installSourceAttributes, outsideCode, readCallout, readCodeBlockCallout, readHeadingCallout, slugifyHeading, isolateBilingualHeadings, decodeHtmlEntities, dropRepeatedLeadingTitle, dropLeadingHeading, demoteBodyH1s, demoteBodyHeadings, stripLeadingFrontmatterBlock, stripTitleAnchors, keepLatinParentheticals } from './lib/content-markup.mjs';
import { titleHeadingLines } from './lib/duplicate-title.mjs';
import { createImageResolver } from './lib/content-images.mjs';
import { linkAcrossSections, resolveBookReferences } from './lib/content-references.mjs';
import { installFigures } from './lib/content-figures.mjs';
import { assignCaptionIdsInBook } from './lib/caption-ids.mjs';
import { assignNumberedIdsInBook } from './lib/numbered-ids.mjs';
import { resolveBasePath } from './lib/base-path.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const contentDir = path.join(root, 'content');
const contentSrcDir = path.join(root, 'content-src');
const generatedDir = path.join(root, 'src', 'lib', 'generated');

const library = JSON.parse(
  fs.readFileSync(path.join(contentDir, 'library.json'), 'utf8')
);
const basePath = resolveBasePath();
const resolveImages = createImageResolver(path.join(contentDir, 'image-assets.json'), basePath);

const withBasePath = (html) => {
  if (!basePath) return html;
  return html.replace(/(href|src)\s*=\s*"(\s*)(\/[^"]*)"/g, (match, attribute, space, value) => {
    if (value.startsWith(`${basePath}/`)) return match;
    return `${attribute}="${space}${basePath}${value}"`;
  });
};

const learningPath = JSON.parse(
  fs.readFileSync(path.join(contentDir, 'learning-path.json'), 'utf8')
);

const markdown = new MarkdownIt({
  html: true,
  linkify: false,
  typographer: false,
  highlight(str, lang) {
    if (lang && hljs.getLanguage(lang)) {
      try {
        return hljs.highlight(str, { language: lang, ignoreIllegals: true })
          .value;
      } catch (e) {
        return '';
      }
    }
    return '';
  },
});
markdown.use(footnotes);

const addHeadingIds = (html) =>
  html.replace(
    /<h([2-3])([^>]*)>(.*?)<\/h\1>/gs,
    (match, level, attrs, inner) => {
      if (/id=/.test(attrs)) return match;
      const text = inner.replace(/<[^>]+>/g, '').trim();
      const id = slugifyHeading(text);
      if (!id) return match;
      return `<h${level}${attrs} id="${id}">${inner}</h${level}>`;
    }
  );

/** Give repeated headings distinct ids, the way GitHub numbers duplicates. */
const dedupeIds = (html) => {
  const seen = new Map();
  return html.replace(/\sid="([^"]+)"/g, (match, id) => {
    const count = seen.get(id) ?? 0;
    seen.set(id, count + 1);
    return count === 0 ? match : ` id="${id}-${count}"`;
  });
};

const mathErrors = [];
let currentSection = '';
installContentMath(markdown, {
  onError: (tex, error) => mathErrors.push({ section: currentSection, tex, error: error.message })
});
installSourceAttributes(markdown);

const calloutLabels = {
  exercise: 'تمرين',
  solvedexercise: 'تمرين محلول',
  solution: 'الحل',
  remark: 'ملاحظة',
  quote: 'اقتباس',
  recap: 'خلاصة',
  pause: 'توقّف وتأمّل',
  note: 'ملاحظة',
  nonmath: '',
  important: 'مهم',
  warning: 'تحذير',
  tip: 'تلميح',
  theorem: 'مبرهنة', definition: 'تعريف', lemma: 'لمّة',
  proof: 'برهان', example: 'مثال', algorithm: 'خوارزمية', claim: 'ادّعاء',
};

/** @param {string} info @returns {{kind: string, id: string, heading: string, open: string}} */
const describeCallout = (info) => {
  const classes = [...info.matchAll(/\.([a-z-]+)/g)].map((match) => match[1]);
  const kind = classes.find((name) => name in calloutLabels) ?? classes[0] ?? 'note';
  const id = info.match(/(?:^|\s)#([\w:.-]+)/)?.[1] ?? '';
  const title = (info.match(/title="((?:\\.|[^"\\])*)"/)?.[1] || '').trim();
  const heading = [calloutLabels[kind] ?? '', title].filter(Boolean).join(' — ');
  return { kind, id, heading, open: `<div class="callout callout--${kind}"${id ? ` id="${id}"` : ''}>` };
};

const FENCE = /^ {0,3}(`{3,}|~{3,})(.*)$/;

/** Pandoc callouts written as fenced code blocks carry a title and anchor that markdown-it drops.
 * Re-express them as ::: callouts so the shared conversion below labels and anchors them.
 * @param {string} markdown @returns {string}
 */
const wrapCodeBlockCallouts = (markdown) => {
  const lines = markdown.split('\n');
  const out = [];
  let index = 0;
  while (index < lines.length) {
    const line = lines[index];
    const opener = line.match(FENCE);
    const callout = opener ? readCodeBlockCallout(opener[2]) : null;
    if (!callout) {
      out.push(line);
      index += 1;
      continue;
    }
    let end = index + 1;
    while (end < lines.length && !isFenceEnd(lines[end], opener[1])) end += 1;
    if (end >= lines.length) {
      out.push(line);
      index += 1;
      continue;
    }
    const indent = line.slice(0, line.length - line.trimStart().length);
    out.push(`::: {${callout.info}}`, '', `${indent}${opener[1]}${callout.lang}`, ...lines.slice(index + 1, end + 1), '', ':::');
    index = end + 1;
  }
  return out.join('\n');
};

/** @param {string} line @param {string} fence @returns {boolean} */
const isFenceEnd = (line, fence) => {
  const closer = line.match(FENCE);
  return Boolean(closer) && closer[1][0] === fence[0] && closer[1].length >= fence.length && !closer[2].trim();
};

/** A blockquoted callout heading is followed by its body without a closing marker.
 * Take the adjacent block, dropping the quote markers the body was written with.
 * @param {string[]} lines @param {number} start @returns {{body: string[], end: number}}
 */
const readCalloutBody = (lines, start) => {
  const body = [];
  let index = start;
  let fence = null;
  while (index < lines.length) {
    const line = lines[index].replace(/^ {0,3}> ?/, '');
    if (fence) {
      body.push(line);
      if (isFenceEnd(line, fence)) fence = null;
    } else if (!line.trim()) break;
    else if (/^:::/.test(line)) break;
    else {
      const start = line.match(FENCE);
      if (start) fence = start[1];
      body.push(line);
    }
    index += 1;
  }
  return { body, end: index };
};

const convertCallouts = (markdown) => {
  const normalized = outsideCode(wrapCodeBlockCallouts(markdown), (text) => text
    .replace(/^(\S[^\n]*?)[^\S\n]*(:::[^\S\n]*\{)/gm, '$1\n\n$2')
    .replace(/^(\S[^\n]*?)[^\S\n]+(:::[^\S\n]*)$/gm, '$1\n$2'));
  const lines = normalized.split('\n');
  const out = [];
  let fence = null;
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];
    const marker = line.match(FENCE);
    if (marker && !fence) {
      fence = marker[1];
      out.push(line);
      index += 1;
      continue;
    }
    if (fence) {
      if (marker && marker[1][0] === fence[0] && marker[1].length >= fence.length && !marker[2].trim()) fence = null;
      out.push(line);
      index += 1;
      continue;
    }

    const opener = readCallout(line);
    if (opener) {
      const callout = describeCallout(opener.info);
      out.push('', callout.open, '');
      if (callout.heading) out.push(`**${callout.heading}**`, '');
      if (opener.rest) out.push('', opener.rest, '');
      index += 1;
      continue;
    }

    const quoted = readHeadingCallout(line);
    if (quoted) {
      const callout = describeCallout(quoted.info);
      const { body, end } = readCalloutBody(lines, index + 1);
      out.push('', callout.open, '');
      if (callout.heading) out.push(`**${callout.heading}**`, '');
      out.push(...body, '', '</div>', '');
      index = end;
      continue;
    }

    if (/^:::\s*$/.test(line)) {
      out.push('', '</div>', '');
      index += 1;
      continue;
    }

    out.push(line);
    index += 1;
  }

  return out.join('\n');
};

const wrapExercises = (html) => {
  const heading = (html.match(/<h[1-4][^>]*>[\s\S]*?<\/h[1-4]>/g) || []).find(
    (tag) => /exercises|تمارين/i.test(tag)
  );
  if (!heading) return html;
  const index = html.indexOf(heading);
  return `${html.slice(0, index)}<div class="exercises">${html.slice(index)}</div>`;
};

// An exercise that prints its answer under the question answers for the reader,
// so the question never gets tried. The answer keeps its bytes and its words
// and moves behind a control the reader opens when they want it.
const collapseAnswers = (html) =>
  html.replace(
    /<div class="note">\s*<p class="note__title">(?:Answer \(الإجابة\)|الإجابة)<\/p>([\s\S]*?)<\/div>/g,
    (match, body) =>
      '<details class="answer"><summary class="answer__summary">ورّيني الحل</summary>' +
      `<div class="answer__body">${body}</div></details>`
  );

// A judged exercise is solved on the judge, not on the page. The bare link
// becomes a button that opens the problem in its own tab, with the one line
// the reader needs about where the finished code goes.
const markJudgedExercises = (html) =>
  html.replace(
    /<p><a href="(https:\/\/leetcode\.com\/problems\/[^"]+)"[^>]*>LeetCode<\/a><\/p>/g,
    (match, url) =>
      '<div class="exercise-task">' +
      `<a class="exercise-task__link" href="${url}" target="_blank" rel="noopener noreferrer">حلّها على LeetCode</a>` +
      '<p class="exercise-task__note">لما تخلص، ابعت الكود في الشات للمراجعة.</p></div>'
  );

const extractHeadings = (html) => {
  // A heading whose id is a "suffix" duplicate (e.g. `الأسئلة-1` while another
  // heading already owns the base id `الأسئلة`) is a renderer-deduped artifact
  // of the same anchor target, not a distinct TOC entry. Reader sidebars must
  // not list it twice.
  const HEAD_REG = /^(.*?)-(\d+)$/;
  const seenBase = new Set();
  const seenIds = new Set();
  const headings = [];
  const regex = /<h([23])[^>]*id="([^"]*)"[^>]*>(.*?)<\/h[23]>/gs;
  let match;
  while ((match = regex.exec(html)) !== null) {
    const depth = Number(match[1]);
    const id = match[2];
    if (seenIds.has(id)) continue;
    seenIds.add(id);
    seenBase.add(id);
    const base = HEAD_REG.exec(id);
    if (depth === 2 && base && seenBase.has(base[1])) continue;
    headings.push({
      depth,
      id,
      text: match[3].replace(/<[^>]+>/g, '').trim(),
    });
  }
  return headings;
};

const stripHtml = (html) =>
  html
    .replace(/<pre[\s\S]*?<\/pre>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const normalizeText = (text) =>
  text.replace(/[\u064B-\u065F\u0670]/g, '').toLowerCase();

const run = () => {
  fs.rmSync(generatedDir, { recursive: true, force: true });
  fs.mkdirSync(path.join(generatedDir, 'sections'), { recursive: true });

  const figures = installFigures(markdown);

  const searchIndex = [];
  const flatSections = [];
  const chaptersByBook = new Map();

  // A few importers keep each lesson's own URL in content-src/<book>/source.json
  // rather than in the page's frontmatter, so the frontmatter is not the only
  // place a page's source can be recorded. Read it once per book, keyed the same
  // way the sections are (chapter--slug); a book with no such file, or a key it
  // does not carry, has no page source and falls through to the book root. The
  // module index pages of a course are the case that must stay on the root: they
  // are pages the site builds itself and the file has no entry for them.
  const pageSourceByBook = new Map();
  for (const entry of fs.readdirSync(contentSrcDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const mapFile = path.join(contentSrcDir, entry.name, 'source.json');
    if (!fs.existsSync(mapFile)) continue;
    let rows;
    try {
      rows = JSON.parse(fs.readFileSync(mapFile, 'utf8'));
    } catch {
      continue;
    }
    if (!Array.isArray(rows)) continue;
    const byKey = new Map();
    for (const row of rows) {
      if (row && typeof row.key === 'string' && typeof row.url === 'string' && row.url) {
        byKey.set(row.key, row.url);
      }
    }
    if (byKey.size) pageSourceByBook.set(entry.name, byKey);
  }

  const pageSource = (bookId, chapterKey, slug) =>
    pageSourceByBook.get(bookId)?.get(`${chapterKey}--${slug}`) || undefined;

  const emitSection = (book, chapter, slug, title, html, name, source) => {
    html = resolveImages(html);
    const entry = {
      book: book.id, chapter: chapter.key, chapterTitle: chapter.titleAr || chapter.title,
      slug, title, headings: extractHeadings(html),
      // The page's own source, when the translation records one. The credit
      // block prints it in place of the book root, so a reader on one lesson
      // gets that lesson's source rather than the book's front page.
      ...(source ? { source } : {}),
      html,
    };
    // The page's card name, when it declares one. For the closing-card renderer and
    // the gate that judges it, and for nothing else: it must never reach the title
    // tag, the h1, a listing, the sitemap, the search index or an og: tag, which is
    // why it is carried here as its own field and never substituted for `title`.
    if (typeof name === 'string' && name.trim()) entry.name = name.trim();
    fs.writeFileSync(
      path.join(generatedDir, 'sections', `${book.id}__${chapter.key}--${slug}.json`),
      JSON.stringify(entry)
    );
    chapter.sections.push({ slug, title });
    searchIndex.push({
      book: book.id, bookTitle: book.title, chapter: chapter.key,
      chapterTitle: chapter.titleAr || chapter.title, slug, title,
      text: normalizeText(stripHtml(html)).slice(0, 3000),
    });
    flatSections.push({
      book: book.id, chapter: chapter.key, chapterTitle: chapter.titleAr || chapter.title, slug, title,
    });
  };

  // A book whose status is not one of these is a mistake in library.json, not a
  // book to skip: skipping it silently dropped all 134 pages of a finished book
  // from the site once, so an unknown status now fails the build instead.
  const PUBLISHABLE_STATUSES = new Set(['translated', 'in-progress']);
  const unknownStatus = library.books.filter(
    (book) => !PUBLISHABLE_STATUSES.has(book.status)
  );
  if (unknownStatus.length) {
    console.error('\nlibrary.json has books with an unrecognised status:');
    for (const book of unknownStatus) {
      console.error(
        `  - ${book.id}: status ${JSON.stringify(book.status)} ` +
          `(expected one of ${[...PUBLISHABLE_STATUSES].join(', ')})`
      );
    }
    process.exit(1);
  }

  const contentBooks = library.books.filter(
    (book) =>
      PUBLISHABLE_STATUSES.has(book.status) &&
      fs.existsSync(path.join(contentDir, `${book.id}-structure.json`))
  );

  const untranslated = [];
  const duplicateTitles = [];

  for (const book of contentBooks) {
    const structure = JSON.parse(
      fs.readFileSync(path.join(contentDir, `${book.id}-structure.json`), 'utf8')
    );
    const chapters = [];
    let missing = 0;
    let count = 0;
    let skipped = 0;

    for (const chapter of structure.chapters) {
      const chapterEntry = {
        key: chapter.key,
        title: stripTitleAnchors(chapter.titleAr || chapter.title),
        sections: [],
      };

      let first = true;
      // A lecture's notes page carries the chapter page's title, so one lecture
      // has one name across the site instead of two translations of it. The
      // chapter page is the first section of the chapter and is written before
      // any notes page is read.
      let chapterIndexTitle = chapterEntry.title;
      for (const section of chapter.sections) {
        const slug = first ? 'index' : section.slug;
        first = false;
        const file = path.join(
          contentDir,
          book.id,
          `${chapter.key}--${slug}.md`
        );
        if (!fs.existsSync(file)) {
          console.log(`missing: ${book.id}/${chapter.key}--${slug}`);
          missing += 1;
          continue;
        }
        const raw = fs.readFileSync(file, 'utf8');
        const { data, content: rawContent } = matter(raw);
        const content = convertCallouts(normalizeSourceMarkup(rawContent));
        // The title is what the reader prints above the body, so an anchor
        // marker the source wrote into it (`{#chaprepres}`) stays out of it.
        const title = stripTitleAnchors(data.title || section.title);
        if (slug === 'index') chapterIndexTitle = title;
        const pageTitle = slug === 'notes' ? chapterIndexTitle : title;
        if (data.lang && data.lang !== 'ar') {
          // A book still in progress publishes only the pages already
          // translated; the remaining source pages stay out of the build so
          // the site never mixes languages inside one book.
          if (book.status === 'in-progress') {
            skipped += 1;
            continue;
          }
          untranslated.push(`${book.id}/${chapter.key}--${slug} (lang: ${data.lang})`);
        }
        currentSection = `${book.id}/${chapter.key}--${slug}`;
        // A body that carries the page title as a heading prints it twice: the
        // sheet already renders the title as the h1. The guard below hides the
        // h1 case, but a hidden duplicate still gets copied into the next
        // import, so the build reports it and fails.
        const leading = titleHeadingLines(content, title);
        if (leading.length) {
          duplicateTitles.push(`${book.id}/${chapter.key}--${slug}`);
        }
        let html = markdown.render(content, { book: book.id });
        html = dropRepeatedLeadingTitle(html, pageTitle);
        // A page has one h1: the title the reader prints above the body. A body
        // that opens with an h1 of its own printed a second one under it, so
        // that heading goes and its id stays behind as an anchor. The sections
        // below keep the levels they had.
        html = dropLeadingHeading(html);
        // Any h1 left deeper in a body is still a second top-level heading to the
        // reader, so it becomes an h2 where it stands; ids are untouched.
        html = demoteBodyH1s(html);
        html = addHeadingIds(html);
        html = isolateBilingualHeadings(html);
        html = keepLatinParentheticals(html);
        html = wrapExercises(html);
        html = collapseAnswers(html);
        html = markJudgedExercises(html);
        html = dedupeIds(html);
        html = withBasePath(html);

        emitSection(book, chapterEntry, slug, pageTitle, html, data.name,
          data.source || pageSource(book.id, chapterEntry.key, slug));
        count += 1;
      }

      if (chapterEntry.sections.length) chapters.push(chapterEntry);
    }

    chaptersByBook.set(book.id, chapters);
    console.log(
      `Generated ${count} sections for ${book.id} (missing ${missing}` +
        `${skipped ? `, untranslated ${skipped}` : ''})`
    );
    // A published book that emits nothing would ship a course page whose every
    // lesson 404s. That is a build failure, not a quietly empty book.
    if (count === 0) {
      console.error(
        `\n${book.id}: status ${book.status} but no sections were generated, ` +
          'so the book would publish with no readable pages.'
      );
      process.exit(1);
    }
  }

  // A book declared `translated` must have every page in Arabic. Publishing a
  // half-English book is how the MOOC translation shipped corrupted once.
  if (untranslated.length) {
    console.error(
      `\n${untranslated.length} page(s) of translated books are not in Arabic:`
    );
    for (const entry of untranslated) console.error(`  - ${entry}`);
    process.exit(1);
  }

  // The sheet prints the front-matter title as the page's h1, so a body that
  // opens with the same heading puts it in front of the reader twice.
  if (duplicateTitles.length) {
    console.error(
      `\n${duplicateTitles.length} page(s) open with a heading that repeats the page title:`
    );
    for (const entry of duplicateTitles) console.error(`  - ${entry}`);
    console.error('Delete the leading heading line; the sheet already prints the title.');
    process.exit(1);
  }

  const tour = library.books.find((book) => book.id === 'go-tour' && book.status === 'translated');  if (tour) {
    const lessons = JSON.parse(fs.readFileSync(path.join(root, 'src/lib/tour/lessons.json'), 'utf8'));
    const chapters = lessons.map((lesson) => {
      const chapter = { key: lesson.id, title: lesson.title, sections: [] };
      lesson.pages.forEach((page, index) => {
        const slug = index === 0 ? 'index' : `p${index + 1}`;
        emitSection(tour, chapter, slug, page.title, keepLatinParentheticals(demoteBodyHeadings(dropRepeatedLeadingTitle(withBasePath(page.translation), page.title))));
        // Retain both source prose and runnable examples in the book reader.
        {
          const file = path.join(generatedDir, 'sections', `${tour.id}__${chapter.key}--${slug}.json`);
          const entry = JSON.parse(fs.readFileSync(file, 'utf8'));
          entry.examples = page.files;
          entry.original = resolveImages(withBasePath(page.original));
          fs.writeFileSync(file, JSON.stringify(entry));
        }
      });
      return chapter;
    });
    chaptersByBook.set(tour.id, chapters);
    console.log(`Generated ${chapters.reduce((sum, chapter) => sum + chapter.sections.length, 0)} sections for go-tour (missing 0)`);
  }

  const books = library.books.map((book) => {
    const chapters = chaptersByBook.get(book.id);
    return chapters ? { ...book, chapters } : book;
  });
  if (figures.figures) {
    console.log(
      `Figures: ${figures.figures} wrapped, ${figures.captions} with a caption, ` +
        `${figures.uncaptioned.length} still without one`
    );
    if (figures.uncaptioned.length) {
      fs.writeFileSync(
        path.join(generatedDir, 'figures-without-captions.json'),
        JSON.stringify(figures.uncaptioned.sort(), null, 1) + '\n'
      );
    }
  }
  resolveBookReferences(path.join(generatedDir, 'sections'), 'introtcs', basePath);
  for (const book of books) {
    const repointed = linkAcrossSections(path.join(generatedDir, 'sections'), book.id, basePath);
    if (repointed) console.log(`Repointed ${repointed} cross-section links in ${book.id}`);
  }

  // A table or figure the source numbered keeps that number in its caption, so
  // the caption can carry the id its cross-references use. This runs after the
  // reference passes: a link they repointed to another section is no longer an
  // in-page link, and must not claim a caption here.
  for (const book of books) {
    if (!chaptersByBook.has(book.id)) continue;
    const numbered = assignNumberedIdsInBook(path.join(generatedDir, 'sections'), book.id);
    if (numbered.collisions.length) {
      console.error(`\n${book.id}: a generated label id already exists on the page:`);
      for (const entry of numbered.collisions) console.error(`  - ${entry}`);
      process.exit(1);
    }
    if (numbered.derived || numbered.bound) {
      console.log(`Numbered label ids in ${book.id}: ${numbered.derived} derived, ${numbered.bound} bound to existing links`);
    }
    const { derived, bound } = assignCaptionIdsInBook(path.join(generatedDir, 'sections'), book.id);
    if (derived || bound) {
      console.log(`Caption ids in ${book.id}: ${derived} derived, ${bound} bound to existing links`);
    }
  }

  // A caption id derived just above exists only now, so a page in another
  // section of the same book that links to it still addresses nothing: xv6's
  // first chapter links to `#fig:api`, and that id is minted from the figure
  // caption in the chapter that holds the figure. Repoint those too. A link the
  // first pass already moved is an absolute URL by now and cannot match here.
  for (const book of books) {
    const repointed = linkAcrossSections(path.join(generatedDir, 'sections'), book.id, basePath);
    if (repointed) console.log(`Repointed ${repointed} cross-section links in ${book.id} after caption ids`);
  }

  const stageIds = new Set(learningPath.stages.map((stage) => stage.id));
  for (const book of books) {
    if (book.stage && !stageIds.has(book.stage)) {
      throw new Error(`مرحلة غير معروفة للكتاب ${book.id}: ${book.stage}`);
    }
    if (book.replacement && !books.some((item) => item.id === book.replacement)) {
      throw new Error(`بديل غير موجود للكتاب ${book.id}: ${book.replacement}`);
    }
  }

  for (const book of books) {
    for (const prerequisite of book.prerequisites || []) {
      if (!books.some((item) => item.id === prerequisite)) {
        throw new Error(`متطلب غير موجود للكتاب ${book.id}: ${prerequisite}`);
      }
    }
  }

  const stages = learningPath.stages.map((stage) => ({
    ...stage,
    books: books
      .filter((book) => book.stage === stage.id)
      .sort((a, b) => a.order - b.order)
      .map((book) => book.id),
  }));

  const manifest = {
    library: library.title,
    subtitle: library.subtitle,
    path: { title: learningPath.title, intro: learningPath.intro, stages },
    books,
    sections: flatSections,
  };

  fs.writeFileSync(
    path.join(generatedDir, 'manifest.json'),
    JSON.stringify(manifest)
  );
  fs.writeFileSync(
    path.join(generatedDir, 'search-index.json'),
    JSON.stringify({ sections: searchIndex })
  );
  // Which source each section page prints, in the compact form the attribution
  // gate reads. The gate has to compare a page's credit line against the source
  // that page is supposed to name, and that is the page's own when it records
  // one and the book root otherwise; reading 2,862 section JSONs to find it
  // would make a cheap gate expensive.
  const pageSources = {};
  for (const section of flatSections) {
    const key = `${section.book}__${section.chapter}--${section.slug}`;
    const file = path.join(generatedDir, 'sections', `${key}.json`);
    if (!fs.existsSync(file)) continue;
    const written = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (written.source) pageSources[key] = written.source;
  }
  fs.writeFileSync(
    path.join(generatedDir, 'page-sources.json'),
    JSON.stringify(pageSources)
  );

  const glossaries = {};
  // A glossary row's "where it first appears" label is the title of the section
  // the term was found in, and an import can leave that title's `{#label}` in it.
  // The marker names an anchor on the section's own page, which keeps the id, so
  // the label was the only place it printed: the glossary column showed it.
  const glossaryTerm = (term) => {
    if (typeof term.firstSection !== 'string') return term;
    const firstSection = stripTitleAnchors(term.firstSection);
    return firstSection === term.firstSection ? term : { ...term, firstSection };
  };
  for (const entry of fs.readdirSync(contentDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const glossaryFile = path.join(contentDir, entry.name, 'glossary.json');
    if (!fs.existsSync(glossaryFile)) continue;
    const glossary = JSON.parse(fs.readFileSync(glossaryFile, 'utf8'));
    glossary.terms = [...glossary.terms]
      .sort((a, b) => a.en.localeCompare(b.en))
      .map(glossaryTerm);
    glossaries[entry.name] = glossary;
  }
  // go-tour keeps its Arabic in src/lib/tour rather than under content/, so its
  // glossary is read from there and merged under the same key the content
  // courses use. Written here, not in build-go-tour.mjs, because this is the
  // file that writes glossaries.json and it runs after that builder.
  const tourGlossaryFile = path.join(root, 'src/lib/tour/glossary.json');
  if (fs.existsSync(tourGlossaryFile)) {
    const glossary = JSON.parse(fs.readFileSync(tourGlossaryFile, 'utf8'));
    glossary.terms = [...glossary.terms]
      .sort((a, b) => a.en.localeCompare(b.en))
      .map(glossaryTerm);
    glossaries['go-tour'] = glossary;
  }
  fs.writeFileSync(
    path.join(generatedDir, 'glossaries.json'),
    JSON.stringify(glossaries, null, 2)
  );

  const mathErrorReport = path.join(generatedDir, 'math-errors.json');
  if (mathErrors.length) {
    fs.writeFileSync(mathErrorReport, JSON.stringify(mathErrors, null, 2));
    console.log(`math: ${mathErrors.length} source expressions need review (generated/math-errors.json)`);
  } else if (fs.existsSync(mathErrorReport)) {
    // A committed report from an earlier build would otherwise outlive its cause.
    fs.rmSync(mathErrorReport);
  }
  // Publish the generated lesson JSON for client navigation without importing it into Vite.
  const publishedSections = path.join(root, 'static', 'lesson-payload');
  fs.rmSync(publishedSections, { recursive: true, force: true });
  fs.cpSync(path.join(generatedDir, 'sections'), publishedSections, { recursive: true });
};

run();
