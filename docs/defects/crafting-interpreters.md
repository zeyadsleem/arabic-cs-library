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
