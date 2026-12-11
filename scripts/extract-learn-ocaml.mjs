/** Extract learn-ocaml's per-page English from the epub the repository already
 * carries, so `scripts/check-glosses.mjs` can verify the course's glosses.
 *
 * The epub is the input and it is committed. The text written here is derived:
 * it lands under content-src/learn-ocaml/extracted/, which is gitignored, and
 * `pnpm content` regenerates it, so CI verifies the same text a reader of this
 * branch would.
 *
 * The extraction is deterministic: entries are read in the archive's own order,
 * the chapter pages follow the epub's chapter numbering (mainch1 … mainchN),
 * and the tag stripping is a fixed sequence of replacements with no dependence
 * on locale, time or network.
 */
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const epub = path.join(root, 'content-src/learn-ocaml/lpo.epub');
const outDir = path.join(root, 'content-src/learn-ocaml/extracted');

/** Minimal ZIP reader: the epub's central directory, then each entry's bytes. */
function readZip(file) {
  const buf = fs.readFileSync(file);
  const eocd = buf.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
  if (eocd < 0) throw new Error(`${file}: not a zip archive`);
  const count = buf.readUInt16LE(eocd + 10);
  let offset = buf.readUInt32LE(eocd + 16);
  const entries = new Map();
  for (let i = 0; i < count; i += 1) {
    if (buf.readUInt32LE(offset) !== 0x02014b50) throw new Error(`${file}: bad central directory at ${offset}`);
    const method = buf.readUInt16LE(offset + 10);
    const compressedSize = buf.readUInt32LE(offset + 20);
    const nameLength = buf.readUInt16LE(offset + 28);
    const extraLength = buf.readUInt16LE(offset + 30);
    const commentLength = buf.readUInt16LE(offset + 32);
    const localOffset = buf.readUInt32LE(offset + 42);
    const name = buf.subarray(offset + 46, offset + 46 + nameLength).toString('utf8');
    entries.set(name, { method, compressedSize, localOffset });
    offset += 46 + nameLength + extraLength + commentLength;
  }
  return {
    names: [...entries.keys()],
    read(name) {
      const entry = entries.get(name);
      if (!entry) return null;
      const local = entry.localOffset;
      if (buf.readUInt32LE(local) !== 0x04034b50) throw new Error(`${file}: bad local header for ${name}`);
      const nameLength = buf.readUInt16LE(local + 26);
      const extraLength = buf.readUInt16LE(local + 28);
      const start = local + 30 + nameLength + extraLength;
      const raw = buf.subarray(start, start + entry.compressedSize);
      if (entry.method === 0) return raw.toString('utf8');
      if (entry.method === 8) return zlib.inflateRawSync(raw).toString('utf8');
      throw new Error(`${file}: unsupported compression ${entry.method} for ${name}`);
    },
  };
}

const strip = (html) =>
  html
    .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/g, ' ')
    .replace(/<\/(p|div|h[1-6]|li|tr|pre)>/g, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/[ \t]+/g, ' ');

const structure = JSON.parse(fs.readFileSync(path.join(root, 'content/learn-ocaml-structure.json'), 'utf8'));
const zip = readZip(epub);
const chapters = zip.names
  .filter((name) => /mainch\d+\.html$/.test(name))
  .sort((a, b) => Number(/(\d+)/.exec(path.basename(a))[1]) - Number(/(\d+)/.exec(path.basename(b))[1]));

// The book's chapter order is the published page order. Front and back matter
// have no chapter file of their own, so they stay unmapped rather than guessed.
const pages = structure.chapters.map((chapter) => chapter.key).filter((key) => key !== 'frontmatter' && key !== 'preface' && key !== 'references');
if (pages.length !== chapters.length) {
  throw new Error(`learn-ocaml: ${pages.length} chapter pages against ${chapters.length} epub chapters`);
}

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });
for (const [index, key] of pages.entries()) {
  const name = chapters[index];
  const body = strip(zip.read(name));
  fs.writeFileSync(path.join(outDir, `${key}--index.md`), `<!-- extracted from ${name} of lpo.epub; derived, not authored -->\n${body}`);
}
console.log(`learn-ocaml: extracted ${pages.length} chapter sources from lpo.epub`);
