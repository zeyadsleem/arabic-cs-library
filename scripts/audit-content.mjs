import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { parse } from 'node-html-parser';

const argv = process.argv.slice(2);
const check = argv.includes('--check');
const positional = argv.filter((argument) => !argument.startsWith('--'));
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const directory = path.join(root, 'src/lib/generated/sections');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'src/lib/generated/manifest.json'), 'utf8'));
const books = new Map(manifest.books.map((book) => [book.id, book]));
const report = { sections: 0, books: {}, images: {}, missingImages: [], invalidImages: [], mismatchedImages: [], remoteImages: [], orphanImages: [] };
const imageCache = new Map();
const referencedImages = new Set();

function imageKind(buffer) {
  if (buffer.subarray(0, 4).toString() === 'RIFF' && buffer.subarray(8, 12).toString() === 'WEBP') return 'webp';
  if (buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) return 'png';
  if (buffer[0] === 255 && buffer[1] === 216 && buffer[2] === 255) return 'jpg';
  if (/^GIF8[79]a/.test(buffer.subarray(0, 6).toString())) return 'gif';
  const head = buffer.subarray(0, 4000).toString('utf8').trim();
  if (/<svg[\s>]/i.test(head)) return 'svg';
  if (buffer.subarray(4, 8).toString() === 'ftyp' && /avif|avis/.test(buffer.subarray(8, 32).toString())) return 'avif';
  if (/<html|<!doctype html/i.test(head)) return 'html';
  return 'unknown';
}

function visibleText(node) {
  if (['PRE', 'CODE', 'SCRIPT', 'STYLE'].includes(node.tagName) || node.classList?.contains('katex')) return '';
  if (node.nodeType === 3) return node.textContent;
  return (node.childNodes || []).map(visibleText).join(' ');
}

