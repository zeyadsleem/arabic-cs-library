import { error } from '@sveltejs/kit';
import { books, getBook, getGlossary, sectionPath } from '$lib/content.js';

export const entries = () =>
  import('$lib/content.js').then(({ books: all, getGlossary: gloss }) =>
    all.filter((book) => gloss(book.id)).map((book) => ({ book: book.id }))
  );

export async function load({ params }) {
  const book = getBook(params.book);
  const glossary = getGlossary(params.book);
  if (!book || !glossary) {
    throw error(404, 'No glossary for this book (لا يوجد معجم لهذا الكتاب)');
  }
  const terms = glossary.terms.map((term) => {
    const [chapterKey, slug] = String(term.firstPage || '').split('--');
    return {
      ...term,
      href: chapterKey
        ? sectionPath(params.book, chapterKey, slug || 'index')
        : null,
    };
  });
  return { book, glossary: { ...glossary, terms } };
}
