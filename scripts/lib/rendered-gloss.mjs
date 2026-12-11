/** What a reader sees for a stored translation, and the glosses inside it.
 *
 * A translation may carry a gloss written `**English (عربي)**`. The builders that
 * understand glosses render those markers as a strong tag, so a check that asks
 * whether the Arabic reached the page has to compare the page against the
 * resolved text, not against the stored source: comparing the two reports every
 * glossed paragraph as untranslated, which reads as missing Arabic that is
 * sitting on the page.
 */

/** The stored translation with its gloss markers resolved to plain text. */
export const resolvedText = (translation) => String(translation || '').replace(/\*\*([^*]+)\*\*/g, '$1');

/** The glosses a stored translation carries, in the order they appear. */
export const glossTexts = (translation) =>
  [...String(translation || '').matchAll(/\*\*([^*]+)\*\*/g)].map((match) => match[1]);
