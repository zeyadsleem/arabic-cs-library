import { error } from '@sveltejs/kit';
import { building } from '$app/environment';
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

export async function load({ params }) {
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
  const data = { book, chapter, section, prev, next, sectionPath };
  if (building) {
    const { readFile } = await import('node:fs/promises');
    try {
      data.content = JSON.parse(
        await readFile(`src/lib/generated/sections/${params.book}__${params.chapter}--${params.slug}.json`, 'utf8'),
      );
    } catch {
      /* the server load reports the missing section at runtime */
    }
  }
  return data;
}
