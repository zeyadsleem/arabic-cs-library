import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Every page that carries a book's text must print that book's attribution.
 *
 * That is the glossary page and every section page, for every book, not only
 * the BY-NC-ND ones: the ND condition on the chapter template is why a BY-NC-SA
 * book showed a credit on its glossary and none on its chapters.
 *
 * The rule is about the printed line, not about a substring somewhere in the
 * file: a book homepage link in the sidebar, or a site-wide footer, would
 * satisfy a bare "does the page contain this URL" test while the page still
 * tells the reader nothing about where the text came from. So this reads the
 * attribution block itself and looks for the author, the licence name, the
 * licence URI and the source link inside it.
 *
 * It reads build output, so it runs at the end of the build and never in the
 * content chain.
 */

const MANIFEST = 'src/lib/generated/manifest.json';
const GLOSSARIES = 'src/lib/generated/glossaries.json';
const BUILD = 'build';

if (!existsSync(BUILD)) {
  // A gate that reads build output must not report success when there is no
  // output to read. Without this, running the script before the build prints
  // "0 page(s) checked, 0 problem(s)" and exits 0, which reads exactly like a
  // pass on every page.
  console.log(
    'check_attribution: there is no ' +
      BUILD +
      '/ directory, so no page was read. Run the build first; this gate cannot pass on nothing.'
  );
  process.exit(1);
}

const manifest = JSON.parse(readFileSync(MANIFEST, 'utf8'));
const glossaries = JSON.parse(readFileSync(GLOSSARIES, 'utf8'));
const books = manifest.books || [];
const byId = new Map(books.map((b) => [b.id, b]));

const problems = [];
let checked = 0;
let missingPages = 0;

function attributionBlock(html) {
  const open = html.search(/<section[^>]*data-attribution[^>]*>/i);
  if (open === -1) return null;
  const close = html.indexOf('</section>', open);
  if (close === -1) return null;
  return html.slice(open, close);
}

const decode = (s) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ');

function candidatePaths(book, chapter, slug) {
  const dir = join(BUILD, 'book', book, chapter, slug);
  const list = [join(dir, 'index.html')];
  if (slug === 'index') list.push(join(BUILD, 'book', book, chapter, 'index.html'));
  return list;
}

function checkPage(label, bookId, paths) {
  const book = byId.get(bookId);
  if (!book) {
    problems.push([label, 'no book entry in the manifest for ' + bookId]);
    return;
  }
  const page = paths.find((p) => existsSync(p));
  if (!page) {
    missingPages += 1;
    return;
  }
  checked += 1;
  const html = readFileSync(page, 'utf8');
  const block = attributionBlock(html);
  if (!block) {
    problems.push([label, 'no attribution block on the page']);
    return;
  }
  const text = decode(block.replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ');
  const hrefs = [...block.matchAll(/href="([^"]+)"/g)].map((m) => decode(m[1]));
  const want = [];
  if (book.author) {
    const author = String(book.author).replace(/\s+/g, ' ').trim();
    if (!text.includes(author)) want.push('author "' + author + '"');
  } else {
    want.push('the book has no author in the manifest');
  }
  if (book.license) {
    const license = String(book.license).replace(/\s+/g, ' ').trim();
    if (!text.includes(license)) want.push('licence "' + license + '"');
  } else {
    want.push('the book has no licence in the manifest');
  }
  if (book.licenseUrl) {
    if (!hrefs.some((h) => h === book.licenseUrl)) want.push('licence link ' + book.licenseUrl);
  } else {
    want.push('the book has no licence URL in the manifest');
  }
  if (book.sourceUrl) {
    if (!hrefs.some((h) => h === book.sourceUrl)) want.push('source link ' + book.sourceUrl);
  } else {
    want.push('the book has no source URL in the manifest');
  }
  if (want.length) problems.push([label, 'the block is missing ' + want.join(', ')]);
}

for (const book of books) {
  if (glossaries[book.id]) {
    checkPage('/book/' + book.id + '/glossary/', book.id, [join(BUILD, 'book', book.id, 'glossary', 'index.html')]);
  }
}

for (const section of manifest.sections || []) {
  const label = '/book/' + section.book + '/' + section.chapter + '/' + section.slug + '/';
  checkPage(label, section.book, candidatePaths(section.book, section.chapter, section.slug));
}

for (const [page, detail] of problems.slice(0, 40)) console.log('  ' + page + ': ' + detail);
if (problems.length > 40) console.log('  ... and ' + (problems.length - 40) + ' more');
console.log(
  'check_attribution: ' +
    checked +
    ' page(s) checked, ' +
    problems.length +
    ' problem(s), ' +
    missingPages +
    ' page(s) with no built file (the usual cause is a build older than the manifest; not counted as failures).'
);

if (checked === 0) {
  // Every page in the manifest was missing from build/. That is a build that did
  // not produce the site, not a clean run.
  console.log('check_attribution: no page in the manifest was found in ' + BUILD + '/, so this checked nothing. Refusing to pass.');
  process.exitCode = 1;
}
if (problems.length) process.exitCode = 1;
