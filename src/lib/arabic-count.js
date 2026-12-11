/**
 * The counted noun for a number in Arabic.
 *
 * The label after a number changes with the number: a singular after zero, one
 * and two, a plural from three to ten, and the accusative singular from eleven
 * up. A fixed string is right for exactly one of those, which is how "0 مصدراً
 * في الطابور" shipped: correct for sixty, wrong for zero.
 *
 * Callers pass the five forms and get the one that fits the count. The 100s
 * follow the last two digits, which is what the digits on screen show.
 *
 * @param {number} count
 * @param {{ zero: string, one: string, two: string, few: string, many: string }} forms
 * @returns {string}
 */
export const countedNoun = (count, forms) => {
  const n = Math.abs(Math.trunc(Number(count) || 0));
  if (n === 0) return forms.zero;
  if (n === 1) return forms.one;
  if (n === 2) return forms.two;
  const last = n % 100;
  if (last >= 3 && last <= 10) return forms.few;
  return forms.many;
};
