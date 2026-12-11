import { base } from '$app/paths';
import { error } from '@sveltejs/kit';
import { browser } from '$app/environment';
import { getBook, getPrevNext, sectionPath } from '$lib/content.js';

export const entries = () =>
  import('$lib/content.js').then(({ books }) =>
    books
      .filter((book) => book.chapters)
      .flatMap((book) =>
        book.chapters.flatMap((chapter) =>
          chapter.sections.map((section) => ({
            book: book.id,
            chapter: chapter.key,
            slug: section.slug,
          }))
        )
      )
  );

export async function load({ params, fetch }) {
  const book = getBook(params.book);
  if (!book || !book.chapters) {
    throw error(404, 'الكتاب غير موجود');
  }
  const chapter = book.chapters.find((item) => item.key === params.chapter);
  if (!chapter) {
    throw error(404, 'الفصل غير موجود');
  }
  const section = chapter.sections.find((item) => item.slug === params.slug);
  if (!section) {
    throw error(404, 'القسم غير موجود');
  }
  const { prev, next } = getPrevNext(params.book, params.chapter, params.slug);
  const key = `${params.book}__${params.chapter}--${params.slug}.json`;
  let content;
  if (!browser) {
    // Server-side (including prerender): read the same bytes shipped to the browser, one lesson at a time.
    const { readFile } = await import('node:fs/promises');
    content = JSON.parse(await readFile(`src/lib/generated/sections/${key}`, 'utf8'));
  } else {
    const response = await fetch(`${base}/lesson-payload/${encodeURIComponent(key)}`);
    if (!response.ok) throw error(response.status, 'تعذّر تحميل بيانات الدرس');
    content = await response.json();
  }
  return { book, chapter, section, content, prev, next, sectionPath };
}
