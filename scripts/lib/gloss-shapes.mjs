// The shapes a gloss can take in this library, and the folding that decides
// whether two names are the same name.
//
// Both checkers import this: check-term-variants.mjs compares names across a
// course, check-glosses.mjs checks that a gloss's English appears in the source.
// They were reading different shapes before, which is how a course could be
// clean in one and invisible in the other.
//
// A gloss site is a pair: bold, italic, plain in prose, or a heading, English on
// one side and Arabic on the other, in either order. Everything else in a page
// is prose. The folding here is spelling, not naming: case, article, plural,
// possessive, hyphen, diacritics, hamza forms, clitics, and a pronoun or a
// conjunction only when the remainder is already another name for the same term.

import fs from 'node:fs';
import path from 'node:path';

export const ARABIC = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
export const LATIN = /[A-Za-z]/;

export const DIACRITICS = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;

export function normalizeArabic(text) {
  let out = '';
  let tanwin = false;
  for (const ch of text.normalize('NFC')) {
    // A tanwin is written on the letter before its alif (صفًّا, أصولاً): the
    // alif belongs to the case ending, so it goes with the diacritic. A shadda
    // may sit between the two, so the flag survives other marks.
    if ('\u064B\u064C\u064D'.includes(ch)) {
      tanwin = true;
      continue;
    }
    DIACRITICS.lastIndex = 0;
    if (DIACRITICS.test(ch)) continue;
    if (tanwin && ch === 'ا') {
      tanwin = false;
      continue;
    }
    tanwin = false;
    if ('أإآٱ'.includes(ch)) out += 'ا';
    else if (ch === 'ى') out += 'ي';
    else if (ch === 'ة') out += 'ه';
    else if (ch === 'ؤ') out += 'و';
    else if (ch === 'ئ') out += 'ي';
    else out += ch;
  }
  return out
    .replace(/[،؛.,:!?()"'«»\[\]{}]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Longest first: وال before ال. Only the article and the clitics that carry it:
// a single ب or ك is also the first letter of ordinary words (بيئة, كائنات), so
// stripping it would fold names that only look alike.

export const AR_PREFIXES = ['وال', 'فال', 'بال', 'كال', 'لل', 'ال'];

// The four normalisation rules, in the order they have to run. Each one was a
// false report or a hidden defect in the field, and each has a test in
// tests/term-variants-normalisation.test.mjs.

// 1. Diacritics and tatweel come off before anything is split into words.
//    Splitting on "not an Arabic letter" turns مُعامَل into three tokens, and a
//    term that then matches nothing reads as a missing term rather than a bug.
export function arabicTokens(text) {
  return normalizeArabic(text).split(' ').filter(Boolean);
}

// 2. Only ال is stripped, never a single-letter prefix. Stripping ل ب ك و ف to
//    handle attached prepositions turns لغة into غة and كتاب into تاب.
//    AR_PREFIXES holds no single letter, and the clitics it does hold carry the
//    article (وال، بال، كال), so what is left is still a whole word.
const PREFIX_FLOOR = { 'ال': 2 };

function stripArabicPrefix(word) {
  for (const prefix of AR_PREFIXES) {
    const floor = PREFIX_FLOOR[prefix] ?? 3;
    if (word.length - prefix.length >= floor && word.startsWith(prefix)) {
      return word.slice(prefix.length);
    }
  }
  return word;
}

export function arabicWordKey(word) {
  // 3. The article is stripped while the word still has the spelling the page
  //    gave it, before hamza folding turns الألياف into الالياف and the article
  //    stops looking like an article. The doubled article (الالتباسات) needs a
  //    second pass, and the strip runs again after folding because folding can
  //    uncover one (أ + ل).
  let w = String(word).trim();
  for (let pass = 0; pass < 2; pass += 1) {
    const stripped = stripArabicPrefix(w);
    if (stripped === w) break;
    w = stripped;
  }
  // Nothing is stripped after this point. Once the hamza is folded, the first
  // alef of a word like ألياف reads as ا and a second strip would eat it,
  // leaving ياف against a bare لياف: the two names would never meet. Rule 3
  // exists to stop exactly that, so the strip above is the only one.
  w = normalizeArabic(w).replace(/\s+/g, '');
  // 4. A case ending and a tanween are the same word: مشغّلاً against مشغّل,
  //    آثاراً against آثار. normalizeArabic already dropped the tanween and the
  //    alif that belongs to it; the trailing alif of the accusative is dropped
  //    here, on both sides, because both sides go through this function.
  if (w.length > 3 && w.endsWith('ا')) w = w.slice(0, -1);
  // Sound plurals: the feminine -ات (سجلات / سجل) and the masculine -ون / -ين
  // (متغيّرون / متغيّر). Broken plurals (أدوات / أداة, وكلاء / وكيل) are a
  // different word and are not folded; the docs say so.
  if (w.length - 2 >= 3 && w.endsWith('ات')) w = w.slice(0, -2);
  else if (w.length - 2 >= 3 && (w.endsWith('ون') || w.endsWith('ين'))) w = w.slice(0, -2);
  return w;
}

// A section number is not part of a name. A course that numbers its sections and
// bakes the number into the gloss ("1.6 تمارين", "10.13 تمارين") otherwise reads as
// two names for one term, and the report can only be cleared by editing a heading
// that is correct. The number comes off before anything is compared, the same way
// a heading's numbering does in check-headings.
const SECTION_NUMBER = /^[\s\u0660-\u0669\d]+(?:\.[\s\u0660-\u0669\d]+)*[.)]?\s+/;

export function stripSectionNumber(text) {
  return String(text).replace(SECTION_NUMBER, '');
}

export function arabicKey(text) {
  return arabicTokens(stripSectionNumber(text)).map(arabicWordKey).join(' ');
}

// Pronouns are folded only against a name that already exists for the same
// term, never on their own: أصولك folds onto أصول when both are in the run, and
// فرعي stays فرعي when nothing says فرع. This is the difference between "the
// same name in a possessive" and "a different word that ends the same way".

export const AR_PRONOUNS = ['ها', 'هم', 'هن', 'كم', 'كن', 'نا', 'ي', 'ك', 'ه'];

// A conjunction is part of an إضافة the pages write in full (زوج مفتاح وقيمة
// against زوج المفتاح والقيمة) while the glossary keeps the bare headword. و and
// ف are also the first letter of ordinary words (فيزيائية, ورقية), so they are
// stripped only when what is left is already another name for the same term in
// the same run, never on their own.

// The conjunction and the article can sit in either order: the page writes
// والقيم (وال + قيم once the article goes) and the headword is وقيم, so one
// pass strips و and leaves القيم, and the article strip has already run. Loop
// the two until the key stops changing, at most twice.
export function foldKey(key, known) {
  let current = key;
  for (let round = 0; round < 2; round += 1) {
    const before = current;
    current = foldConjunction(foldPronoun(current, known), known);
    if (current === before) break;
  }
  return current;
}

export function foldConjunction(key, known) {
  // No early return when the key is itself a known name: وقيم is a name in the
  // run and still has to fold onto قيم, or the two never meet. Only the
  // candidate has to be known, and a strip that leaves an unknown word is
  // refused, which is what keeps ورقية from folding onto رقية.
  const words = key.split(' ');
  for (let i = 0; i < words.length; i += 1) {
    for (const conjunction of ['و', 'ف']) {
      const word = words[i];
      // Only the known-set check keeps this honest: و and ف are the first letter
      // of ordinary words (فيزيائية, ورقية), so a strip is allowed only when what
      // is left is already a name for this term. A minimum length on top of that
      // blocked real pairs: وقيم is four letters and never folded onto قيم.
      if (word.length - 1 < 2 || !word.startsWith(conjunction)) continue;
      const candidate = [...words.slice(0, i), word.slice(1), ...words.slice(i + 1)].join(' ');
      if (known.has(candidate)) return candidate;
    }
  }
  return key;
}

export function foldPronoun(key, known) {
  const words = key.split(' ');
  const last = words[words.length - 1];
  for (const pronoun of AR_PRONOUNS) {
    if (last.length - pronoun.length < 3 || !last.endsWith(pronoun)) continue;
    // The word left behind goes back through the same normalisation: a
    // possessive on a plural (عناوينها) has to meet عناوين, which folds to the
    // same key as العناوين.
    const candidate = [...words.slice(0, -1), arabicWordKey(last.slice(0, -pronoun.length))].join(' ');
    if (known.has(candidate)) return candidate;
  }
  return key;
}

// ------------------------------------------- a glossary row against its page

// Four folds, each derived from an audit where a row was reported as a missing
// headword and was not missing at all. This is the complete list four agents
// arrived at independently; a fifth goes in the same place.
//
//   1. The definite article on both sides, and a clitic attached to either:
//      المتغيّر against متغيّر, والقيم against قيم. arabicWordKey folds these.
//   2. Number, sound and broken: وسيط against وسائط, كومة against أكوام, دالة
//      against دوال. A consonant skeleton folds all of them, which is why it is
//      the last fold and not the first.
//   3. A clitic word after the headword: عمليات مرتبطة بها against عملية مرتبطة.
//      The headword's words have to appear on the page in order, not adjacently.
//   4. A headword that is a substring of the page's own gloss counts, because a
//      page may elide the noun: غير القياسية for non-scalar object is correct.
//
// A headword carrying a Latin token (واجهة Web Animations) is compared without
// it, because the page writes the Latin name and the Arabic around it.

// The book talking about a term is not the book using it. A translator's note in
// a blockquote ("بالقابلية للقسمة على 4") was counted as the term's appearance and
// moved a glossary row onto the wrong page, so asides come out before the
// comparison.
//
// Blockquotes and footnote definitions come out. A caption and a parenthetical
// aside are the same argument, but they are left in on purpose: a gloss lives
// inside parentheses (**term (المصطلح)**), so stripping parentheses would delete
// the very thing being looked for, and a caption cannot be told from a sentence
// without reading the page. Blockquotes alone, as agreed.
export function stripBookAsides(text) {
  return String(text)
    .split('\n')
    .filter((line) => !/^\s*>/.test(line) && !/^\s*\[\^[^\]]+\]:/.test(line))
    .join('\n');
}

// The consonants of a word: long vowels, the article, the taa marbuta and the
// final haa come off, so وسائط and وسيط land on the same letters.
export function arabicSkeleton(word) {
  let w = arabicWordKey(word);
  w = w.replace(/[اوي]/g, '');
  w = w.replace(/ه$/, '');
  return w;
}

export function glossaryRowMatch(headword, pageText) {
  const page = arabicKey(stripBookAsides(pageText));
  if (!page) return null;
  const name = arabicKey(headword);
  if (name && page.includes(name)) return 'name';
  const arabicOnly = headword.replace(/[A-Za-z][A-Za-z0-9.()/+#-]*/g, ' ').trim();
  const arabicKeyOnly = arabicKey(arabicOnly);
  if (arabicKeyOnly && page.includes(arabicKeyOnly)) return 'latin-dropped';
  const tokens = arabicTokens(headword).filter((token) => ARABIC.test(token));
  if (!tokens.length) return null;
  const pageTokens = page.split(' ');
  let cursor = 0;
  const inOrder = tokens.every((token) => {
    const key = arabicWordKey(token);
    for (let i = cursor; i < pageTokens.length; i += 1) {
      if (pageTokens[i] === key) { cursor = i + 1; return true; }
    }
    return false;
  });
  if (inOrder) return 'tokens';
  const skeletons = new Set(pageTokens.map(arabicSkeleton).filter((s) => s.length >= 2));
  if (tokens.every((token) => skeletons.has(arabicSkeleton(token)))) return 'skeleton';
  // Fold 5, the loosest and therefore the last: the page writes a shorter form of
  // the same term. A page that prints ثوابت for شرط ثابت has dropped the head noun
  // and kept the word that carries the meaning; a page that prints البرامج for
  // برنامج معياري has pluralised and shortened it. Every word the page does print
  // has to belong to the headword, within one letter of its consonants.
  const headSkeletons = tokens.map(arabicSkeleton);
  const covered = pageTokens.every((pageToken) => {
    const pageSkeleton = arabicSkeleton(pageToken);
    if (pageSkeleton.length < 2) return false;
    return headSkeletons.some((head) => head.length >= 2 && withinOneEdit(head, pageSkeleton));
  });
  if (covered) return 'covered';
  return null;
}

// One insertion, deletion or substitution apart. Arabic plurals insert and drop a
// letter inside the word (برنامج / برامج), so the consonant skeletons of one term
// can differ by exactly one.
function withinOneEdit(a, b) {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i += 1; j += 1; continue; }
    edits += 1;
    if (edits > 1) return false;
    if (a.length > b.length) i += 1;
    else if (b.length > a.length) j += 1;
    else { i += 1; j += 1; }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}

// ------------------------------------------------- senses that split

// One English word can carry two senses the library has settled separately, and
// then two Arabic names are not a variant, they are two terms. The table of
// record is docs/term-variants.md, and this reads it rather than keeping a
// second copy in code: the doc is where a reviewer looks, so the doc is what the
// checker obeys.
//
// Table shape, one row per sense:
//   | English | Arabic | Sense | How to tell |
export function loadSenseSplits(root) {
  const file = path.join(root, 'docs', 'term-variants.md');
  if (!fs.existsSync(file)) return [];
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  const start = lines.findIndex((line) => /^##\s+senses that split/i.test(line));
  if (start < 0) return [];
  const byTerm = new Map();
  for (let i = start + 1; i < lines.length; i += 1) {
    const line = lines[i];
    if (/^##\s/.test(line)) break;
    if (!line.trim().startsWith('|')) continue;
    const cells = line.split('|').slice(1, -1).map((cell) => cell.trim());
    if (cells.length < 3) continue;
    if (/^:?-+:?$/.test(cells[0]) || /^english$/i.test(cells[0])) continue;
    const [en, ar, sense, how] = cells;
    if (!en || !ar) continue;
    const key = matchKey(en);
    if (!byTerm.has(key)) byTerm.set(key, { en, senses: [] });
    byTerm.get(key).senses.push({ ar, sense: sense || '', how: how || '', key: arabicKey(ar) });
  }
  return [...byTerm.values()].map((split) => ({
    ...split,
    keys: new Set(split.senses.map((sense) => sense.key)),
  }));
}

// True when every name a checker found for one English term is one of the
// settled senses of that term. Two names are then not a variant, they are two
// terms, and reporting them is a false positive nobody can clear: both pages are
// right and the only thing that knows it is the table.
export function splitCovers(split, keys) {
  if (!split || !keys.length) return false;
  return keys.every((key) => split.keys.has(key));
}

// ---------------------------------------------------- damaged tokens

// A rename must be token-level with explicit affix handling, never a substring
// replace. Arabic attaches the article, the conjunction and the pronoun to the
// same token and has no word boundary a regex can rely on, so a replace inside a
// word leaves a token that is not a word: الطريقةة came out of swapping تابع
// inside التابعة and passed every gate the library had.
//
// The test is the corpus itself. A token that appears exactly once in the whole
// course, and is one letter away from a word the course uses again and again, is
// a broken swap or a typo, and there is no other way to find it.

// Letters and the marks that sit on them. Arabic punctuation (، ؛ ؟) and the
// Arabic-Indic digits live inside the same Unicode block, so a class written as
// "the Arabic block" quietly glues a question mark onto the word before it, and
// then every token at the end of a sentence is rare.
export const AR_TOKEN_SOURCE = '[\\u0621-\\u063A\\u0640-\\u065F\\u0670-\\u06D3\\u06FA-\\u06FF]+';
const AR_TOKEN = new RegExp(AR_TOKEN_SOURCE, 'g');

const tokenKey = (token) => token.replace(DIACRITICS, '').replace(/\u0640/g, '');

export function countArabicTokens(texts) {
  const counts = new Map();
  for (const text of texts) {
    for (const token of String(text).match(AR_TOKEN) || []) {
      const key = tokenKey(token);
      if (!key) continue;
      counts.set(key, (counts.get(key) || 0) + 1);
    }
  }
  return counts;
}

// Precision over recall, on purpose. A first version that dropped the last
// letter of every rare token flagged 4614 tokens in kinney, almost all of them
// ordinary inflections (مستقبلا against مستقبل), and a report nobody can read is
// worse than no report. What is left is the damage a substring replace makes: a
// word with a letter glued onto its end.
export function repairCandidates(token) {
  const out = new Set();
  // A doubled taa marbuta (الطريقةة), and a letter doubled at the end.
  if (token.includes('ةة')) out.add(token.replace(/ةة/g, 'ة'));
  out.add(token.replace(/(.)\1$/, '$1'));
  // Dropping a trailing taa marbuta is not a repair: it is the feminine
  // inflection, and متقدمة against متقدم is ordinary Arabic, not damage.
  out.delete(token);
  return [...out].filter((candidate) => candidate.length >= 3);
}

export function suspectTokens(text, counts, { rare = 1, common = 3 } = {}) {
  const suspects = [];
  const seen = new Set();
  for (const token of String(text).match(AR_TOKEN) || []) {
    const key = tokenKey(token);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    if ((counts.get(key) || 0) > rare) continue;
    for (const candidate of repairCandidates(key)) {
      if ((counts.get(candidate) || 0) >= common) {
        suspects.push({ token: key, repair: candidate, repairCount: counts.get(candidate) });
        break;
      }
    }
  }
  return suspects;
}

export const KEEP_PLURAL = new Set([
  'news', 'series', 'species', 'means', 'physics', 'mathematics', 'economics',
  'ethics', 'analysis', 'basis', 'crisis', 'status', 'always', 'business', 'process',
]);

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

// The term as the page wrote it, with number kept: `variant` and `variants` are
// two terms, because a course may legitimately name them differently.

export function englishKey(text, keepArticle = false) {
  const words = text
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

// The key used to look a page's term up in the glossary: the same, with the
// plural folded. This is what catches a page that glosses `instances` or
// `prop's` against entries written `instance` and `props`.

export function matchKey(text) {
  return englishKey(text).split(' ').filter(Boolean).map(englishWordKey).join(' ');
}

export const tidy = (text) => text.replace(/\s+/g, ' ').trim();

// ------------------------------------------------------------------ discovery

export const BOLD_GLOSS = /\*\*\s*([^*\n]{1,120}?)\s*\(\s*([^()\n]{1,120}?)\s*\)([.,؛:])?\s*\*\*/g;
// Italic is a gloss shape too: xv6 writes every pair as *العمليّة (process)*.
// Single asterisk and single underscore, matched after the bold spans and the
// inline code are taken out, so **bold** is not read a second time as italic.
// Unemphasised pairs in running prose: الحالة العامة (global state). frontend-
// architecture writes every term this way. Off by default, because a bare
// parenthetical in Arabic prose is often a translation aside rather than a term.

export const AR_WORD = '[\\u0600-\\u06FF][\\u0600-\\u06FF\\u064B-\\u0652\\u0670\\u06D6-\\u06ED-]*';
// One to five Arabic words sitting immediately before the parenthesis, so the
// left half is the term and not the sentence it is in.
// A source path is not a term: /docs/concepts/client (العميل) is the page's own
// address, and every course imported from a docs site carries a heading like it.

export const SOURCE_PATH = /^\/[a-z0-9][a-z0-9\-_.\/]*$/i;

export const FILE_NAME = /\b[a-z0-9-]+\.(png|jpe?g|gif|webp|avif|svg|ico|mp4|mov|webm|pdf|zip|tar|gz|js|mjs|ts|tsx|jsx|json|css|html|md|py|go|rs|java|rb|sh|txt|csv|ya?ml|toml|lock|woff2?|ttf|eot)\b/i;

export const PLAIN_PAIR = new RegExp(`(${AR_WORD}(?:\\s+${AR_WORD}){0,4})\\s*\\(\\s*([^()\\n]{2,60}?)\\s*\\)`, 'g');

export const ITALIC_GLOSSES = [
  /(?<![*\w])\*([^*\n]{1,120}?)\*/g,
  /(?<![_\w])_([^_\n]{1,120}?)_(?!_)/g,
];

export const HEADING = /^(#{1,6})\s+(.+?)\s*$/;

// A section number in front of a name is the section's, not the term's:
// ٢٢.٢.١ إيجاد تعاود and إيجاد تعاود are one name.

export const ENUMERATION = /^[\u0660-\u0669\u06F0-\u06F9\d]+(?:\.[\u0660-\u0669\u06F0-\u06F9\d]+)*\.?\s*/;

// Heading chrome: the label a textbook puts in front of a structural heading.
// قسم 1.2 الاستلزامات and الاستلزامات are the same name, and Try it 1.3.1 is not a
// term at all. The shared list lives in scripts/heading-structure-patterns.json;
// until it lands, these are the labels the field reports named.

export const BUILTIN_STRUCTURE = [
  'قسم فرعي', 'قسم', 'الفصل', 'فصل', 'التمرين', 'تمرين', 'التمارين', 'الأمثلة', 'مثال',
  'شكل', 'الجدول', 'جدول', 'تعريف', 'مبرهنة', 'نتيجة', 'ملاحظة', 'تحذير', 'نشاط', 'الخلاصة',
  'القسم', 'التعريف', 'البرهان', 'التمرين', 'التمارين', 'المثال', 'الأمثلة', 'الشكل', 'النتيجة',
  'chapter', 'section', 'subsection', 'part', 'exercises', 'exercise', 'try it', 'theorem',
  'lemma', 'corollary', 'definition', 'example', 'examples', 'figure', 'table', 'axiom',
  'proof', 'note', 'warning', 'summary', 'review questions', 'programming exercise',
];

export function loadStructurePatterns(root) {
  const file = path.join(root, 'scripts/heading-structure-patterns.json');
  if (!fs.existsSync(file)) return null;
  try {
    const data = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (Array.isArray(data)) return { regexes: data, literals: [] };
    // The shared file carries the Arabic chrome as literal prefixes (قسم فرعي:)
    // and the English as regular expressions, because the two languages need
    // different anchoring.
    if (
      Array.isArray(data.arabicChromePrefixes) ||
      Array.isArray(data.englishStructural) ||
      Array.isArray(data.arabicChromeWithNumber)
    ) {
      // Two Arabic keys, because a bare noun is not safe as a blind prefix. The
      // first holds forms anchored by a colon or a dash, which cannot run into
      // the next word. The second holds bare nouns that may only be stripped
      // when a digit or a numbering mark follows, or الحل eats الحلقة.
      return {
        regexes: data.englishStructural || [],
        literals: data.arabicChromePrefixes || [],
        numbered: data.arabicChromeWithNumber || [],
      };
    }
    const list = data.patterns;
    return Array.isArray(list) && list.length ? { regexes: list, literals: [] } : null;
  } catch {
    return null;
  }
}

export function stripChrome(text) {
  let out = text;
  const shared = structurePatterns && !Array.isArray(structurePatterns) ? structurePatterns : null;
  // The shared list and the built-in one are merged, not swapped: the shared
  // file is the place to add a form, and the built-in list keeps the labels it
  // already covers until the shared one catches up.
  const builtinLiterals = BUILTIN_STRUCTURE.filter((p) => /[\u0600-\u06FF]/.test(p));
  const builtinRegexes = BUILTIN_STRUCTURE.filter((p) => !/[\u0600-\u06FF]/.test(p));
  const literals = [...new Set([...(shared ? shared.literals : []), ...builtinLiterals])];
  const regexes = [...new Set([...(shared ? shared.regexes : []), ...builtinRegexes])];

  // Arabic chrome arrives as literal prefixes, longest first so قسم فرعي: wins
  // over قسم. \b cannot be used: Arabic letters are not word characters, which
  // is why the first version of this never fired.
  for (const literal of [...literals].sort((a, b) => b.length - a.length)) {
    if (!out.startsWith(literal)) continue;
    // The label has to end where the label ends: القسم must not eat the first
    // letters of القسمة, and تعريف must not eat تعريفات.
    const rest = out.slice(literal.length);
    // A label written without its colon has to be followed by a number or a
    // colon to be a label: فصل is both "chapter" and "separation", and stripping
    // it from فصل المخاوف leaves a fragment that reads as a second name.
    const explicit = /[:.،؛]$/.test(literal);
    const allowed = explicit ? /^[\s\d\u0660-\u0669\u06F0-\u06F9:.،؛]|^$/ : /^\s*[:.،؛\d\u0660-\u0669\u06F0-\u06F9]|^$/;
    if (rest && !allowed.test(rest)) continue;
    out = rest.replace(/^[:.،؛]+\s*/u, '').trim();
    break;
  }
  // A bare noun from the shared list is only furniture when something numbers
  // it: الحل + ة is الحلقة (loop), not a solution heading.
  const numbered = [...new Set(shared ? shared.numbered || [] : [])];
  for (const literal of numbered.sort((a, b) => b.length - a.length)) {
    if (!literal || !out.startsWith(literal)) continue;
    const rest = out.slice(literal.length);
    if (rest && !/^\s*[:.،؛\-)\d\u0660-\u0669\u06F0-\u06F9]/u.test(rest)) continue;
    out = rest.replace(/^\s*[:.،؛\-)]*\s*/u, '').trim();
    break;
  }
  for (const pattern of regexes) {
    if (!pattern) continue;
    const arabic = /[\u0600-\u06FF]/.test(pattern);
    const source = pattern.startsWith('^')
      ? pattern
      : arabic
        ? `^\\s*(?:ال)?(?:${pattern})(?=[\\s:.:،؛]|$)`
        : `^\\s*(?:${pattern})\\b`;
    try {
      out = out.replace(new RegExp(source, 'iu'), '').trim();
      // A structural label is the same chrome with or without a number: the
      // shared file writes "theorem \\d" for a numbered heading, and a course
      // that writes "Testing" alone means the same furniture.
      if (pattern.includes('\\s+\\d')) {
        const relaxed = source.replace(/\\s\+\\d[^)]*/g, '');
        out = out.replace(new RegExp(relaxed, 'iu'), '').trim();
      }
    } catch {
      // A pattern the shared file wrote badly must not stop the run.
    }
  }
  // A label is often followed by a colon or by a section number's full stop, in
  // either digit set (2.6.13. and ٢.٦.١٣.).
  out = out.replace(/^[:.،؛]+\s*/u, '');
  // A step number is often followed by a dash or a bracket, and the separator
  // belongs to the numbering, not to the name: "2- مرحبًا", "2) مرحبًا" and
  // "مرحبًا" are one name, and leaving the dash behind made three.
  const numbering = out.match(ENUMERATION);
  if (numbering) {
    out = out.slice(numbering[0].length).replace(/^[-\u2013\u2014\u0640:.)\]]+\s*/u, '').trim();
  }
  out = out.replace(/^[:.،؛]+\s*/u, '');
  return out.replace(/[:.،؛!?]+$/u, '').trim();
}

export function splitGloss(left, right, maxWords) {
  const first = stripChrome(tidy(left.replace(/[*_`]/g, '')));
  const second = stripChrome(tidy(right.replace(/[*_`]/g, '')));
  // A single letter is a variable in a formula, not a term, and a backslash
  // means a LaTeX fragment got caught.
  if (first.length < 2 || second.length < 2) return null;
  if (/\\/.test(first) || /\\/.test(second)) return null;
  if (!first || !second) return null;
  // A bold span holding a markdown link is a link whose text happens to be
  // Arabic, not a term pair: **[تضييق الأنواع](https://…)**. A bolded index
  // entry is the same thing, and neither half of a term is ever bracketed.
  if (/[\[\]]/.test(first) || /[\[\]]/.test(second)) return null;
  // A file name is not a term: an image alt text or a link target shows up in a
  // bold span and looks like a pair to everything downstream.
  if (FILE_NAME.test(first) || FILE_NAME.test(second)) return null;
  if (SOURCE_PATH.test(first) || SOURCE_PATH.test(second)) return null;
  if (/https?:|www\./.test(first) || /https?:|www\./.test(second)) return null;
  const clean = (text) => text.split(' ').length <= maxWords + 2;
  // English on one side, Arabic on the other, and nothing of the other script
  // in either half: a bold Arabic sentence with an English parenthesis is a
  // note, not a gloss. The standard puts the English first, but ocaml-cs3110 is
  // authored Arabic prose and writes the pair the other way round
  // (**الصياغة (Syntax).**), so both orders are a gloss site.
  if (LATIN.test(first) && !ARABIC.test(first) && ARABIC.test(second) && !LATIN.test(second)) {
    if (first.split(' ').length > maxWords || !clean(second)) return null;
    return { en: first, ar: second, order: 'english-first' };
  }
  if (ARABIC.test(first) && !LATIN.test(first) && LATIN.test(second) && !ARABIC.test(second)) {
    if (second.split(' ').length > maxWords || !clean(first)) return null;
    return { en: second, ar: first, order: 'arabic-first' };
  }
  return null;
}

export function extractSites(files, { maxWords, withHeadings, withPlain, root }) {
  const sites = [];
  const stats = { boldSpans: 0, italicSpans: 0, headingSpans: 0, plainSpans: 0, colonSpans: 0 };
  for (const file of files) {
    const lines = fs.readFileSync(file, 'utf8').split('\n');
    let fenced = false;
    for (let i = 0; i < lines.length; i += 1) {
      let line = lines[i];
      if (/^\s*(```|~~~)/.test(line)) {
        fenced = !fenced;
        continue;
      }
      if (fenced) continue;
      const where = { file: path.relative(root, file), line: i + 1 };
      // Generated courses go through a markdown-to-HTML conversion, so a gloss
      // that is bold in the source arrives as <strong>. The same text has to be
      // read either way, or a converted course reports clean because nobody can
      // see it.
      const rendered = line
        .replace(/<(strong|b)\b[^>]*>/gi, '**')
        .replace(/<\/(strong|b)>/gi, '**')
        .replace(/<(em|i)\b[^>]*>/gi, '*')
        .replace(/<\/(em|i)>/gi, '*');
      if (rendered !== line) line = rendered;
      const heading = HEADING.exec(line);
      if (heading) {
        if (!withHeadings) continue;
        // A docs-site heading ends with an anchor: "## Install it (ثبّتها)
        // {#install-it}". The anchor is furniture, and leaving it on means the
        // closing parenthesis is not the end of the heading, so the pair never
        // parses and the whole course reads as unreadable.
        const headingText = heading[2].replace(/\s*\{#[^}]*\}\s*$/u, '');
        const paren = /^(.*?)\s*\(\s*([^()]+?)\s*\)\s*$/.exec(headingText);
        if (!paren) continue;
        // A numbered heading leads with its section number: 1.1.6 Conditional…
        const english = paren[1].replace(/^[\d.]+\s+/, '');
        stats.headingSpans += 1;
        const gloss = splitGloss(english, paren[2], maxWords);
        if (gloss) sites.push({ ...gloss, ...where, kind: 'heading' });
        continue;
      }
      BOLD_GLOSS.lastIndex = 0;
      let match;
      let rest = line;
      while ((match = BOLD_GLOSS.exec(line))) {
        stats.boldSpans += 1;
        let gloss = splitGloss(match[1], match[2], maxWords);
        if (!gloss) {
          // **term** (gloss), with the parentheses just outside the bold.
          const outside = /^\s*\(([^)]{1,80})\)/.exec(line.slice(match.index + match[0].length));
          if (outside) gloss = splitGloss(match[1], outside[1], maxWords);
        }
        if (!gloss) continue;
        // **concurrency (التزامن):** reads the same to a reader as the colon
        // outside the bold. Counted apart so the library can see how much of
        // itself is written that way.
        if (match[3] === ':') stats.colonSpans += 1;
        sites.push({ ...gloss, ...where, kind: 'prose', colon: match[3] === ':' });
      }
      // Everything the bold pass has already read, plus inline code, comes out
      // before italics are looked for.
      rest = line.replace(BOLD_GLOSS, ' ').replace(/`[^`\n]*`/g, ' ');
      let afterItalics = rest;
      for (const pattern of ITALIC_GLOSSES) {
        pattern.lastIndex = 0;
        let italics;
        while ((italics = pattern.exec(rest))) {
          stats.italicSpans += 1;
          const paren = /^(.*?)\s*\(\s*([^()]+?)\s*\)\s*$/.exec(italics[1]);
          if (!paren) continue;
          const gloss = splitGloss(paren[1], paren[2], maxWords);
          if (gloss) sites.push({ ...gloss, ...where, kind: 'italic' });
        }
        afterItalics = afterItalics.replace(pattern, ' ');
      }
      if (!withPlain) continue;
      PLAIN_PAIR.lastIndex = 0;
      let plain;
      while ((plain = PLAIN_PAIR.exec(afterItalics))) {
        stats.plainSpans += 1;
        const gloss = splitGloss(plain[1], plain[2], maxWords);
        if (gloss) sites.push({ ...gloss, ...where, kind: 'plain' });
      }
    }
  }
  return { sites, stats };
}

// ------------------------------------------------------------------- analysis

// Groups records by a key, then folds a name onto an existing name for the same
// term when the only difference is a pronoun suffix. The raw form kept for a
// name is the one that occurs most often, so the report shows what the pages
// mostly write.

let structurePatterns = null;

export function setStructurePatterns(patterns) {
  structurePatterns = patterns;
}
