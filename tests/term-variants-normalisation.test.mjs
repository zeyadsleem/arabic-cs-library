import test from 'node:test';
import assert from 'node:assert/strict';

import {
  arabicKey,
  arabicTokens,
  arabicWordKey,
  countArabicTokens,
  glossaryRowMatch,
  loadSenseSplits,
  stripBookAsides,
  suspectTokens,
} from '../scripts/lib/gloss-shapes.mjs';

// The four normalisation rules of the shared matcher, one test each. Every one of
// them was a false report or a hidden defect in the field: crafting-interpreters
// lost twelve of twenty-three reported rows to the first two, and a bulk rename
// in kinney produced الطريقةة, which only a token test can see.

test('rule 1: diacritics and tatweel come off before a headword is split into words', () => {
  // Splitting first turns مُعامَل into three tokens, and the term then matches
  // nothing, which reads as a missing term rather than as a bug.
  assert.deepEqual(arabicTokens('مُعامَل'), ['معامل']);
  assert.equal(arabicTokens('مُعامَل').length, 1);
  assert.equal(arabicKey('مُعامَل'), arabicKey('معامل'));
  // Tatweel is the same word too: كتـاب.
  assert.equal(arabicTokens('كتـاب').length, 1);
  assert.equal(arabicKey('كتـاب'), arabicKey('كتاب'));
});

test('rule 2: only ال is stripped, never a single-letter prefix', () => {
  // Stripping ل ب ك و ف to handle attached prepositions turns لغة into غة and
  // كتاب into تاب.
  assert.equal(arabicWordKey('لغة'), 'لغه');
  assert.notEqual(arabicWordKey('لغة'), 'غه');
  assert.equal(arabicWordKey('كتاب'), 'كتاب');
  assert.notEqual(arabicWordKey('كتاب'), 'تاب');
  // The clitics that carry the article still strip, because what is left is a
  // whole word: والتخزين and التخزين meet.
  assert.equal(arabicKey('والتخزين'), arabicKey('التخزين'));
});

test('rule 3: the article is stripped before hamza folding', () => {
  // Folded first, الألياف reads as الالياف and the article looks like part of
  // the word, so the bare form never meets the definite one.
  assert.equal(arabicKey('الألياف'), arabicKey('ألياف'));
  // And it does not over-strip into a fragment: folding first would leave ياف.
  assert.notEqual(arabicWordKey('الألياف'), 'ياف');
  // The doubled article lands on the same key as the bare headword.
  assert.equal(arabicKey('الالتباسات'), arabicKey('التباسات'));
});

test('rule 4: a case ending and a tanween are the same word', () => {
  assert.equal(arabicKey('مشغّلاً'), arabicKey('مشغّل'));
  assert.equal(arabicKey('آثاراً جانبية'), arabicKey('آثار جانبية'));
  assert.equal(arabicKey('أصولاً'), arabicKey('أصول'));
  // A word that genuinely ends in alif keeps its length when it is short: با is
  // not a word, but باب must not become with a stripped alif.
  assert.equal(arabicWordKey('باب'), 'باب');
});

test('a settled sense split is read from docs/term-variants.md, not from code', () => {
  const splits = loadSenseSplits(process.cwd());
  const acknowledgment = splits.find((split) => split.en === 'acknowledgment');
  assert.ok(acknowledgment, 'the acknowledgment split is missing from docs/term-variants.md');
  // Both senses, and the two Arabic names are the ones the table records.
  assert.equal(acknowledgment.senses.length, 2);
  assert.deepEqual([...acknowledgment.keys].sort(), [arabicKey('إقرار'), arabicKey('شكر وتقدير')].sort());
  // The first-mention form is part of the record, not left to the reader.
  assert.ok(acknowledgment.senses.some((sense) => sense.how.includes('إقرار بالاستلام')));
});

test('a token a rename broke is found by its corpus rarity', () => {
  const corpus = ['الطريقة الأولى', 'الطريقة الثانية', 'استخدم الطريقة نفسها', 'الطريقة الثالثة', 'الطريقة الرابعة'];
  const counts = countArabicTokens(corpus);
  const suspects = suspectTokens('بواني المكوّنات الطريقةة.', counts);
  assert.equal(suspects.length, 1);
  assert.equal(suspects[0].token, 'الطريقةة');
  assert.equal(suspects[0].repair, 'الطريقة');
  // A word the corpus uses is not a suspect, and neither is a one-off word that
  // is not one letter away from a word the corpus uses.
  assert.deepEqual(suspectTokens('هذه الطريقة جيدة', counts), []);
  assert.deepEqual(suspectTokens('اسم علم غريب', counts), []);
});

test('a glossary row matches its page through the four folds, and a real gap still misses', () => {
  const page = 'استخدام Intersection Observer لتحسين الأداء. المكوّنات المُتحكَّم بها هنا. '
    + 'دوال التأكيد مفيدة. عمليات مرتبطة بها كثيرة. وسائط وأكوام وحالات ومسائل. غير القياسية للكائن.';
  // The name as written, and the article on the page's form.
  assert.equal(glossaryRowMatch('المكوّن المُتحكَّم به', page), 'name');
  // A singular lemma against a broken plural on the page.
  for (const headword of ['دالة التأكيد', 'وسيط', 'كومة', 'حالة', 'مسألة']) {
    assert.ok(glossaryRowMatch(headword, page), `${headword} should match`);
  }
  // A clitic word after the headword, and a headword inside the page's own gloss.
  assert.ok(glossaryRowMatch('عملية مرتبطة', page));
  // A real gap still misses: the page glosses the activity, not the term.
  assert.equal(glossaryRowMatch('مراقب التقاطع', page), null);
  assert.equal(glossaryRowMatch('كلمة', page), null);
});

test('a blockquote is the book talking about the term, not using it', () => {
  const quoted = 'نكتب الشرط هكذا.\n> بالقابلية للقسمة على 4: أي أن الباقي صفر.\nثم نمضي.';
  // The headword appears only inside the blockquote, so the page does not carry it.
  assert.equal(glossaryRowMatch('القابلية للقسمة على 4', quoted), null);
  // The same words in the page's own prose are a hit.
  const prose = 'نكتب الشرط هكذا: بالقابلية للقسمة على 4، أي أن الباقي صفر.';
  assert.ok(glossaryRowMatch('القابلية للقسمة على 4', prose));
  // A footnote definition is the same kind of aside.
  const footnote = 'نتحدث عن الأعداد.\n[^1]: بالقابلية للقسمة على 4 تعني الباقي صفر.';
  assert.equal(glossaryRowMatch('القابلية للقسمة على 4', footnote), null);
});
