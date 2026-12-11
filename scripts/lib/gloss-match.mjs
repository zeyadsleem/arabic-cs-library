// Word-level matching for the gloss gate.
//
// The gate's plain substring test is too literal for phrases that are the same
// term in another shape: plural endings, hyphen versus space, and word order.
// This module answers one narrow question: does every word of the gloss appear
// inside a small window of the source, allowing a plural ending on either side
// and ignoring order within that window?
//
// The window is what keeps this honest. A word-by-word test over a whole page
// passes invented phrases whose words happen to occur somewhere in a long
// document; requiring the words to sit close together is what a real term does
// and what an invented one usually does not.

import { glossaryRowMatch } from './gloss-shapes.mjs';

const KEEP = new Set([
  'news',
  'series',
  'species',
  'means',
  'physics',
  'mathematics',
  'economics',
  'ethics',
  'analysis',
  'basis',
  'crisis',
  'status',
  'always',
]);

export function stem(word) {
  if (word.length <= 3) return word;
  if (KEEP.has(word)) return word;
  if (word.endsWith('ies') && word.length > 4) return `${word.slice(0, -3)}y`;
  if (word.endsWith('ss')) return word;
  if (word.endsWith('ses') || word.endsWith('ches') || word.endsWith('shes') || word.endsWith('xes') || word.endsWith('zes')) {
    return word.slice(0, -2);
  }
  // Words ending in -us or -is keep their final s: status is not "statu".
  if (word.endsWith('us') || word.endsWith('is')) return word;
  if (word.endsWith('s')) return word.slice(0, -1);
  return word;
}

export function words(text) {
  // Hyphen and space are the same separator here, on both sides.
  return text.split(/[\s-]+/).filter(Boolean);
}

/**
 * Smallest number of source tokens that covers every word of `term`, or
 * Infinity when the source lacks one of them.
 */
export function closestSpan(term, source) {
  const termWords = words(term).map(stem);
  if (!termWords.length) return Infinity;
  const need = new Map();
  for (const word of termWords) need.set(word, (need.get(word) || 0) + 1);
  const tokens = words(source).map(stem);
  const count = new Map();
  let have = 0;
  let left = 0;
  let best = Infinity;
  for (let right = 0; right < tokens.length; right += 1) {
    const word = tokens[right];
    if (need.has(word)) {
      const seen = (count.get(word) || 0) + 1;
      count.set(word, seen);
      if (seen === need.get(word)) have += 1;
    }
    while (have === need.size) {
      const span = right - left + 1;
      if (span < best) best = span;
      const leftWord = tokens[left];
      if (need.has(leftWord)) {
        const seen = count.get(leftWord) - 1;
        count.set(leftWord, seen);
        if (seen < need.get(leftWord)) have -= 1;
      }
      left += 1;
    }
    if (best <= need.size) break;
  }
  return best;
}

export const DEFAULT_WINDOW = 6;

/**
 * True when every word of `term` occurs within `window` tokens of the source.
 * Both arguments are expected in the gate's normalized form (lower case,
 * punctuation removed, hyphens already turned into spaces).
 */
export function everyWordPresent(term, source, window = DEFAULT_WINDOW) {
  return closestSpan(term, source) <= window;
}

// The Arabic folds, for a glossary row checked against the page it points at.
//
// The row's Arabic is a lemma and the page writes whatever shape its sentence
// needs: هجوم عدائي against هجمات عدائية, مخروط against المخاريط, عملية مرتبطة
// against عمليات مرتبطة بها, كلفة مُطفَّرة against التكلفة المطفرة. Each of those is
// the same term and none of them is a wrong headword, so the folds live in one
// place (scripts/lib/gloss-shapes.mjs, glossaryRowMatch) and this is the name the
// glossary-row test calls.
//
// tests/fixtures/gloss-arabic-normalisation.json carries 29 real pairs, one per
// fold and one per combination, copied out of content/mit-6100l and its glossary.
// That fixture is the acceptance test: a pair that stops matching is a fold that
// got looser or a row that drifted, and both are worth seeing.
export function arabicHeadwordPresent(headword, pageText) {
  return glossaryRowMatch(headword, pageText) !== null;
}
