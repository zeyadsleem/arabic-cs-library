# Course glossary: the one home for term pairs

Every course has one glossary file. Agents write that file and nothing else; no agent invents its own glossary shape, its own file name, or its own URL.

## The file

`content/<course>/glossary.json` — committed with the course's pages, in the same pull request that settles the terms.

```json
{
  "course": "sicp",
  "source": "Structure and Interpretation of Computer Programs",
  "updated": "2026-12-10",
  "terms": [
    {
      "en": "computational process",
      "ar": "عمليّة حسابيّة",
      "firstPage": "c1-building-abstractions-with-procedures--index",
      "firstSection": "1.1",
      "note": "the owner's settled rendering; do not re-translate on later pages"
    }
  ]
}
```

Fields, all required except `note`:

- `en` — the English term exactly as the source uses it, lower case unless the source capitalises it.
- `ar` — the settled Arabic rendering as a headword: the term itself, with no definite article and no case ending, whatever form the sentence on the page needed.
- `firstPage` — the content file slug of the page that **defines or glosses** the
  term, without `content/<course>/` and without `.md`. It is not literally the
  first place the string appears: a glossary link sends a reader somewhere to
  learn what the term means, and an incidental mention in an earlier chapter is a
  worse answer than the page that settles it. Two corollaries follow, and both
  have produced false reports in audits:
  - An earlier mention that is a **different sense of the same spelling** does not
    count at all. درجة as a grade in a course gradebook is not درجة as the degree
    of a polynomial, and the second page is the one the row points at.
  - A row whose page writes the term in another **number** is pointing at the right
    page. The headword is a lemma, so it stays singular while the sentence needs
    the plural: دالة التأكيد in the row and دوال التأكيد in a heading are one term.
- `firstSection` — the section number a reader would look for it under (`1.1`, `4.3`), when the course numbers sections.
- `note` — one line, only when the pair needs a warning: two renderings on the same page, an exception, a term that resists the rule.

Rules:

- **A headword is the term, not the sentence's rendering.** `ar` holds the term as a dictionary would
  head it, so no definite article and no case ending: `وسيط فعليّ`, not `الوسيط الفعليّ`; `إغلاق`, not
  `إغلاقاً`. Where the phrase is an إضافة, the head noun goes bare and its complement keeps its
  article, because that is what makes it one (`صنف الأساس`, `صياغة فوق الصياغة`). An agreeing adjective
  goes bare with its noun (`أشجار مجرّدة`). An adverbial ending stays where removing it breaks the
  phrase (`مُنمَّطة ديناميكياً`). This applies to every course's glossary, and no course is
  grandfathered: a row written as the sentence had it is a row to fold.

- **The glossary carries what the book calls the thing, not what a textbook would call it.** SICP calls one construction a "broken heart"; that row belongs in the glossary. Filtering the source's own phrases out makes the glossary wrong about the book. Clean textbook terms can be added alongside as extra rows, never instead of the book's phrase.

- One entry per English term. If a course's translation genuinely uses two Arabic words for one English term on different pages, keep the one the pages use most and put the other in `note`; do not add a second row.
- A term enters the glossary when a page is converted, not before. The glossary is a record of what the site says, not a wish list.
- Sort `terms` by `en`, so two agents editing the same file produce the same diff.
- Never delete a pair because a page changed. If a rendering is replaced, update `ar` and say so in the PR.

## The page

Every course renders its glossary at one stable URL:

```
/book/<course>/glossary/
```

Two columns, English on the left and Arabic on the right, one row per term, sorted by English. The `firstPage` is a link to the page that defines the term. The Arabic column is set right-to-left in the site's Arabic face; the English column left-to-right in the Latin face. Nothing else on the page: no introduction, no counts, no filters.

The page is generated from the course's `glossary.json` by `scripts/build-content.mjs`, which writes `src/lib/generated/glossaries.json`. Agents never edit the generated file, and never commit it.

## What goes in the standard

The terminology standard points here. The one line every agent needs: **collect the pairs you settle while converting, and write them to `content/<course>/glossary.json` in this shape; do not keep them in a PR body, in memory, or in a file of your own invention.**

## Running a headword pass

The rule in one line: **`ar` is the term as a dictionary heads it — the head noun bare, no
case ending, an agreeing adjective bare with its noun, the complement of an إضافة keeping its
article — and a row that is a phrase rather than a headword stays a phrase and is listed in the
pull request.**

Six steps, in this order. Two agents reading them produce the same diff.