for (const filename of fs.readdirSync(directory).filter((file) => file.endsWith('.json'))) {
  const section = JSON.parse(fs.readFileSync(path.join(directory, filename), 'utf8'));
  const book = books.get(section.book);
  if (!book?.chapters) continue;
  report.sections += 1;
  const summary = report.books[book.id] ||= { sections: 0, images: 0, mathErrors: 0, issues: [], errorExamples: [] };
  summary.sections += 1;
  const document = parse(section.html);
  const text = visibleText(document);
  // Code blocks and inline code are already dropped by visibleText(). A quoted
  // span is the other place CJK or Cyrillic belongs: a chapter on character
  // encoding has to print 算法, and a Go lesson quotes a Japanese string. Only
  // unquoted prose is checked, so a stray foreign run in the text still fails.
  const quotedSpan = /"[^"\n]{0,200}"|“[^”\n]{0,200}”|«[^»\n]{0,200}»|`[^`\n]{0,200}`/g;
  const unquotedText = text.replace(quotedSpan, ' ');
  const patterns = {
    replacementCharacter: /\ufffd/g,
    privateUseCharacter: /[\ue000-\uf8ff]/g,
    conversionPlaceholder: /(?:IMAGE|CODE)\d+END/g,
    latexCommand: /\\(?:begin|end|includegraphics|aosafigure|aosatable|section|subsection|caption|ref|label|textbf|textit|footnote|todo)\b/g,
    rawCallout: /:::/g,
    headingAttribute: /\{#[^}\s]+\}/g,
    foreignScript: /[\u3400-\u9fff\u0400-\u04ff]/g
  };
  for (const [kind, pattern] of Object.entries(patterns)) {
    const haystack = kind === 'foreignScript' ? unquotedText : text;
    const hits = [...haystack.matchAll(pattern)];
    if (hits.length) summary.issues.push({ file: filename, kind, count: hits.length, examples: hits.slice(0, 3).map((hit) => haystack.slice(Math.max(0, hit.index - 70), hit.index + 150).replace(/\s+/g, ' ')) });
  }
  const errors = document.querySelectorAll('.katex-error, .math-unrendered');
  summary.mathErrors += errors.length;
  for (const error of errors.slice(0, 3)) {
    if (summary.errorExamples.length < 8) summary.errorExamples.push({ file: filename, tex: error.textContent, error: error.getAttribute('title') || error.getAttribute('data-math-error') });
  }
  for (const image of document.querySelectorAll('img')) {
    summary.images += 1;
    const src = image.getAttribute('src') || '';
    const reference = { book: book.id, file: filename, src };
    if (/^https?:/.test(src)) {
      report.images.remote = (report.images.remote || 0) + 1;
      report.remoteImages.push(reference);
      continue;
    }
    if (src.startsWith('data:')) { report.images.embedded = (report.images.embedded || 0) + 1; continue; }
    let pathname;
    try {
      pathname = decodeURIComponent(new URL(src.trim(), `https://library.invalid/arabic-cs-library/book/${book.id}/${section.chapter}/${section.slug}/`).pathname).replace(/^\/arabic-cs-library(?=\/)/, '');
    } catch {
      report.invalidImages.push({ ...reference, reason: 'invalid URL' }); continue;
    }
    const target = path.resolve(root, `static/${pathname.replace(/^\//, '')}`);
    if (!target.startsWith(path.join(root, 'static') + path.sep)) {
      report.invalidImages.push({ ...reference, reason: 'outside static' }); continue;
    }
    report.images.local = (report.images.local || 0) + 1;
    let inspected = imageCache.get(target);
    if (!inspected) {
      if (fs.existsSync(target)) {
        const bytes = fs.readFileSync(target);
        inspected = { kind: imageKind(bytes), path: path.relative(root, target), bytes: bytes.length, head: bytes.subarray(0, 60).toString('hex') };
      } else inspected = { kind: 'missing', path: path.relative(root, target) };
      imageCache.set(target, inspected);
    }
    if (inspected.kind === 'missing') report.missingImages.push({ ...reference, ...inspected });
    else if (['html', 'unknown'].includes(inspected.kind)) report.invalidImages.push({ ...reference, ...inspected });
    else if (inspected.kind !== path.extname(target).slice(1).toLowerCase().replace('jpeg', 'jpg')) report.mismatchedImages.push({ ...reference, ...inspected });
    else referencedImages.add(path.relative(root, target));
  }
}
report.images.uniqueLocalFiles = imageCache.size;

