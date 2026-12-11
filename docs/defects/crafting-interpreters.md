# Defects found while doing the terminology pass: crafting-interpreters

The terminology pass is a labelling pass, so these were recorded rather than fixed inside it.
Every row it recorded has since been repaired, and the table that held them is gone.

129 rows were recorded across twelve pages, most of them on `representing-code` (19),
`statements-and-state` (18), `control-flow` (18), `scanning-on-demand` (13) and `functions` (12).
Eleven of them were repaired in the pull request that closed the labelling pass (#229), and the
rest in the repair pass that followed (#230).

How each row was closed:

- The spelling, agreement, duplication and run-together rows were repaired where they stood, with
  no change to what the sentence says.
- The rows that changed what a sentence says were rendered from the page's English source, not
  from the broken Arabic. Two examples: "don't freak out" is لا تفزع, and "memory was expensive"
  is كانت الذاكرة باهظة الثمن. The source's own wording decided the Arabic, and where the source
  is ambiguous the sentence is listed below rather than guessed at.
- The rows that were already fixed by earlier passes were removed, since a row that says "the text
  as it stands" is wrong once the text has changed.

Nothing is open.

## Naming pass (terms/crafting-interpreters-naming)

Glosses that were a sentence fragment rather than a name. The gloss itself now carries the entry's
word; the fragment is left for a prose pass, since a terminology change does not rewrite sentences.

- `content/crafting-interpreters/control-flow--index.md:258`: `**short-circuit (يتجاهلان قصير الدائرة)**` — a sentence ("they ignore short-circuit") where a name belongs.
- `content/crafting-interpreters/jumping-back-and-forth--index.md:278`: `**short-circuit (يتقاصران قصورًا)**` — same term, same kind of fragment.
- `content/crafting-interpreters/the-lox-language--index.md:387`: `**short-circuit (يتحقّقان شرطاً ويقفان مبكّراً)**` — same term, same kind of fragment.
- `content/crafting-interpreters/local-variables--index.md:149`: `**lexeme (اللمحة)**` — اللمحة is a glance, not the term.
- `content/crafting-interpreters/methods-and-initializers--index.md:110`: `**lexeme (المُعجم)**` — المُعجم is a lexicon, not the term.
- `content/crafting-interpreters/scanning--index.md:19`: `**scanning (مسحاً)**` — adverbial accusative where a name belongs.

This file lives here rather than under `content/crafting-interpreters/` because every `.md` in a
course directory is treated as a page by `check-glosses.mjs` and the content build.

Fragment glosses found in the same pass, batch 5:

- `content/crafting-interpreters/a-map-of-the-territory--index.md`: `**declaration (تصريحٍ)**` — tanween on a gloss that should be the bare entry name; now `التصريح`.
- `content/crafting-interpreters/appendix-ii--index.md`: `**scope (نطاقاً)**` — accusative adverbial where a name belongs; now `النطاق`.
- `content/crafting-interpreters/representing-code--index.md`: `**instance methods (طُرقَ نسخ)**` — a two-word phrase with case endings where a name belongs; now `طرق النسخ`.
