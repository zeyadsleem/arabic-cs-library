import manifest from './generated/manifest.json';
import glossaries from './generated/glossaries.json';
import { withBasePath } from './html.js';

export const library = manifest;
export const books = manifest.books;

export const bookPath = (book) => withBasePath(`/book/${book}`);

export const sectionPath = (book, chapter, slug) =>
  withBasePath(`/book/${book}/${chapter}/${slug}`);

export const getBook = (id) => books.find((book) => book.id === id) || null;

// A book published on its own independent site has no sections in the library,
// so its book page has nothing to read. Six translations are published that
// way; for them the read call-to-action goes to that site instead.
export const hasSections = (book) =>
  (book.chapters || []).some((chapter) => chapter.sections?.length);

export const readsOnOwnSite = (book) => !hasSections(book) && !!book.siteUrl;

export const readHref = (book) =>
  readsOnOwnSite(book) ? book.siteUrl : bookPath(book.id);

export const getPrevNext = (book, chapter, slug) => {
  const sections = manifest.sections.filter((item) => item.book === book);
  const index = sections.findIndex(
    (item) => item.chapter === chapter && item.slug === slug
  );
  return {
    prev: index > 0 ? sections[index - 1] : null,
    next: index >= 0 && index < sections.length - 1 ? sections[index + 1] : null,
  };
};

export const allSections = manifest.sections;

export const getGlossary = (book) => glossaries[book] || null;

export const glossaryPath = (book) => withBasePath(`/book/${book}/glossary`);
