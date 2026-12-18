# Term variants: one English term, one Arabic name

`scripts/check-term-variants.mjs` answers three questions about a course and prints the evidence for each:

1. Does the glossary enter the same English term twice under two Arabic names?
2. Do the pages use more than one Arabic name for one English term?
3. Does a gloss site name the term something the course's own glossary does not?

It reports. It never edits, and it never picks a winner.

```
node scripts/check-term-variants.mjs kinney             # one course
node scripts/check-term-variants.mjs kinney --raw       # with the page and line of every site
node scripts/check-term-variants.mjs kinney --headings  # headings count as gloss sites too
node scripts/check-term-variants.mjs kinney --plain     # unemphasised pairs in prose too
node scripts/check-term-variants.mjs kinney --strict    # drift against the glossary fails too
node scripts/check-term-variants.mjs --all              # every course, one line each
```

## What counts as a gloss site

The pair the [terminology standard](terminology-standard.md) asks for, in bold:

```markdown
**computational process (العمليّة الحسابيّة)**
```

Italic is the same claim and is counted the same way, with one asterisk or one underscore:

```markdown
*العمليّة (process)* · _process (العمليّة)_
```

`xv6` writes every pair that way, so a matcher that reads only bold reports it as having no glosses at all.

Both orders are counted. `**الصياغة (Syntax).**` is the same claim about a term as `**syntax (الصياغة)**`, and `ocaml-cs3110` is written that way throughout, so the tool reads it the same way and reports how many sites were written Arabic-first.

Headings carry the same shape, but a heading is a translated title rather than a term, so they are off by default. `--headings` brings them in.

`--plain` reads unemphasised pairs in running prose, Arabic with the Latin in parentheses: `الحالة العامة (global state)`. It is off by default because a bare parenthetical in Arabic prose is often a translation aside rather than a term, and `frontend-architecture` is the course that writes every term that way. The first line of output always splits the counts, so a course's own style is visible at a glance: `(2172 bold, 6 italic, 0 plain, 0 heading, 179 written Arabic-first)`.

A course that yields no gloss site at all exits 1 and the message lists the shapes that were looked for, because the two possibilities are very different: the course may not be translated, or it may gloss in a shape this tool does not read. The count on the first line always splits bold, italic and heading sites, so a course that is mostly italic is visible as such.

Nothing outside those shapes is counted. Free prose says the same thing in many words, and only a gloss is a claim about what the term is called: a search over prose finds synonyms of the translator's sentence, not two names for one term.

## What the matching folds

Differences that are spelling, not naming, are folded before anything is compared. `--raw` prints the strings the pages actually contain, so a reviewer can see what a fold merged.

| Folded | Example |
| --- | --- |
| English case, leading article | `A gate` / `gate` |
| English possessive | `prop's` / `props` |
| Hyphen against space | `tree-shaking` / `tree shaking` |
| Arabic diacritics and tatweel | `مُنمَّطة` / `منمطة` |
| Arabic hamza forms, ى against ي, ة against ه | `أصول` / `اصول` |
| Arabic article and the clitics that carry it | `التخزين المؤقت` / `تخزين مؤقت` |
| Arabic sound plurals (`-ات`, `-ون`, `-ين`) | `سجلات` / `سجل` |
| A trailing alif case ending | `أصولاً` / `أصول` |
| A pronoun clitic on a preposition | `معامَل عليها` / `المُعامَلين عليهما` / `المعامَل عليه` |
| A pronoun suffix, when the word without it is another name for the same term in the same run | `أصولك` folds onto `أصول`, but `فرعي` keeps its ي |
| A conjunction و on a word that is not the first, when the name without it is another name for the same term in the same run | `قاعدة وحدود` folds onto `قاعدة حدود`, and `التقسيم والتغلب` onto `تقسيم تغلب`; `الوحدات` keeps its و |
| A slash between two halves of one name | `قاعدة/حدود` and `القاعدة/الحدود` are the same two words, and the article folds on each half |

The plural is folded in two places only, and this is the one asymmetry worth knowing:

- A page's term is looked up in the glossary with the plural folded, so a page that glosses `instances` is still measured against the entry `instance`. This is what catches a page whose English term is plural or possessive while its entry is not.
- The page-variant count keeps the number. `variant` and `variants` are two terms there, because a course may legitimately name them differently, and the glossary's own duplicate check keeps a leading `A` for the same reason: the DNS `A record` is not `record`.

## Senses that split

One English word can carry two senses the library settles separately, and then
two Arabic names are not two names for one term. This table is the record: the
checker reads it, so a pair listed here is reported under SENSES THAT SPLIT
instead of as a variant, and it stops failing the run.

One row per sense. `First mention` is the form a page writes the first time the
sense appears on that page.

