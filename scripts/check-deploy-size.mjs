import { lstatSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

// This reads build output (build/index.html and what it references), so it runs at the end of
// npm run build and never in the content chain: check:library runs before the build exists, and
// a gate that lstats a file the build has not made yet fails every push for the wrong reason.
export const WARN_BYTES = 900_000_000;
export const BLOCK_BYTES = 980_000_000;
const images = /\.(?:avif|gif|ico|jpe?g|png|svg|webp)$/i;
const media = /\.(?:mp[34]|webm|ogg|wav|m4a)$/i;

function classify(name) {
  const parts = name.split('/');
  const [dir, slug] = parts;
  if (dir === 'quiz') return ['Quiz', null];
  if (dir === 'book' && parts.length >= 3) {
    return [parts.at(-1) === '__data.json' ? 'Book data JSON' : 'Book pages', slug];
  }
  if (dir === 'images' || images.test(name)) return ['Images', dir === 'images' && parts.length >= 3 ? slug : null];
  if (dir === 'media' || media.test(name)) return ['Media', dir === 'media' && parts.length >= 3 ? slug : null];
  if (dir === 'go-browser') return ['Go browser assets', null];
  if (dir === '_app') return ['App assets', null];
  return ['Other', null];
}

export function measureOutput(root) {
  if (!lstatSync(join(root, 'index.html')).isFile()) throw new Error('Expected a built site with a regular index.html');
  const buckets = new Map();
  const courses = new Map();
  const add = (map, key, length) => map.set(key, (map.get(key) ?? 0) + length);
  let bytes = 0;
  let files = 0;
  function walk(rel = '') {
    const dir = join(root, rel);
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const name = rel ? `${rel}/${entry.name}` : entry.name;
      if (entry.isDirectory()) walk(name);
      else if (entry.isFile()) {
        const length = lstatSync(join(root, name)).size;
        const [bucket, course] = classify(name);
        bytes += length;
        files++;
        add(buckets, bucket, length);
        if (course) add(courses, course, length);
      } else {
        throw new Error(`Unmeasurable output entry: ${name}`);
      }
    }
  }
  walk();
  const sort = (m) => [...m].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'en'));
  return { bytes, files, buckets: sort(buckets), courses: sort(courses) };
}

export function verdict(bytes) {
  if (bytes >= BLOCK_BYTES) return 'block';
  if (bytes >= WARN_BYTES) return 'warn';
  return 'pass';
}

const size = (value) => `${(value / 1e6).toFixed(2)} MB (${value.toLocaleString('en-US')} bytes)`;
export function checkDeploySize(root) {
  const report = measureOutput(root);
  console.log(`Published output: ${size(report.bytes)} across ${report.files.toLocaleString('en-US')} files`);
  console.log('By bucket:');
  for (const [name, bytes] of report.buckets) console.log(`  ${name}: ${size(bytes)}`);
  console.log('Largest courses (book pages/data + course images/media; quiz included in total only):');
  for (const [name, bytes] of report.courses.slice(0, 10)) console.log(`  ${name}: ${size(bytes)}`);
  const status = verdict(report.bytes);
  if (status === 'block') throw new Error(`Deployment blocked: at or above ${size(BLOCK_BYTES)}. Reduce the built output before publishing.`);
  if (status === 'warn') console.warn(`WARNING: Deploy is nearing its size guard (${size(WARN_BYTES)} warning; ${size(BLOCK_BYTES)} block).`);
  return report;
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  try {
    if (process.argv.length > 3) throw new Error('Usage: node scripts/check-deploy-size.mjs [build-directory]');
    checkDeploySize(resolve(process.argv[2] ?? 'build'));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
