# Page titles and chapter labels

A page has one name. It is the `title` in the page's own frontmatter, and every
other place that needs to name the page uses it.

## Where the chapter label prints

`content/<book>-structure.json` carries two fields per chapter: `title` (the
English chapter name) and `titleAr` (the Arabic one). The build turns `titleAr`
into `chapterTitle` (`scripts/build-content.mjs`), and `chapterTitle` prints in
exactly one place on the site: the search result line,
`{bookTitle} · {chapterTitle}` in `src/routes/search/+page.svelte`.

Everything else already prints the page's own name or the English chapter name,
and none of them reads `titleAr`:

- the page's h1 and browser title: `section.title`, built from the page's
  frontmatter `title`
- the meta description: `section.title`, then `chapter.title`
- the reader's table of contents and the book's chapter list: `chapter.title`
- previous / next links: the neighbouring section titles

So a chapter label that differs from the page's own Arabic name is not a second
name on the page. It is a search result that names one thing and a page that
names another, and the reader pays for it by clicking through to a page that
renames itself. Keep `titleAr` equal to the page's own Arabic name.

Three tests assert `titleAr` is non-empty (`go-tasker`, `tanstack`,
`backend-first-principles`), so a chapter label is replaced, never deleted.

## Before you delete text from a title

Say what that text is the only copy of. A parenthetical that repeats the title
looks like decoration and may be the only Arabic on the page: on 15 December
2026 two kinney pages were cut from `Tailwind (Tailwind CSS: التنسيق بأدوات مساعدة)`
to `Tailwind`, which left a translated book with a Latin-only title and turned the
chain red. The same question catches the other failures of that day - what is this
the last copy of - the 171 pages a thin checkout deleted, and a generated file
whose source was not edited with it.

A count is a cheap check and a weak one. Counting Arabic letters in a title
before and after catches the case where they reach zero; a title with three
Arabic letters passes and can still be wrong. Read the pair.

## Generated books

For a book with a generator, the label belongs in the generator's source and in
the committed structure file, which a full build reproduces:

- backend-first-principles: `content-src/backend-first-principles/plan.json`
  (`videos[].titleAr`), and the page titles come from
  `content-src/backend-first-principles-translations/`
- hono: `scripts/lib/hono-chapters.mjs` (`HONO_CHAPTERS`)
- mooc, kinney, tanstack, go-production, go-tasker, go-tour, better-auth,
  frontend-architecture: their own build scripts under `scripts/`

## Who owns which field

A structure file holds two kinds of title, and for a generated book they can have
two different owners. A label edit that does not reach the owner is overwritten by
the next build, silently, and the page and its label part company again.

The list below is the `content` script in package.json, read line by line: a
script is in the table when that chain runs it and it writes a structure file.
`build-content` reads structure files and writes none; `build-go-tour` and
`build-better-auth` are in the chain and write none. Eight scripts in the chain
write one, and between them they cover nine books, because `build-tanstack.mjs`
runs over two.

| book | writes the chapter label (`titleAr`) | writes the section titles | a hand edit to the label |
| --- | --- | --- | --- |
| frontend-architecture | `import-frontend-architecture.mjs`, from its module labels | the same script | overwritten |
| hono | `HONO_CHAPTERS` in `scripts/lib/hono-chapters.mjs`, via `build-hono.mjs` | the page translations | overwritten |
| mooc | `MOOC_CHAPTERS` in `scripts/lib/mooc-translation.mjs`, via `build-mooc.mjs` | the page translations | overwritten |
| backend-first-principles | `videos[].titleAr` in `content-src/backend-first-principles/plan.json`, via `build-backend-first-principles.mjs` | the page titles | overwritten |
| kinney | nobody: hand-maintained | `build-kinney.mjs`, from the page translations | survives a build |
| tanstack-router | nobody: hand-maintained | `build-tanstack.mjs` | survives a build |
| tanstack-form | nobody: hand-maintained | `build-tanstack.mjs`, the same script | survives a build |
| go-production | nobody: hand-maintained | `build-go-production.mjs` | survives a build |
| go-tasker | nobody: hand-maintained | `build-go-tasker.mjs` | survives a build |

A book not in this table has no builder in the `content` chain writing its
structure file, so its structure file is hand-maintained whole.

The row that bit us on 15 December was mooc: the label lived in a constant in a
file nobody would think to open, so a page was renamed and its label was not, and
both looked fixed. frontend-architecture was missed in the first draft of this
table because nobody thought of its importer as a builder. Before editing a
chapter label, find its owner here; if the owner is a script or a constant, edit
that.

## A Latin name is a name

A page whose name is a proper noun keeps that name. `Hono`, `API`,
`HTTPException`, `Netlify`, `Vercel`, `Tencent CloudBase`,
`Alibaba Cloud Function Compute`, `Astro` and the rest print their Latin name
because that is what they are called; inventing an Arabic name for them would be
the defect, not the fix. Measured on 15 December 2026, 74 pages in the library
carry a Latin-only title, most of them hono's and aosabook's project names, so a
rule that demanded Arabic on every page would call all 74 broken.

## The sweep of 15 December 2026, and what was decided

A read-only sweep compared every page's own Arabic name with its chapter label
and every page's English name with its Arabic one. 62 pages carried two names,
and 59 more diverged between English and Arabic.

Recorded decisions, so they are not swept again:

- **Ten pages where the label named a different thing** were corrected to the
  page's own name: path, scanning, model-conceptueel, model-fysiek,
  threads-locks-usage, vm-beyondphys-policy, vm-beyondphys, obfuscation-math,
  searching-for-ranges, concatenated-keys. The last two needed more than a copy:
  المدىات is not an Arabic word, and concatenated-keys said *indexes* in English
  and *keys* in its own Arabic while its body writes فهرساً مُسلسلاً, so both the
  page and the label became الفهارس المُسلسلة.
- **Fifty-two pages carried two spellings of one name** and took the page's own.
  sql-where-clause-obfuscation is one of them: عتّم and عمّى are two roots for
  the same act of obscuring, and the page is internally on the first (its body
  says لتعتيم الشروط), so it is a spelling pair, not two concepts.
- **backend-first-principles/path is a false alarm.** Its Arabic says three
  stages and its body has exactly three, with the image captioned المراحل الثلاث;
  the English title lists four things because "Expectations" is the opening
  contract rather than a stage. Two true descriptions of one page. Leave it.
- **sicp/c1 takes a number on both sides**: the page reads
  `Chapter 1 (الفصل 1: بناء التجريدات بالإجراءات)` and the chapter label
  الفصل 1: بناء التجريدات بالإجراءات. A numbered chapter heading is the house
  pattern. The other four sicp chapters still have the old shape.
- **Classes left alone, with their counts**: A1 (Arabic names the section
  differently from English) 15, A3 (one side adds or drops a clause) 20, T1
  (terminology differs between books) 6, A4 2 (one false alarm above, sicp
  numbered). These are the house voice or cross-book terminology, not defects on
  a page.
- **A2 (a word that means something else) was 16 pages** and is the only defect
  class in that set; they are corrected on the Arabic side.