| English | Arabic | Sense | First mention | How to tell |
| --- | --- | --- | --- | --- |
| acknowledgment | شكر وتقدير | a section of a book | شكر وتقدير | the heading of the back matter, and the prose around it is about the book rather than about data |
| acknowledgment | إقرار | a packet or a write acknowledgment | إقرار بالاستلام | the sentence is about receiving data or about a write being acknowledged |
| grouping | الأقواس | the grouping node, a parenthesized expression | الأقواس | the sentence names one node of the tree, the one the source calls `Grouping` and defines as a pair of parentheses |
| grouping | التجميع | the act of grouping expressions with parentheses | التجميع | the sentence is about grouping expressions in general, not about one node |
| graph | رسم بياني | a mathematical object: vertices and edges | الرسم البياني | the sentence is about vertices, edges, walks, or a graph named `G` |
| graph | مخطط | a plotted chart of one quantity against another | مخطط | the sentence is about a figure drawn from data or from a function's values, with axes and a line that rises or falls |
| scale | التحجيم | the CSS transform function | التحجيم | the sentence is about a `transform`, a `scale()` call, or a transform utility; kinney's tailwind-transition page is the reference |
| scale | المقياس | a graduated set of sizes or values | المقياس | the sentence is about a scale a utility reads from, such as "a comprehensive scale of font size utilities"; kinney's text-styles page is the reference |
| spacing | التباعد | the spacing scale a design system defines, its tokens and the utility family | التباعد | the sentence names the scale, a spacing token or variable, or the utilities as a family |
| spacing | المسافة | a concrete distance between two things in a sentence | المسافة | the sentence says how far apart two things are, or what a space-* or gap-* utility sets |
| mac | التحكّم في الوصول إلى الوسيط | Media Access Control: the protocol that arbitrates a shared link | التحكّم في الوصول إلى الوسيط | the sentence is about Ethernet, collisions, or who may transmit on a shared link |
| mac | رمز مصادقة رسائل | Message Authentication Code: the integrity tag a key produces | رمز مصادقة رسائل | the sentence is about authentication, a tag, or a key rather than about a link |

**One name per term across grammatical number.** The glossary row carries the
singular as the canonical name, and a page carries whatever number its English
sentence has: a bold first-mention gloss of an English plural writes the Arabic
plural, because the gloss exists to render the term as the book meets it, not to
match a row. The two are compared number-insensitively for term identity, so the
page is not wrong for writing `الصفوف` against the row `صف`. The disagreement
stays visible as its own count under NUMBER FORMS on every run, green or not,
because a page that puts a singular where the English is plural is worth a
reader's eye. A dual, a plural and a
singular are the same name: `معامَل عليها`, `المُعامَلين عليهما` and `المعامَل عليه`
are one term, and the number the sentence needs is the sentence's business, not a
second name. The checker folds a pronoun clitic hanging off a preposition for this
reason, and a pass that finds such a pair folds the sentence it sits in only when
the sentence is wrong, never to satisfy a count.

A term belongs here only when both senses are settled and a reviewer can tell
them apart from the page. A word the library has not decided on stays a variant
and stays red: this table is a decision, not a way to silence one.

## What it deliberately does not count

- **Broken plurals.** `أدوات` / `أداة` and `وكلاء` / `وكيل` are different words to the matcher. Only the sound plurals fold.
- **Senses the table does not list.** One English word with two genuinely different meanings (`wildcard` as a certificate and as a pattern) reads as one term with two names. A pair the library has settled goes in Senses that split, above, and is reported apart; everything else is a variant, because the tool cannot tell two meanings apart and the reviewer's answer is often "both are right".
- **Heading chrome with a clause.** A section title is a translated title, not a term: `Common pitfalls (المزالق الشائعة وكيف تتجنّبها)` is the settled name plus a clause the English heading does not carry. The clause is the page's own phrasing rather than a second name, but the tool cannot tell a clause from a different name and reports the pair. In kinney this is 64 sites across four families (common mistakes 24, common pitfalls 20, common patterns 11, advanced patterns 9). Accepted as heading style: do not shorten the Arabic to clear the count, because the clause is what makes the title read like a title.
- **Two English terms sharing one Arabic name.** The reverse question is not asked by either checker, and a pair of English near-synonyms sharing a name is usually not a defect; see the standard's note on additional reading and further reading. It is a defect when a reader can be misled inside one sentence, which is the collision gate's job. A pair the library has decided goes in `scripts/term-collision-homonyms.json`, which `check-term-collisions` reads and prints under its `hom` mark with the reason; the standard's section on recording a homonym says what a record has to carry.
- **A file name, a link, or a bracketed index entry.** A candidate has to be a pair in parentheses on both sides, and neither half may be a bracket, a markdown link, a file name or longer than the word limit. A bolded image alt text and a bolded index link are the two that showed up in the field.
- **Order.** A gloss written Arabic-first is counted, but its order is not reported as a defect. Fixing gloss order is a separate pass.
- **Terms missing from the glossary.** They are listed as a gap under NOT IN THE GLOSSARY, never as a conflict: a course that has not settled a term yet has not contradicted itself.
- **A dual beside a plural or a singular.** `خوارزميتين` against `الخوارزميات`, `الدالتين المساعدتين` against `الدوال المساعدة`: the same name in another grammatical number, which the standard treats as one name. A name every one of whose sites writes the dual is listed apart under DUAL FORMS with its own sites, and it neither counts as a variant nor as drift. It is read before the plural strip, which would otherwise eat the dual's own ending. `بيتا` is four letters and is not a dual.
- **A page that writes the entry's term in the other number.** `query strings` glossed `سلاسل الاستعلام` against the entry `query string = سلسلة استعلام` is the same name in another number, so it is listed apart under NUMBER FORMS and never fails the run.

