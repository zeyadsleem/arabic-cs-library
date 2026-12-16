import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Every glossary page must print the attribution of the book it belongs to.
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

const manifest = JSON.parse(readFileSync(MANIFEST, 'utf8'));
const glossaries = JSON.parse(readFileSync(GLOSSARIES, 'utf8'));
const books = manifest.books || [];

const problems = [];
let checked = 0;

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

for (const book of books) {
  if (!glossaries[book.id]) continue;
  checked += 1;
  const page = join(BUILD, 'book', book.id, 'glossary', 'index.html');
  if (!existsSync(page)) {
    problems.push([book.id, 'no built page at ' + page]);
    continue;
  }
  const html = readFileSync(page, 'utf8');
  const block = attributionBlock(html);
  if (!block) {
    problems.push([book.id, 'no attribution block on the page']);
    continue;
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
  if (want.length) problems.push([book.id, 'the block is missing ' + want.join(', ')]);
}

for (const [book, detail] of problems) console.log('  ' + book + ': ' + detail);
console.log(
  'check_glossary_attribution: ' + checked + ' glossary page(s), ' + problems.length + ' problem(s).'
);
if (problems.length) process.exitCode = 1;