// Files the site ships but never shows. Every other check here runs from a
// reference to a file, so a figure whose image line was lost during an import
// leaves nothing behind to notice it. This is reported and not failed on: the
// re-scoping of every asset and the LaTeX-in-place work legitimately retired
// several hundred files, so only a human can tell a retired file from a lost one.
const staticImages = path.join(root, 'static', 'images');
const orphans = new Map();
for (const entry of fs.readdirSync(staticImages, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const stack = [path.join(staticImages, entry.name)];
  while (stack.length) {
    const current = stack.pop();
    for (const child of fs.readdirSync(current, { withFileTypes: true })) {
      const childPath = path.join(current, child.name);
      if (child.isDirectory()) stack.push(childPath);
      else if (!referencedImages.has(path.relative(root, childPath))) {
        const relative = path.relative(staticImages, childPath).split(path.sep);
        const book = relative[0];
        const found = orphans.get(book) || { book, count: 0, files: [] };
        found.count += 1;
        found.files.push(relative.slice(1).join('/'));
        orphans.set(book, found);
      }
    }
  }
}
report.orphanImages = [...orphans.values()].sort((a, b) => b.count - a.count);
const serialized = JSON.stringify(report, null, 2) + '\n';
console.log(`Audited ${report.sections} sections across ${Object.keys(report.books).length} books. Images: ${JSON.stringify(report.images)}`);
console.log(`Missing image references: ${report.missingImages.length}; invalid: ${report.invalidImages.length}; mismatched MIME: ${report.mismatchedImages.length}`);
console.log(`Unreferenced images shipped: ${report.orphanImages.reduce((sum, entry) => sum + entry.count, 0)} (${report.orphanImages.map((entry) => `${entry.book} ${entry.count}`).join(', ') || 'none'})`);
// Report only, and deliberately so: a Latin word pasted into an Arabic
// sentence is the signature of a bad translation import, but the detector is
// young and its free-standing bucket is still a reading list. It prints its
// count here and never adds to failures until the signal has been reviewed.
try {
  const foreign = execFileSync(process.execPath, [path.join(root, 'scripts/check-foreign-tokens.mjs'), '--all', '--summary'], {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  }).trim();
  console.log(foreign);
} catch (error) {
  const detail = (error.stdout || '').trim() || error.message.split('\n')[0];
  console.log(`Foreign-token scan did not run: ${detail}`);
}
for (const [id, book] of Object.entries(report.books)) {
  if (book.issues.length || book.mathErrors) console.log(`${id}: ${book.mathErrors} math errors, ${book.issues.reduce((sum, issue) => sum + issue.count, 0)} text artifacts (${[...new Set(book.issues.map((issue) => issue.kind))].join(', ')})`);
}
// The report goes to stdout unless a path is given, so the check stays runnable
// on a machine that has no scratch directory of ours.
if (positional[0]) {
  fs.mkdirSync(path.dirname(positional[0]), { recursive: true });
  fs.writeFileSync(positional[0], serialized);
  console.log(`Full report: ${positional[0]}`);
}

// A code fence that shows a literal escape where indentation or a character
// belongs (a \\t at the start of a line, or a \\u003c left over from double
// encoding) renders as visible text in the reader. Escapes inside string
// literals and LaTeX commands are legitimate, so only leading escapes count.
report.escapeArtifacts = [];
const walkMarkdown = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walkMarkdown(full);
    return entry.name.endsWith('.md') ? [full] : [];
  });
for (const file of walkMarkdown(path.join(root, 'content'))) {
  const text = fs.readFileSync(file, 'utf8');
  const book = path.relative(path.join(root, 'content'), file).split(path.sep)[0];
  for (const fence of text.matchAll(/```[^\n]*\n([\s\S]*?)```/g)) {
    let lineNumber = 0;
    for (const line of fence[1].split('\n')) {
      lineNumber += 1;
      if (/^(?:\\[tn])+/.test(line) || line.includes('\\u003c') || line.includes('\\u003e')) {
        report.escapeArtifacts.push({
          book,
          file: path.relative(root, file),
          line: lineNumber,
          sample: line.slice(0, 60),
        });
      }
    }
  }
}
// Fence integrity. A fence marker must stand on a line of its own, and every
// fence must close. A closing fence glued to the last line of a code block
// (`}``` `) never closes: the prose after it renders as code, and a page that
// ends inside a fence loses its last third to a code block. The counts below are
// the courses still carrying that damage, one line each, so the check is a
// ratchet: a course not listed may not have any, and a listed course may not get
// worse. Delete the line when the course is repaired.
const KNOWN_BROKEN_FENCES = {
  'patterns-dev': { glued: 329, unclosed: 23, note: 'repaired in the patterns-dev heading branch' },
  'sicp': { glued: 50, unclosed: 0, note: 'repaired in the sicp heading branch' },
  'ostep': { glued: 24, unclosed: 0, note: 'not repaired yet' },
  'dive-into-systems': { glued: 36, unclosed: 0, note: 'not repaired yet' },
  'kinney': { glued: 16, unclosed: 5, note: 'owner is repairing' },
  'open-workbook-cryptology': { glued: 16, unclosed: 0, note: 'not repaired yet' },
  'mooc': { glued: 10, unclosed: 0, note: 'not repaired yet' },
  'algorithms-unplugged': { glued: 2, unclosed: 0, note: 'not repaired yet' },
  'missing-semester': { glued: 2, unclosed: 0, note: 'not repaired yet' },
  'introtcs': { glued: 1, unclosed: 0, note: 'not repaired yet' },
  'ocaml-manual': { glued: 5, unclosed: 0, note: 'not repaired yet' },
};
const fences = { glued: {}, unclosed: {} };
for (const file of walkMarkdown(path.join(root, 'content'))) {
  const book = path.relative(path.join(root, 'content'), file).split(path.sep)[0];
  let inside = false;
  let glued = 0;
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    const trimmed = line.trim();
    if (trimmed.startsWith('```')) {
      inside = !inside;
      continue;
    }
    if (line.includes('```')) glued += 1;
  }
  if (glued) fences.glued[book] = (fences.glued[book] || 0) + glued;
  if (inside) fences.unclosed[book] = (fences.unclosed[book] || 0) + 1;
}
const damaged = [];
for (const file of walkMarkdown(path.join(root, 'content'))) {
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  let inside = false;
  lines.forEach((line, index) => {
    if (line.trim().startsWith('```')) {
      inside = !inside;
      return;
    }
    if (!inside && line.includes('\uFFFD')) {
      damaged.push({ file: path.relative(root, file), line: index + 1 });
    }
  });
}
console.log(`Replacement characters in prose: ${damaged.length}`);
const fenceTotals = {
  glued: Object.values(fences.glued).reduce((sum, value) => sum + value, 0),
  unclosed: Object.values(fences.unclosed).reduce((sum, value) => sum + value, 0),
};
console.log(
  `Code fences glued to a code line: ${fenceTotals.glued} in ${Object.keys(fences.glued).length} courses; ` +
    `pages ending inside a fence: ${fenceTotals.unclosed}`
);

