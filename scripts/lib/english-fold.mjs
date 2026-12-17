// The English spelling folds, in one place.
//
// Two gates read English terms out of the same glossaries, and until now each
// folded them its own way: check-term-variants took the plural off word by word
// (one plural as one plural, ies to y, a possessive dropped), while
// check-term-collisions folded the whole phrase with a single regex and stripped
// "es" from any word that ended in "es". So "address space" and "address spaces"
// reached two different keys, the collision gate reported a term against its own
// plural, and the pair was then closed with a record instead of being seen as the
// bug it was. The fold lives here now and both gates import it, so they cannot
// drift apart again.

export const KEEP_PLURAL = new Set([
  'news', 'series', 'species', 'means', 'physics', 'mathematics', 'economics',
  'ethics', 'analysis', 'basis', 'crisis', 'status', 'always', 'business', 'process',
]);

// One English word, plural folded. A short word is left alone (box, cow), a
// word that is plural-looking but is not (process, analysis) is listed above, a
// plural comes off as one plural and not as two letters: boxes, processes,
// classes, but packages, spaces and traces lose one s, and a word ending in ss
// keeps it.
export function englishWordKey(word) {
  let w = word.toLowerCase();
  // Possessive: prop's, props', users’.
  w = w.replace(/['’]s$/, '').replace(/s['’]$/, '');
  if (w.length <= 3 || KEEP_PLURAL.has(w)) return w;
  if (w.endsWith('ies') && w.length > 4) return `${w.slice(0, -3)}y`;
  if (w.endsWith('ss')) return w;
  if (/(ses|ches|shes|xes|zes)$/.test(w)) return w.slice(0, -2);
  if (w.endsWith('us') || w.endsWith('is')) return w;
  if (w.endsWith('s')) return w.slice(0, -1);
  return w;
}

// A phrase as a gate compares it, with number kept: `variant` and `variants` are
// two terms, because a course may legitimately name them differently. Case,
// punctuation, hyphens, underscores and slashes are spelling, not naming, so
// hash-table, hash table and hash_table are one term; a leading article comes off
// unless it is the whole term.
export function englishPhraseKey(text, keepArticle = false) {
  const words = String(text ?? '')
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[-_/]+/g, ' ')
    .replace(/[^a-z0-9'.#+\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean)
    .map((word) => word.replace(/^['"`]+|['"`.,;:!?]+$/g, ''))
    .filter(Boolean);
  if (!keepArticle) {
    while (words.length > 1 && ['a', 'an', 'the'].includes(words[0])) words.shift();
  }
  return words.join(' ');
}

// The key a page's term is looked up with: the phrase key with the plural folded
// word by word. This is what lets a page that glosses `instances` or `prop's` meet
// the entries `instance` and `props`, and it is the key both gates now use to
// decide that two English strings are one term.
export function englishMatchKey(text) {
  return englishPhraseKey(text).split(' ').filter(Boolean).map(englishWordKey).join(' ');
}

// The key the collision gate compares two English terms with.
//
// An English compound is written joined, hyphened or spaced, and the same book
// uses more than one of them: hash table, hash-table, hashtable; back end,
// backend; display name, displayName; name servers, nameservers. Space placement
// inside a compound is spelling, not naming, so this key drops the spaces
// entirely and the gate reads those three as one term. The variants gate does not
// use it, on purpose: there the question is whether one book's page glosses a term
// the way that book's own glossary writes it, and a book that spells the compound
// two ways is worth seeing rather than folding away.
export function englishCompoundKey(text) {
  return englishMatchKey(text).replace(/\s+/g, '');
}