1. **Count first, from the tree.** A row needs the pass when `ar` begins with `ال`, ends with a
   tanwin, or is a phrase rather than a headword. Give the before number in the pull request, per
   course, and the same number after.
2. **Work by hand-form, never by substitution.** Strip the head and any agreeing adjective, keep
   the complement and anything after a preposition, and hand-write any phrase the mechanical rule
   breaks. A substitution that strips `ال` from `التقاط` breaks a form-VIII masdar; one that
   strips it from `الذاكرة العشوائية الوصول` leaves Arabic that is not Arabic. Before folding a
   row, read it aloud as a dictionary entry and ask whether its ال is doing article work:
   `التزام` and `التقاط الاستثناء` open with the letters of a form-VIII masdar, and the test is
   written out under «Two English terms, one Arabic name» in [the standard](terminology-standard.md).
3. **A row that is a phrase stays a phrase.** The glossary carries what the book calls the thing,
   so `النوع نفسه من الكائن` and `صنف الأساس` are rows. List them rather than folding them into
   something the book does not say.
4. **The pages are not part of this pass.** A row going bare does not change a word on a page: the
   page's gloss keeps the article and the number its sentence needs, and the checker folds both.
5. **Run the checkers before and after.** `node scripts/check-term-variants.mjs --all` on both
   sides, and say in the commit which course moved and why. A pass that changes a course's drift or
   variant count without naming the row responsible is not finished.
6. **Never rewrite a row to move a count.** If the row is right and the checker disagrees, the
   checker is wrong: it gets fixed on its own branch with a test, and the row stays.

## Which glossaries are generated, and which are hand-authored

`pnpm content` rewrites four course glossaries from `content-src/`. An edit written into
`content/<course>/glossary.json` for one of these courses looks right in the diff and is gone
after the next build:

| generated glossary | source of truth |
| --- | --- |
| `content/frontend-architecture/glossary.json` | `content-src/frontend-architecture/glossary.json` |
| `content/hono/glossary.json` | `content-src/hono-glossary.json` |
| `content/kinney/glossary.json` | `content-src/kinney-glossary.json` plus `content-src/kinney-glossary-part*.json` |
| `content/mooc/glossary.json` | `content-src/mooc-glossary.json` |

The other 43 course glossaries are hand-authored: `content/<course>/glossary.json` is the source
of truth for them, and an edit to the file is the edit. `scripts/build-content.mjs` reads every
glossary and writes none.

So before a headword pass, check which kind of course you are in. For a generated one the edit
goes in `content-src/`; for the rest it goes in the file.

One count reads as a defect and is not: `postgres-internals` keeps two rows, `التزام` and
`التزام على مرحلتين`, that begin with `ال`. In both, those two letters open a form-VIII masdar
(اِفتِعال from لزم), not a definite article, so the row is already bare and the count is counting
letters. The same reading is behind the `hpbn` row `التقاط الصوت والفيديو عبر getUserMedia`
above; it is written here too because `postgres-internals` is inside the programme and a reader
looking for its two rows would not think to look in a section about a course that is out of it.

After any content edit, and before quoting a count: run `pnpm content`, confirm
`git status --porcelain` is empty, then recount. A number taken before the build is a claim about
a tree that no longer exists, which is how three kinney pull requests in December reported a count
that one build reverted. `pnpm check:generated` runs the test that catches this: it builds each
course from its sources and fails if the committed files change.

## A glossary that is a heading index is not in the programme

`hpbn` is excluded from the headword pass by decision, not by oversight, and it
stays excluded until it has a glossary built from its terms.

Its rows are not terms. They were built from the book's 264 headings (commit
64e561a8), so what looks like a headword is a chapter or section title. Folding
a title into a headword produces a fragment, and three of its 62 rows with `ال`
break outright:

| row | folded | why it breaks |
| --- | --- | --- |
| `التقاط الصوت والفيديو عبر getUserMedia` | `تقاط الصوت...` | the `ال` is the form-VIII masdar's first two letters, not an article |
| `الدمج والتقطيع` | `دمج والتقطيع` | the second half is a conjunct and needs folding too, and the result is still a fragment |
| `السرعة ميزة` | `سرعة ميزة` | "Speed Is a Feature" is a sentence, not a term |

Folding the handful of rows that really are terms would be worse than folding
none: a half-folded heading index reads as a glossary that has been checked.

**The task this implies:** `hpbn` needs a real glossary, built from the terms
its pages actually gloss rather than from its headings. Until it has one, read
its row set as a table of contents, and do not count it in headword figures.