console.log(`Code fences with literal escape text: ${report.escapeArtifacts.length}`);

if (check) {
  const failures = [];
  if (report.missingImages.length) failures.push(`${report.missingImages.length} missing image references`);
  if (report.invalidImages.length) failures.push(`${report.invalidImages.length} invalid image references`);
  if (report.mismatchedImages.length) failures.push(`${report.mismatchedImages.length} images whose format does not match their extension`);
  if (report.images.remote) failures.push(`${report.images.remote} images still loaded from a remote host`);
  if (report.escapeArtifacts.length) failures.push(`${report.escapeArtifacts.length} code fences showing literal \\t or \\u003c text`);
  for (const entry of damaged) failures.push(`${entry.file}:${entry.line} replacement character in prose`);
  for (const book of new Set([...Object.keys(fences.glued), ...Object.keys(fences.unclosed), ...Object.keys(KNOWN_BROKEN_FENCES)])) {
    const allowed = KNOWN_BROKEN_FENCES[book] || { glued: 0, unclosed: 0 };
    const glued = fences.glued[book] || 0;
    const unclosed = fences.unclosed[book] || 0;
    if (glued > (allowed.glued || 0)) failures.push(`${book}: ${glued} code fences glued to a code line (allowed ${allowed.glued || 0})`);
    if (unclosed > (allowed.unclosed || 0)) failures.push(`${book}: ${unclosed} pages end inside a fence (allowed ${allowed.unclosed || 0})`);
  }
  for (const [id, book] of Object.entries(report.books)) {
    if (book.mathErrors) failures.push(`${id}: ${book.mathErrors} unrendered formulas`);
    for (const kind of new Set(book.issues.map((issue) => issue.kind))) {
      const count = book.issues.filter((issue) => issue.kind === kind).reduce((sum, issue) => sum + issue.count, 0);
      failures.push(`${id}: ${count} ${kind} artifacts`);
    }
  }
  if (failures.length) {
    console.error(`\nContent audit failed:\n  ${failures.join('\n  ')}`);
    process.exit(1);
  }
  console.log('Content audit passed: no missing images, no unrendered formulas, no text artifacts.');
}