## Reading the result

The first five lines are the numbers to put in a report: pages, gloss sites, and then the three counts.

Every distinct spelling inside a group prints on its own line with its own count and its own sites. A name that folds several spellings together (diacritics, a hamza form, a pronoun suffix) used to print one of them with the group's total, so a stray site read as a repetition of the majority and the difference it carried was invisible. If a count is above one, the sites under it are the evidence, and each spelling now has its own.

Exit codes:

- `1` on a real conflict: two names for one term, in the glossary or on the pages.
- `1` under `--strict` when a gloss site drifts from its entry. Without `--strict` drift is reported and does not fail, because the glossary's `note` field records exceptions the tool cannot judge and a course halfway through a pass should not lose its check suite.
- `1` when a course has pages but no gloss sites at all. A checker that passes vacuously is worse than no checker.
- `2` when the course cannot be read at all.

A course with no glossary file still gets its page variants counted, with a line saying the drift check was skipped.

## Worked example: kinney

The course was measured on `main` before the terminology pass, again on the branch that carried it, and again after the tool's own findings were fixed. Same tool, same command:

| | main | after the hand pass | after the tool's findings |
| --- | --- | --- | --- |
| English terms with 2+ Arabic names | 91 (303 sites) | 14 (36 sites) | 0 |
| Glossary terms with 2+ names | 33 | 1 | 0 |
| Gloss sites drifting from their entry | 122 in 76 terms | 17 in 14 terms | 0 |

The pass was done by hand first, against a narrower matcher that read only English-first bold glosses and compared the English string exactly. It reported 89 terms and 304 sites before and 1 term and 3 sites after, which is why the middle column is not what the hand pass claimed: the tool also reads the 177 glosses kinney writes Arabic-first, folds hyphens (`time-slicing` against `time slicing` was two terms to the hand pass and is one here), and folds a possessive (`أصولك` onto `الأصول`).

The middle column is the useful part. Every one of those 14 terms was an Arabic-first gloss the hand pass could not see, and the single glossary conflict was a term entered twice under a hyphen and a space. Fixing them took two commits: the losing name replaced in the glosses, and five glossary entries moved to the name the pages use (`harness` was entered as بيئة against two pages saying المنصة, and `mapped types` as الأنواع المُسقطة against two pages saying الأنواع المُحوَّلة). One row for `time-slicing` was dropped as a duplicate of `time slicing`.

The 98 glossary rows entered more than once with the same name are left alone: they are the same name with and without the article, which is housekeeping, not a conflict.

## Using it on another course

```
node scripts/check-term-variants.mjs <course> --raw --limit 40
```

Read the PAGE VARIANTS block first: one term with two names is the work, and the counts say which name the pages mostly use. Settle the name in the glossary, replace the losing name in the glosses, then run it again. It belongs in the check suite once a course is clean; until then, `--strict` is the mode to run in a pull request that touches terminology.

## Known ambiguities left in place, with the reason

These are recorded so nobody re-opens them as oversights. Each is one Arabic
string carrying two meanings inside one book, and each was left alone because
fixing it is a separate vocabulary decision rather than a collision to clear.

- **crafting-interpreters: الرموز النصّية.** In the scanning chapters it is the
  lexeme - "الرموز النصّية هي مجرّد الأجزاء الفرعية الخام من الشيفرة" - and the
  book defines it as a different term from token. In the token-data aside in
  representing-code the same string appears where the English is "token types".
  Two meanings, one string, one book. Left alone while the token rename is in
  progress; settling it is its own decision.
- **aosabook: tokens.** Not a lexical token at all. The first page is v1-telepathy
  and the token is the Avatars interface's `token` field, a credential, so the
  library word وحدة لفظية does not apply and the row keeps رموز.
- **dive-into-systems: token.** Kept as رمز deliberately. The book glosses no
  symbol, so رموز is unambiguous inside it, and making one row and one prose site
  uniform with the library would be churn that buys nothing.
