// Word-level matching for the gloss gate.
//
// The gate's plain substring test is too literal for phrases that are the same
// term in another shape: plural endings, hyphen versus space, and word order.
// This module answers one narrow question: does every word of the gloss appear
// in the source, allowing a plural ending on either side and ignoring order?
// It is deliberately not a fuzzy match: a word that is absent stays absent, so
// a gloss the source never uses is still a miss.

export function stem(word) {
  if (word.length <= 3) return word;
  if (word.endsWith('ies') && word.length > 4) return `${word.slice(0, -3)}y`;
  if (word.endsWith('ss')) return word;
  if (word.endsWith('ses') || word.endsWith('ches') || word.endsWith('shes') || word.endsWith('xes') || word.endsWith('zes')) {
    return word.slice(0, -2);
  }
  if (word.endsWith('s')) return word.slice(0, -1);
  return word;
}

export function words(text) {
  // Hyphen and space are the same separator here, on both sides.
  return text.split(/[\s-]+/).filter(Boolean);
}

/**
 * True when every word of `term` occurs in `source`, comparing stems.
 * Both arguments are expected in the gate's normalized form (lower case,
 * punctuation removed, hyphens already turned into spaces).
 */
export function everyWordPresent(term, source) {
  const termWords = words(term);
  if (!termWords.length) return false;
  const sourceStems = new Set(words(source).map(stem));
  return termWords.every((word) => sourceStems.has(stem(word)));
}
