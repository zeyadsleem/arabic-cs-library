# Discrete Mathematics: where each heading's English comes from

The pages are split per section (`ch_counting--secadvpie.md`) while
`content-src/discrete-math/` holds one English file per chapter
(`ch_counting.md`), so the heading checker cannot align this course and its
`clipped-arabic 0` says nothing here. Each pairing was read off the source by
hand, and this file is the record of it, written against the headings as they
now read on this branch.

## Read off the book's own source

| page | heading as it reads | source |
| --- | --- | --- |
| ch_intro--index | 0 Introduction and Preliminaries (مقدّمة) | `ch_intro.md` title |
| ch_logic--index | 1 Logic and Proofs (المنطق والبراهين) | `ch_logic.md` title |
| ch_graphtheory--index | 2 Graph Theory (نظرية الرسوم البيانية) | `ch_graphtheory.md` title |
| ch_counting--index | 3 Counting (العدّ) | `ch_counting.md` title |
| ch_sequences--index | 4 Sequences (المتتاليات) | `ch_sequences.md` title |
| ch_structures--index | 5 Discrete Structures Revisited (البنى الجبرية) | `ch_structures.md` title |
| preface--index | Improvements to the 4th Edition (تحسينات الطبعة الرابعة.) | `preface.md:8` |
| ch_counting--seccount-conc | Exercises: Chapter Review (تمارين: مراجعة الفصل) | `ch_counting.md:1938` |
| ch_graphtheory--secgt-conc | Exercises: Chapter Review (تمارين: مراجعة الفصل) | `ch_graphtheory.md:1943` |
| ch_logic--seclogic-conc | Exercises: Chapter Review (تمارين: مراجعة الفصل) | `ch_logic.md:2636` |
| backmatter--secaddtops-numbth | Divisibility (قسم فرعي: قابلية القسمة) | `backmatter.md:173` |
| backmatter--secaddtops-numbth | The Divisibility Relation (علاقة قابلية القسمة.) | `backmatter.md:177` |
| ch_graphtheory--secmatchings | Matching Condition (شرط التطابق.) | `ch_graphtheory.md:1871` |
| ch_structures--secstructures-sets | Notation (قسم فرعي: الترميز) | `ch_structures.md:8` |

The chapter pages carry the book's own numbers in the English half (`3
Counting`), because the source's chapter title includes the number and the
Arabic half does not. The Arabic stays whole in every row, chrome included: two
headings keep `قسم فرعي:` in front of the Arabic term, and that is the Arabic
as the translation left it.

Two rows dropped a Latin parenthetical that the Arabic half carried, under the
standard's lossless test: `قابلية القسمة (Divisibility)` and `علاقة قابلية
القسمة (Divisibility Relation)`, where every word of the parenthetical already
stands in the English half. Nothing else in those Arabic halves changed.

### One mistranslation corrected

`ch_structures--index` read `5 Discrete Structures Revisited (البنى الجبرية)`.
The Arabic said algebraic structures; the source's chapter title is Discrete
Structures Revisited, and the chapter is sets, functions and relations, not
groups and rings. That is a mistranslation rather than a difference of
emphasis, and a mistranslation is the case where the Arabic may change, so the
Arabic half now reads `البنى المتقطعة`. The English half was never the wrong
one: it follows the source and is unchanged. The course's structure file
(`content/discrete-math-structure.json`) carried the same two errors, the Arabic
`البنى الجبرية` and the English `Algebraic Structures` as the chapter's name, and
both are corrected there too, since the build reads chapter names from it.

## Generated headings: no source has them, so the choice is recorded here

The rule is the standard's: the plainest word a reader would use, the English
half matching the scope of the Arabic half, and the reason written down.

| English | Arabic | why |
| --- | --- | --- |
| Chapter Contents | محتوى الفصل | A chapter index listing its own sections. Not `Table of Contents`: that name belongs to the book-level list, and two different blocks should not share a name. Seven pages here, twenty-two in `mathematics-for-cs`, so the same choice applies there. |
| Discrete Mathematics | الرياضيات المتقطعة | The Arabic is the short form of the title, so the English half matches its scope rather than pairing the full fourth-edition title with a short Arabic. The edition is stated in the prose below the heading. |
| What's in This Part | ما في هذا الجزء | The source page carries no headings at all, so this one is ours. It reads as the source's own phrase for the block, not as a new label. |
| Publication Data | بيانات النشر | Same page, same reason. |
| Backmatter | ملاحق | The source's own structural word, kept as the heading and as the page title. The Arabic says the plain thing, ملاحق, which is what a reader sees; the English half is the word the book uses for the division. |

## Two frontmatter titles fixed alongside

`frontmatter--index`'s title read `Discrete MathematicsAn Open Introduction, 4th
Edition`: a space was missing between "Mathematics" and "An", left by the pass
that made the title bilingual. The source's title is `Discrete Mathematics An
Open Introduction, 4th Edition`, with no colon, so the fix restores the space
and nothing else. A reader sees it on the page and it would otherwise wait for a
pass that was not coming.

`backmatter--index`'s title was Arabic alone (`ملاحق`) while its heading had
both halves. It now reads `Backmatter (ملاحق)`, the same English half as the
heading on that page.

`preface--index`'s title read `Preface Preface (تصدير)`: the word was doubled
when the English half was added. It now reads `Preface (تصدير)`.
