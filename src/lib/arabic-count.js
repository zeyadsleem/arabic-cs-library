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
