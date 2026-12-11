# Heading exceptions

The library rule is that a heading carries both halves: `English (عربي)`, English
first. It exists so a reader can match a heading to the English term it comes
from.

That only works when an English original exists. A course built from video
lessons has no English headings: its English side is a transcript, and the
speaker's headings are their own framing. Inventing an English half for
"لماذا كُتبت التحية بالصينية" would be a claim about a source that does not say
it. So the rule is narrowed, once, for that class of course.

## The class rule for transcript-based courses

- A heading that names a documented concept takes the English half, and the
  wording comes from the document that names it: the Go specification,
  Effective Go, or the language tour. Never a paraphrase of our own.
- A heading that is the speaker's own framing stays Arabic-only. It is listed
  here as a count, not row by row.
- Page titles are unaffected: every course's title still carries both halves,
  because the lesson's own English title is in its source frontmatter.

## Members

### go-production

- 37 pages, 226 headings, 0 violations: every heading now carries both halves, so
  this course no longer needs the exception.
- Page titles: 20 take their English half from the lesson's own title in the
  source frontmatter. In 17 the source's title slot holds a caption fragment
  ("UTF - 8" on the build, packages and functions lesson; "Semicolon insertion
  rules" on the effective-control-flow one) or names one of the page's three
  subjects ("struct", "defer"). Those 17 are written from the lesson's own Arabic
  title and the page's own vocabulary, under two rules: every English word in the
  title appears in that page's body, and the title names every subject the Arabic
  half names.
- Where the English comes from: the term each page's own body uses (`constructor`,
  `maps`, `selector`, `sync.Mutex`), and, where the course's subject is documented,
  the document's own heading (Names, Commentary, Formatting, Semicolons,
  Redeclaration and reassignment, Named result parameters, Printing, The blank
  identifier, Embedding, Methods, Pointers vs. Values, Channels, sync.Mutex,
  Interfaces, Interfaces and other types, Type assertions, Type switch, Range,
  Length and capacity, Conversions, Constants, Method sets, Type identity,
  Assignability, Struct types, Arrays, Function values). None of them is a
  translation of the Arabic alone.
- History: an earlier pass left 186 headings Arabic-only under the class rule
  above, on the reading that the speaker's own framing should not carry an English
  half, and kept two near-matches out: "التنسيق ليس نقاشًا" and "المزامنة
  التقليدية". A later pass converted all 226 from the page's own terms, and those
  two now read "Formatting is not a debate" and "Conventional synchronisation".
  The class rule still governs a course whose headings cannot be tied to a term
  the page itself uses.

### go-tasker

- 50 pages, 219 headings, 0 violations: every heading already carries both
  halves, so this course needs no exception. Its 50 page titles took their
  English half from the lesson source frontmatter.

### frontend-architecture

- Module titles (`الأساسيات`, `فهم المشكلة`, `التصميم`, `التنفيذ`, `الختام`) in `content/frontend-architecture-structure.json` stay Arabic-only: the frozen source in `content-src/frontend-architecture/source.json` names each module only by its key (`foundations`, `understanding`, …), so there is no English module name to copy and none was reconstructed.
- `foundations--index`, `<h3 id="-join-the-discord-channel">`: the emoji appears in both halves, because the Arabic half is kept whole and the English half is the source's own heading. Cosmetic duplication only; nothing was dropped from either side.
