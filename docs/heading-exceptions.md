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

- 37 pages, 226 headings.
- 27 headings now carry an English half taken from Effective Go, the Go
  specification or the tour: Names, Commentary, Formatting, Semicolons,
  Redeclaration and reassignment, Named result parameters, Printing, The blank
  identifier, Embedding, Methods, Pointers vs. Values, Channels, sync.Mutex,
  Interfaces, Interfaces and other types, Type assertions, Type switch, Range,
  Length and capacity, Conversions, Constants, Method sets, Type identity,
  Assignability, Struct types, Arrays, Function values.
- Two near-matches were deliberately left Arabic-only: "التنسيق ليس نقاشًا" (the
  speaker's claim, not the document's heading, so pairing it with Formatting
  would assert a match that is not there) and "المزامنة التقليدية" (a category
  where sync.Mutex is one type). A near-match is not good enough for this rule.
- 186 headings stay Arabic-only (the count is check-headings' own, not an estimate): the speaker's framing ("لماذا كُتبت التحية
  بالصينية", "المنطق وراء كل اختيار", "الحذف، وسؤال «هل المفتاح موجود؟»") and the
  "المراجع" heading that closes every page.
- Reason: `content-src/go-production/*.md` are YouTube transcript pages with no
  headings at all, so there is no English heading text to borrow.

### go-tasker

- 50 pages, 219 headings, 0 violations: every heading already carries both
  halves, so this course needs no exception. Its 50 page titles took their
  English half from the lesson source frontmatter.

### frontend-architecture

- Module titles (`الأساسيات`, `فهم المشكلة`, `التصميم`, `التنفيذ`, `الختام`) in `content/frontend-architecture-structure.json` stay Arabic-only: the frozen source in `content-src/frontend-architecture/source.json` names each module only by its key (`foundations`, `understanding`, …), so there is no English module name to copy and none was reconstructed.
- `foundations--index`, `<h3 id="-join-the-discord-channel">`: the emoji appears in both halves, because the Arabic half is kept whole and the English half is the source's own heading. Cosmetic duplication only; nothing was dropped from either side.
