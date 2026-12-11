# SICP: defects found while labelling

Collected during the terminology pass. Not fixed inside a labelling diff; each gets its own pass.

- `c1-building-abstractions-with-procedures--1-2`: the footnotes are misnumbered against the source. Footnotes 29-40 on this page carry text that belongs to chapter 5 (the explicit-control evaluator, the compiler, register-machine details), while the sentences that cite them are about 1.2. The conversion left the footnote text alone; whoever fixes the numbering should compare against `content-src/sicp/c1-building-abstractions-with-procedures/1-2.md` footnote by footnote.
| c1-building-abstractions-with-procedures--1-2.md:509 | the word before خوارزميّتين is written with a tatweel attached to it | the tatweel belongs to Latin words only; this one is glued to an Arabic word and should be dropped |

## Footnotes that are still in English

The split in 9d89c13 gave every page the definition for its number from whichever
chapter was read last, so chapter 5's notes stood on pages in chapters 1-4. The
wrong definitions are now replaced with each chapter's own text, but chapter 3's
notes 1-41 were never translated: their Arabic does not exist in the repo. Those
notes are now the source's English in place of the wrong Arabic, so a reader can
see the gap instead of reading another chapter's note. Each needs a translation.

Pages and note numbers still in English (41 notes):

- `c3-modularity-objects-and-state--3-2`: 12, 13, 14, 15
- `c3-modularity-objects-and-state--3-3`: 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33
- `c3-modularity-objects-and-state--3-4`: 34, 35, 36, 37, 38, 39, 40, 41
- `c3-modularity-objects-and-state--index`: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11

The earlier entry about `c1-building-abstractions-with-procedures--1-2` is fixed:
its notes 29-48 now carry chapter 1's text, the same repair applied to the 15
other pages that had another chapter's notes.

Five of the English notes carry `$undefined$` where the source has a formula
(`c3-modularity-objects-and-state--3-3` 26 and 33, `--3-5` 63 and 68,
`--index` 6). That is the original import's math conversion failing on those
sentences, not the footnote repair; the text around it is the source's. Each
needs its formula put back from `content-src/sicp/`.
