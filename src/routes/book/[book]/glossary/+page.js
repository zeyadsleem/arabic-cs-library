import { error } from '@sveltejs/kit';
import { books, getBook, getGlossary } from '$lib/content.js';

export const entries = () =>
  import('$lib/content.js').then(({ books: all, getGlossary: gloss }) =>
    all.filter((book) => gloss(book.id)).map((book) => ({ book: book.id }))
  );

export async function load({ params }) {
  const book = getBook(params.book);
  const glossary = getGlossary(params.book);
  if (!book || !glossary) {
    throw error(404, 'لا يوجد معجم لهذا الكتاب');
  }
  return { book, glossary };
}
