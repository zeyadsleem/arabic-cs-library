# Defects found while doing the terminology pass: mckinsey-ar

The course holds two pages: the McKinsey Global Institute report *Agents, robots, and us: Skill
partnerships in the age of AI* and the Gen Z newsletter *Mind the Gap*. Neither page carried an
English gloss anywhere, so the pass was a reading pass: the term pairs came from the pages
themselves and the English side from the report's own glossary and its published English text.

## Three headings are ours, not the report's

Every heading in the course now reads `English (عربي)`, taken from the source where the source has
the heading. These three had no English counterpart in either source, so their English is the
standard label for what the section does rather than the author's wording. Nobody should later read
them as the report's own headings:

- **Introduction (مقدمة)** on the Gen Z page. The newsletter opens straight into its greeting and
  never heads that opening.
- **Conclusion (خاتمة)** on the report page. The section is the closing paragraph of the leadership
  chapter; the report heads no such section.
- **Methodology (منهجية البحث)** on the report page. The section gathers the report's two
  "how we estimate" blocks, which the report heads separately and which already appear as their own
  headings elsewhere in this course.

## Other findings

- The report's article page drops its Introduction section, so that heading came from the PDF's
  contents page rather than the article.
- The course has no `content-src`, so `check-headings` reports it as unaudited: there is no source
  text in the repo to align the headings against. The English headings above were read from the
  published article and the newsletter, not from a file in this repository.
- Changing the two page titles broke the quiz titles, which must equal their page's title. Both were
  moved with the pages and `check-quiz` is clean.

Nothing is open.
