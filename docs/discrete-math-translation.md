# Discrete Mathematics: where each heading's English comes from

The pages are split per section (`ch_counting--secadvpie.md`) while
`content-src/discrete-math/` holds one English file per chapter
(`ch_counting.md`), so the heading checker cannot align this course and its
`clipped-arabic 0` says nothing here. Each pairing was read off the source by
hand, and this file is the record of it.

## Read off the book's own source

| page | English | Arabic | source |
| --- | --- | --- | --- |
| ch_intro--index | Introduction | مقدّمة | `ch_intro.md` title |
| ch_logic--index | Logic and Proofs | المنطق والبراهين | `ch_logic.md` title |
| ch_counting--index | Counting | العدّ | `ch_counting.md` title |
| ch_sequences--index | Sequences | المتتاليات | `ch_sequences.md` title |
| ch_graphtheory--index | Graph Theory | نظرية الرسوم البيانية | `ch_graphtheory.md` title |
| ch_structures--index | Algebraic Structures | البنى الجبرية | `ch_structures.md` title |
| preface--index | Improvements to the 4th Edition. | تحسينات الطبعة الرابعة. | `preface.md:8` |
| ch_counting--seccount-conc | Exercises: Chapter Review | تمارين: مراجعة الفصل | `ch_counting.md:1938` |
| ch_graphtheory--secgt-conc | Exercises: Chapter Review | تمارين: مراجعة الفصل | `ch_graphtheory.md:1943` |
| ch_logic--seclogic-conc | Exercises: Chapter Review | تمارين: مراجعة الفصل | `ch_logic.md:2636` |
| backmatter--secaddtops-numbth | Divisibility | قسم فرعي: قابلية القسمة (Divisibility) | `backmatter.md:173` |
| backmatter--secaddtops-numbth | The Divisibility Relation. | علاقة قابلية القسمة (Divisibility Relation). | `backmatter.md:177` |
| ch_graphtheory--secmatchings | Matching Condition. | شرط التطابق. | `ch_graphtheory.md:1871` |
| ch_structures--secstructures-sets | Notation | قسم فرعي: الترميز | `ch_structures.md:8` |

## Generated headings: no source has them, so the choice is recorded here

The rule is the standard's: the plainest word a reader would use, the English
half matching the scope of the Arabic half, and the reason written down.

| English | Arabic | why |
| --- | --- | --- |
| Chapter Contents | محتوى الفصل | A chapter index listing its own sections. Not `Table of Contents`: that name belongs to the book-level list, and two different blocks should not share a name. Seven pages here, twenty-two in `mathematics-for-cs`, so the same choice applies there. |
| Discrete Mathematics | الرياضيات المتقطعة | The Arabic is the short form of the title, so the English half matches its scope rather than pairing the full fourth-edition title with a short Arabic. The edition is stated in the prose below the heading. |
| In This Part | ما في هذا الجزء | The source page carries no headings at all. |
| Publication Data | بيانات النشر | Same page, same reason. |
| Appendices | ملاحق | The source's title for this division is `Backmatter`, which is PreTeXt's structural name and reads as an error to anyone who does not build books. Where the source's word is jargon and the Arabic says the plain thing, the plain thing wins. |

The page title on `backmatter--index` was Arabic alone (`ملاحق`) and now carries
the same English.

## A typo fixed alongside

`frontmatter--index`'s title read `Discrete MathematicsAn Open Introduction, 4th
Edition`: a space was missing between "Mathematics" and "An", left by the pass
that made the title bilingual. Fixed here, in its own commit, because a reader
sees it on the page and it would otherwise wait for a pass that was not coming.
