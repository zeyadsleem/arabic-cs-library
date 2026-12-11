# introtcs — defects found while reading for terminology

Collected during the glossary and consistency passes. Each item is a defect in the
Arabic that a terminology pass does not fix: a damaged gloss, a sentence standing
where a name should be, or a spelling error. Page, line and the string as it stands.

## Damaged glosses

- `content/introtcs/lec_15_probability--index.md:611` — gloss for **factorial** reads
  «لتقريب دالة مضروب المعاويات». مضروب المعاويات is "the factorial of permutations",
  not the factorial function. The gloss now reads «لتقريب دالة المضروب»; the
  surrounding sentence is unchanged.
- `content/introtcs/lec_16_randomized_alg--index.md:16` — the gloss for
  **Canfield solitaire** is the sentence «ما احتمال أن تأتي لعبة كانفيلد» inside a
  quoted passage. The term is لعبة كانفيلد; making the gloss a name means rewriting
  the quoted sentence, so this one is logged and left alone.

## Names that are phrases rather than terms

- `content/introtcs/lec_00_0_preface--index.md:105` — **tractable** is glossed
  «قابلة للحلّ عمليًا», a predicate phrase. The course's name for it elsewhere, and
  in the glossary, is السهل المعالجة. Left as written because the page uses it as an
  adjective in running prose, not as a term.

## Spelling

- `content/introtcs/lec_19_cryptography--index.md:173` — «الأمنّ عبر الغموض» carries a
  shadda on the final letter of الأمنّ. Should be الأمن.
