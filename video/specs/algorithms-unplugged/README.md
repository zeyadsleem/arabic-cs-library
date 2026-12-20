# algorithms-unplugged

## Rights

The book's row in `video/licences.tsv` records "none stated" with
`source_states_no_licence = yes`, and the owner's standing permission of
16 December covers every book whose source states no licence. This book is
ordinary work: specs, films and builds are not held.

## Shape

Forty-eight pages: front matter, preface, four part openers, forty-one chapters,
back matter. Every page is `<chapter-key>--index.md`; the spec's `id` is
`algorithms-unplugged/<chapter-key>` and `provenance.page` names the page.

The conventions are the book's own, read off `ch01_binary_search.json` (the one
film this book already has, and the one spec nobody may edit):

- `head_left` is `Algorithms Unplugged (الخوارزميات بدون حاسوب)`.
- `head_right` spells the unit out: `Chapter two (الفصل الثاني)`,
  `Part one (الجزء الأول)`, `Front matter (مقدّمة الكتاب)`, `Preface (تصدير)`.
- Scene ids are `algorithms-unplugged-<short>-pNN`, where the short form is
  `chNN`, `partN`, `front`, `preface` or `back`.
- A title card, teaching sections, a takeaway, then a closing card that hands to
  the next page in reading order. Its `title` is the destination page's own
  printed Arabic title (the Arabic half of that page's frontmatter title, split
  at the last balanced parenthesis), and its `title_en` is that page's printed
  English. The byline ends in the same Arabic title.
- The licence line is this book's `required_credit`: no marker, since the row
  carries `marker_required` empty.
- Every teaching scene runs 32 words or more; no narration opens on a bare waw.

## Reading order

frontmatter, preface, part1, ch01 … ch10, part2, ch11 … ch21, part3,
ch22 … ch31, part4, ch32 … ch41, backmatter.
