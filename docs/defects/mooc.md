# mooc: defects found while working on the course

## Titles with no English to align against

The heading pass wants `English (العربي)` in every title. Two pages have no English
title in the repo to put there: the frontmatter carries only the Arabic, the page
body does not repeat the title, and the slug is either absent or a name that
cannot be turned into a title without guessing. Both are left Arabic-only until
someone reads the source page.

- `content-src/mooc-translations/auxiliary--index.md:2` — `title: "عن هذه الدورة"`.
  No English slug: the file is `auxiliary--index.md`, and the Arabic title names
  the page ("about this course") rather than the source's own title. Needs the
  source page's title from programming-26.mooc.fi.
- `content-src/mooc-translations/part-4--1-vscode.md:2` —
  `title: "محرر Visual Studio Code ومفسر Python وأداة التنقيح المدمجة"`. The slug is
  `vscode`, which would give "VS Code" as the English title, and the page is about
  the editor, the Python interpreter and the built-in debugger. Guessing here
  would replace a correct Arabic title with a wrong English one.

## Prose still says تنقيح for debugging

The library decision is `debugging = تصحيح الأخطاء`, and the glossary and the
gloss sites now say so. About twenty prose mentions still read تنقيح, mostly as
`أداة التنقيح` (the debugger) and `التنقيح بعبارات الطباعة` (debugging with print
statements). Renaming those is an editorial pass over sentences, not a
terminology pass, so they are untouched. Worst offenders:
`part-2--1-programming_terminology.md`, `part-2--4-simple-loops.md`,
`part-3--1-loops-with-conditions.md`, `part-4--1-vscode.md`, `part-6--1-reading-files.md`.
