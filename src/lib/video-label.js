/**
 * What a video block prints above its player.
 *
 * The map's `label` is the record: it carries the film's production number
 * ("الفيديو الخامس · مساعد Accepts") and the film report, the closing cards and
 * every row comparison read that stored string. The number is not a position in
 * the book, though: it was assigned in production order, so in Hono the pages
 * print 1, 21, 19, 35, 18 where the reader meets them in that order, and Ostep's
 * first lesson prints "الفيديو الرابع" because the three films before it are not
 * in the map. A number that claims a place in a sequence the book does not keep
 * is worse than no number, and nothing on the page uses it: navigation comes from
 * the manifest's own order, the captions never say it, and the accessible name is
 * the page title.
 *
 * So the page prints the name and drops the production number. Only that form is
 * dropped, and only when the token in front of the dot is a real ordinal: a
 * chapter coordinate ("الفصل الأول · الجزء الأول · ما هو البرهان؟") is a position
 * the book does keep, and "فيديو الفصل · الفحص" is a name, not a number. Anything
 * the matcher does not recognise is printed exactly as stored.
 */

const ONES = ['', 'الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع'];
const TEENS = ['', 'الحادي عشر', 'الثاني عشر', 'الثالث عشر', 'الرابع عشر', 'الخامس عشر', 'السادس عشر',
  'السابع عشر', 'الثامن عشر', 'التاسع عشر'];
const TENS = ['', '', 'العشرون', 'الثلاثون', 'الأربعون', 'الخمسون', 'الستون', 'السبعون', 'الثمانون', 'التسعون'];
const HEAD = ['', 'الحادي', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع'];

/** The ordinal words a production number is written with, 1 to 99. */
export const ORDINALS = (() => {
  const words = new Set();
  for (let n = 1; n <= 99; n += 1) {
    if (n < 10) words.add(ONES[n]);
    else if (n === 10) words.add('العاشر');
    else if (n < 20) words.add(TEENS[n - 10]);
    else {
      const tens = Math.floor(n / 10);
      const ones = n % 10;
      words.add(ones ? `${HEAD[ones]} و${TENS[tens]}` : TENS[tens]);
    }
  }
  return words;
})();

/** "الفيديو" and its ordinal, one or two words, then the middle dot and the name. */
const PRODUCTION_NUMBER = /^الفيديو (\S+(?: \S+)?) · (.+)$/;

/**
 * The text a page prints above its player: the stored label without a production
 * number in front of it.
 *
 * @param {string | null | undefined} label the map row's label
 * @returns {string} what the page shows; "" when the row has no label
 */
export function displayLabel(label) {
  const text = String(label ?? '').trim();
  const match = PRODUCTION_NUMBER.exec(text);
  if (!match || !ORDINALS.has(match[1])) return text;
  return match[2].trim();
}
