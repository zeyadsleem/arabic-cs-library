/**
 * The counted noun for a number in Arabic.
 *
 * The label after a number changes with the number: a singular after zero, one
 * and two, a plural from three to ten, the accusative singular from eleven up,
 * and back to the genitive singular on exact multiples of a hundred (مئة مصدر,
 * مئتا مصدر, ألف مصدر). A fixed string is right for exactly one of those, which
 * is how "0 مصدراً في الطابور" shipped: correct for sixty, wrong for zero.
 *
 * Callers pass the forms and get the one that fits the count. Everything from a
 * hundred up follows the last two digits, which is what the digits on screen
 * show.
 *
 * @param {number} count
 * @param {{
 *   zero: string,
 *   one: string,
 *   two: string,
 *   few: string,
 *   many: string,
 *   hundred: string
 * }} forms
 * @returns {string}
 */
export const countedNoun = (count, forms) => {
  const n = Math.abs(Math.trunc(Number(count) || 0));
  if (n === 0) return forms.zero;
  if (n === 1) return forms.one;
  if (n === 2) return forms.two;
  if (n < 100) return n <= 10 ? forms.few : forms.many;
  // Past a hundred the last two digits decide, all the way down: 100 and 101
  // take the bare singular, 102 the dual, 103 to 110 the plural, and 111 up the
  // accusative singular.
  const last = n % 100;
  if (last === 0 || last === 1) return forms.hundred;
  if (last === 2) return forms.two;
  if (last <= 10) return forms.few;
  return forms.many;
};

/**
 * The counts the site shows in more than one place. The forms live here so the
 * home page and the about page cannot drift apart again: the about page shipped
 * its own hardcoded "60 كتاباً … و0 مصدراً", which is right for sixty and wrong
 * for zero.
 */
export const bookForms = {
  zero: 'كتاب مكتمل',
  one: 'كتاب واحد مكتمل',
  two: 'كتابان مكتملان',
  few: 'كتب مكتملة',
  many: 'كتاباً مكتملاً',
  hundred: 'كتاب مكتمل',
};

export const inProgressForms = {
  zero: 'كتاب قيد الإنجاز',
  one: 'كتاب واحد قيد الإنجاز',
  two: 'كتابان قيد الإنجاز',
  few: 'كتب قيد الإنجاز',
  many: 'كتاباً قيد الإنجاز',
  hundred: 'كتاب قيد الإنجاز',
};

/** Pages as a total: "12,767 صفحة مترجمة". */
export const pageTotalForms = {
  zero: 'صفحة مترجمة',
  one: 'صفحة مترجمة واحدة',
  two: 'صفحتان مترجمتان',
  few: 'صفحات مترجمة',
  many: 'صفحة مترجمة',
  hundred: 'صفحة مترجمة',
};

/** Pages of one book: "883 صفحة". */
export const pageForms = {
  zero: 'صفحة',
  one: 'صفحة واحدة',
  two: 'صفحتان',
  few: 'صفحات',
  many: 'صفحة',
  hundred: 'صفحة',
};

/** Sections on their own: "2859 قسماً". */
export const sectionOnlyForms = {
  zero: 'قسم',
  one: 'قسم واحد',
  two: 'قسمان',
  few: 'أقسام',
  many: 'قسماً',
  hundred: 'قسم',
};

/** Sections as a reading path: "6 أقسام للقراءة". */
export const sectionForms = {
  zero: 'قسم للقراءة',
  one: 'قسم واحد للقراءة',
  two: 'قسمان للقراءة',
  few: 'أقسام للقراءة',
  many: 'قسماً للقراءة',
  hundred: 'قسم للقراءة',
};

export const sourceForms = {
  zero: 'مصدر في الطابور',
  one: 'مصدر واحد في الطابور',
  two: 'مصدران في الطابور',
  few: 'مصادر في الطابور',
  many: 'مصدراً في الطابور',
  hundred: 'مصدر في الطابور',
};

export const visibleBookForms = {
  zero: 'لا كتاب',
  one: 'كتاب واحد',
  two: 'كتابان',
  few: 'كتب',
  many: 'كتاباً',
  hundred: 'كتاب',
};

/** Counts read the same way everywhere: 12767 shows as 12,767. */
export const formatCount = (count) =>
  Number(count || 0).toLocaleString('en-US');
