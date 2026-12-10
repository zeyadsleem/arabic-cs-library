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
      "ar": "العمليّة الحسابيّة",
      "firstPage": "c1-building-abstractions-with-procedures--index",
      "firstSection": "1.1",
      "note": "the owner's settled rendering; do not re-translate on later pages"
    }
  ]
}
```

Fields, all required except `note`:

- `en` — the English term exactly as the source uses it, lower case unless the source capitalises it.
- `ar` — the settled Arabic rendering as it appears on the page, including the article only if the page's gloss carries one.
- `firstPage` — the content file slug the term first appears on, without `content/<course>/` and without `.md`.
- `firstSection` — the section number a reader would look for it under (`1.1`, `4.3`), when the course numbers sections.
- `note` — one line, only when the pair needs a warning: two renderings on the same page, an exception, a term that resists the rule.

Rules:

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

Two columns, English on the left and Arabic on the right, one row per term, sorted by English. The `firstPage` is a link to the page where the term appears. The Arabic column is set right-to-left in the site's Arabic face; the English column left-to-right in the Latin face. Nothing else on the page: no introduction, no counts, no filters.

The page is generated from the course's `glossary.json` by `scripts/build-content.mjs`, which writes `src/lib/generated/glossaries.json`. Agents never edit the generated file, and never commit it.

## What goes in the standard

The terminology standard points here. The one line every agent needs: **collect the pairs you settle while converting, and write them to `content/<course>/glossary.json` in this shape; do not keep them in a PR body, in memory, or in a file of your own invention.**
