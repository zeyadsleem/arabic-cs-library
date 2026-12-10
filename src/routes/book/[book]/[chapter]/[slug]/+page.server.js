import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

/**
 * Section bodies are build artifacts, not code: 2,863 JSON files holding the
 * rendered lesson HTML. Importing them through the module graph made Vite hold
 * every one of them at once, which is what pushed the build past the box's
 * memory. Reading the one section a page needs, at prerender time, keeps them
 * out of both bundles.
 */
export async function load({ params }) {
  const key = `${params.book}__${params.chapter}--${params.slug}.json`;
  try {
    const raw = await readFile(join('src/lib/generated/sections', key), 'utf8');
    return { content: JSON.parse(raw) };
  } catch (err) {
    if (err.code === 'ENOENT') return { content: null };
    throw err;
  }
}
