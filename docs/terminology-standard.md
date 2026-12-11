# Terminology standard

How the English term and the Arabic term live together in this library. The owner's rule, and the only rule: **the English term is the primary label; the Arabic gloss appears once, in parentheses, at the term's first appearance on a page. The prose stays Arabic.**

Read this page before touching any course. It is written so that two people (or two agents) reading it produce the same style on two different pages.

## The rule

1. **First appearance on a page.** English term first, Arabic gloss in parentheses, bolded:
   `**computational process (العمليّة الحسابيّة)**`
2. **Every later mention on that page.** The English term alone, no gloss, no bold:
   `فالـ processes كائناتٌ مجرّدةٌ تسكن الحواسيب.`
3. **Prose stays Arabic.** Sentence structure, verbs, connectors, case endings on Arabic words: Arabic. Only the term itself crosses over.
4. **One page, one gloss.** The same term gets a gloss again on the next page, because readers land on pages, not books.
5. **Headings carry both.** A heading becomes English with the Arabic in parentheses:
   `#### 1.1.6 Conditional expressions and predicates (التعابير الشرطيّة والمسندات)`

   This is library-wide and it has no exceptions: a heading is always `English (عربي)` with the English term first, never Arabic alone. The same holds for video titles and running heads, because they are headings a reader sees rather than prose. `ostep` already conforms. SICP did not, and the gap showed up on a rendered video before anyone caught it in the source.

**Rule 2 is for generated pages, where the library wrote the prose.** On an
authored Arabic page the pass is the first-appearance gloss and nothing else: the
Arabic stays exactly as the author wrote it, later mentions included. Swapping a
later mention for the English term on an authored page forces الـ onto nouns whose
case and definiteness come from the sentence around them, and across a course of
tens of thousands of lines that is where a mechanical pass destroys the writing
instead of translating it. `ocaml-cs3110` is the case that made this clear: its
pages are authored Arabic prose, and a pass that replaces later mentions ends up
rewriting sentences the author wrote correctly.

**One exception, and it is narrow.** Where a settled term *collides* — one Arabic word carrying two terms a reader must keep apart — the later mentions on an authored page are converted too, one sentence at a time, each read against its source. The exception covers a collision, not authored prose in general: a pass that only wants a term spelled one way still stops at the first-appearance gloss. `sicp`'s operands are the case that forced it. The gloss said المعامَل عليه while 52 later mentions said العوامل, and العوامل was at the same moment being used for operator, so a reader met two words for one thing and one word for two inside one book. That is worse than either the sweep or the untouched page. The test for using the exception is the collision, not the size of the mismatch.

## How الـ attaches

Arabic marks definiteness with the article. Attach it to the English word with a tatweel, no space:

- `الـ process` · `الـ processes` · `الـ data` · `الـ programs` · `الـ operator`

Rules that follow from Arabic grammar, and why this works:

- A non-human plural takes feminine-singular agreement, so an English plural sits comfortably in an Arabic sentence: `والـ processes كائناتٌ مجرّدةٌ` · `والـ programs التي نستخدمها` · `فإنّ الـ processes الناتجة ستؤدّي`.
- No tanwin, no case ending, no dual on a Latin word.
- The clitics بـ, لـ and كـ take the tatweel: `بـ Bugbot` · `لـ Bugbot` · `كـ Bugbot`. The conjunction does not: `و` and `ف` stay bare and glued to the word, no tatweel and no space, as in `وBugbot` or `فRSpec`. When the noun already carries the article the two combine normally: `والـ processes`. The corpus settles this rather than taste: in `main` the bare `و` form outnumbers `والـ` by more than a hundred to one, and the tatweel clitics outnumber `بالـ` and `للـ` by two orders of magnitude.
 If a sentence needs a case ending, restructure the sentence instead.
- Don't stack: `الـ primitive procedures` is fine, `الـprimitive procedures` is not, and never two articles.
- One or two English words after الـ is the limit. Three or more reads broken (`الـ visual regression testing`), so a longer term takes the bold bilingual form at first appearance, `**visual regression testing (الاختبار المرئي للانحدار)**`, and later mentions go back to Arabic. This is a word count, not a ban on the two-word case above.

## The two exceptions

Where the rule genuinely breaks Arabic, keep the Arabic and mark the spot in the file with an HTML comment. Do not silently fall back, and do not force a broken sentence.

**1. Verb slots.** An English verb cannot carry Arabic tense, person or gender.

```markdown
فإنّهم **debug (يُصحّحون)** برامجهم. <!-- EXC(a): verb slot -->
```

English first here too, because the reference page does it that way and the page is the approved shape. The Arabic verb form sits in the parentheses as the gloss. The marker stays short: the reasoning belongs in the pull request, not in the page.

**2. إضافة chains.** When the source's term is the second half of a possessive chain, English word order cannot express it without breaking the sentence.

```markdown
تركيب التعابير  →  keep the Arabic noun and gloss it; do not write "تركيب of expressions"
```

Every exception goes in the pull request description as a list, so the owner sees them instead of finding them buried in the text.

## What converts, and what does not

**Converts: terms of the discipline.** `function`, `array`, `matrix`, `loop`, `compiler`, `predicate`, `operand`, `closure`, `heap`, `stack`, `type`, `scope`. These are the words a reader comes to this library to learn in both languages, and they are the reason the pass exists.

**Does not convert: plain nouns, academic disciplines, product names, person names.** Mathematics stays الرياضيات; a person called Knuth stays Knuth; a language called Scheme stays Scheme; "the design of the program" is prose, not terminology.

The failure this prevents: an agent converts the technical words and leaves the core vocabulary in Arabic, so a page ends up with `الـ compiler` in one sentence and `مصفوفة رياضية` in the next. That mix is exactly the inconsistency the pass is meant to remove. Decide per term by asking what the source means by it, and be consistent on the page.

## Acronyms

One pair of parentheses holds the Arabic gloss and then the acronym, separated by an Arabic comma:

`**instruction set architecture (معمارية مجموعة التعليمات، ISA)**`

Not `**instruction set architecture (معمارية مجموعة التعليمات) (ISA)**`. After the first appearance, the acronym alone carries the sentence: `فالـ ISA هي...`.

## Do nots

- **No unreviewed mechanical replacement.** A scripted first pass is allowed when all three of these hold: the script is guarded (it matches a known, narrow pattern rather than guessing), the whole diff is read line by line against `content-src/` before the push, and the pull request body says the pass was script-assisted. What stays forbidden is a find-and-replace nobody read, or a map applied to pages without reading them. A library-wide heading pass is the case this permits: it pairs each Arabic heading with its English source by position, which is alignment against the source, not a lexicon map. A script that did the bulk of a page earns extra suspicion, not less: on one course a scripted pass was wrong on about one changed line in ten (a matrix rendered as an array, a lost plural, an Arabic possessive suffix glued onto an English word), which is why the diff still has to be read.
- **No lexicon-driven map.** A dictionary of Arabic→English pairs applied across pages produces confidently wrong labels: the translation already renders the same term with different words on different pages (`operand` appears as العوامل and معامل on the same page), and twelve of forty candidate pairs never co-occur on the same page as their English source term.
- **Do not edit the original sources.** `content-src/` is the untouched English source. Read it; never write to it.
- **Do not touch inflected forms.** الإجراء / الإجراءات / إجراءات are the definite form and the plural, not inconsistencies. Leave them.
- **Do not rewrite meaning.** This is a labelling pass. If a sentence is wrong, say so in the PR; do not fix it silently inside a terminology change.

## Before you edit a page: is it authored or generated?

Some courses' `content/<course>/` directories are **generated**, not authored. A generator owns the directory and deletes it on every run, so a page you edit there is gone the next time anyone builds that course. Editing `content/kinney/*.md` by hand, for example, loses the work: `scripts/build-kinney.mjs` writes it from `content-src/kinney-translations/<key>.md` and `rm -rf`s the output directory first.

Check first, then edit the source of truth:

```bash
ls scripts/build-<course>.mjs      # a generator exists for this course
grep -n "rmSync(" scripts/build-<course>.mjs
```

Known generated courses, as of this writing (each has `scripts/build-<course>.mjs` writing `content/<course>/` and wiping it):

`backend-first-principles`, `better-auth`, `go-production`, `go-tasker`, `hono`, `kinney`, `mooc`, `tanstack`

`go-tasker`'s builder rewrites every page it publishes without deleting the directory first, so a hand edit to `content/go-tasker/` survives until the next build overwrites that page and then silently disappears; edit `content-src/go-tasker-translations/` and rebuild, the same as the rest.

For those, the Arabic page you convert is the one under `content-src/` (for kinney: `content-src/kinney-translations/<key>.md`), then run the course's generator and commit what it produces. SICP is authored: `content/sicp/*.md` is edited directly, and `node scripts/build-content.mjs` regenerates the section JSON from it.

If you find another generated course, add it to this list in the same pull request that taught you.

## Committing generated files

CI decides this, not preference. `.github/workflows/ci.yml` runs the `content` script and then `git diff --exit-code` over the generated `content/` directories, their structure files, and all of `src/lib/generated`. Everything the generators produce therefore has to be committed and match exactly: `src/lib/generated/manifest.json`, `glossaries.json`, `english.json`, `search-index.json`, and every section JSON. A branch that leaves a generated file modified in the working tree fails CI, so reverting `manifest.json` to keep a diff small is not a shortcut, it is a red build.

The last step before every push is one command: `bash scripts/prepush.sh`. It runs `pnpm install --frozen-lockfile`, then the full content build (`npm run content`), then stages everything under `src/lib/generated` and under `content`, then prints exactly what it staged and stops without committing. Read that list, commit it with your own message, and push.

A generated course is committed as four things together, or not at all: the
translation source under `content-src/` (or the course's translation catalogue),
the built pages under `content/`, the generated artifacts under
`src/lib/generated`, and the term or heading map where the course has one. The
ostep agent lost a build on each of its two Go-course pull requests because the
push carried the built pages and not the translations they come from: CI ran the
course's own builder, rebuilt those pages from unconverted sources, and the
artifact check failed on a commit that looked complete locally. `prepush.sh`
therefore stages `content-src` along with the rest, and names the generated
courses in the staged diff so a push that carries a generated course's pages
without its sources says so before CI does.

The frozen install is the reason the script exists, not an incidental line in it. A stale `node_modules` regenerates other courses differently from the way CI's clean install does, so the diff it produces is not a real content change. A push carrying one fails CI's `git diff --exit-code` and takes every other course's deploy down with it. `--frozen-lockfile` makes the local dependency tree match the lockfile, so what you generate is what CI generates.

### A pull request with no CI run

A pull request that conflicts with `main` gets no checks at all. GitHub cannot build `refs/pull/<n>/merge`, so the `pull_request` workflow never starts, and the pull request API reports `mergeable: null` and state `unknown` rather than `false`. Nothing goes red, nothing goes green, and the silence reads like a queue that has not reached you yet.

The rule: if a pull request's mergeable state stays `unknown` for more than a minute or two, treat it as conflicting. Merge `main` in, resolve, push the conflict-free head, and wait: the run appears within seconds. Never merge on the assumption that checks are coming.

**CI never runs on a push to a feature branch.** The workflow triggers on
`pull_request` and on a push to `main`, and on nothing else. A branch that is
pushed and left without a pull request has no checks and never will, so waiting
for one is waiting for something that cannot appear: the run exists only once the
pull request does. Open the pull request first, then read the run on its head. An
agent that spent an afternoon waiting on a green check for a branch with no pull
request was waiting on a job that was never queued.

While you are still building a branch, commit only the pages and generated files your own course produced, so you do not pick up another agent's half-built output. That is a mid-branch habit, not the push-time rule. At push time a full regenerate and a full commit of the generated tree is what CI expects.

## The acceptance check for a heading or terminology pass

CI cannot be observed on `main`: the workflow's concurrency group is per ref, so every
push to `main` cancels the run for the previous one, and a busy day leaves nothing but
`cancelled`. A cancelled run on `main` is not a failure and is not evidence of a failure.

Use this check instead, on the exact commit you are about to merge or have just merged:

```bash
git fetch origin main && git checkout -B check-main origin/main
npm run content
git status --porcelain     # must print nothing: the committed artifacts match the generators
npm run audit:content      # must pass
```

A clean tree after regenerating `main` means every committed artifact under `content/`
and `src/lib/generated` matches what the generators produce, which is the invariant CI
enforces with `git diff --exit-code`. If the tree is dirty, the branch that landed last
committed stale artifacts: regenerate and commit the result in the next pull request
rather than leaving `main` broken for everyone else.

### What a zero from the heading check covers

`node scripts/check-headings.mjs <course> --against origin/main` on a branch head
is the test for a pass: the branch's own diff against `main`, so the number is
what that pass changed and nothing older. A `clipped-arabic 0` from it means the
pass shortened no Arabic it touched. It does not mean the course is aligned.

Alignment needs a source page to compare a heading against, and 43 of the 53
courses have none: their pages are split per section
(`ch_counting--secadvpie.md`) while `content-src/<course>/` holds one file per
chapter (`ch_counting.md`). There the checker runs only the no-Latin scan; the
lost-marker and shortened-Arabic checks never run, so a clean result is thinner
than it looks. The checker prints those courses on stderr as `unaudited (N
course(s), no source in content-src to align against)`, so the zero can be read
for what it is.

The gap is not closed by keeping a base commit per course. That was tried and
dropped: one of the recorded bases was not an ancestor of `main`, so it compared
the published Arabic against a shortened copy and reported 47 where the real
count was 139. A reference that has to be maintained per course goes wrong
quietly; `origin/main` cannot.

## Adding English never changes the Arabic that was already there

The English goes in front of the Arabic the heading already had; the Arabic
stays word for word. A heading that gets too long keeps its Arabic intact and
takes the English in front of it.

**The only permitted change to the Arabic is none.** That is the whole rule, and
it is stronger than "do not shorten" because most of the damage is not
shortening. An audit of 1,225 converted headings found four shapes, all from the
same habit of editing the Arabic while adding the English:

1. **Dropping the structural label.** `الشريحة 4: أهلًا وسهلًا!` became
   `Slide 4: Welcome! (أهلًا وسهلًا!)` - the Arabic lost its label entirely.
2. **Dropping half of a two-part heading.** `نطاق المتغيّرات — بعد تقييم def`
   became `بعد تقييم def`.
3. **Trimming a trailing clause.** A heading lost its last four words.
4. **Retranslating words that were already correct.** `الدوال كائنات` for
   `الدوال كائنات`, `من المحاضرة الماضية` for `من المحاضرة السابقة`.

**The one exception: a correction.** The Arabic may change when the change fixes
a mistranslation or applies a term the library has agreed on, and then the reason
goes in the commit message so the change is auditable. OSTEP chapter 21 is
"Beyond Physical Memory: Mechanisms"; the Arabic said `التبديل: الآليات`, which
means "Swapping". Restoring that under the rule above would be putting an error
back, which is not fidelity. What the rule forbids is the Arabic changing as a
side effect of putting English in front. A correction is a decision someone makes
and records; a side effect is what nobody noticed.

**A Latin parenthetical inside the Arabic half that the English half already says
may be dropped.** Some headings carry an English gloss inside the Arabic, as in
`Differencing (قسم فرعي: أخذ الفروق (Differencing))`, which nests one parenthesis
in another and renders badly. Where every word of that inner Latin gloss already
stands in the English half of the same heading, the gloss adds nothing and may be
deleted. The test is lossless and it is word by word: every word of the inner
Latin gloss must appear in the English half, or the gloss stays. Nothing else in
the Arabic may change, ever.

This is not the same as dropping a structural label (`قسم فرعي:`, `الفصل 1:`) or
half of a two-part heading. There the Arabic loses information a reader needed,
which is why the Arabic goes in whole. Here the same word is already standing in
front of it in English, so the reader loses nothing, and the alternative is every
agent inventing a workaround for the nested parenthesis.

A bilingual heading therefore legitimately repeats a structural label in both
languages: `Slide 61: average temperatures (الشريحة 61: متوسطات الحرارة)` is
correct, not duplication, because each reader sees the label once, in their own
language.

This is the defect that reads as success to every check we have: the English
leads, the gate passes, and the Arabic is now a fragment or a paraphrase that
says something other than what the page said, which is worse than the
Arabic-first heading it replaced.

### The Arabic goes in whole, chrome included

This supersedes the earlier rule that Arabic structural chrome comes off the
gloss. That rule stripped a leading label before pairing, so
`الفصل 1: اللغة الأساسية` was published as `The Core Language (اللغة الأساسية)`.
The reason it gave - that the pair repeats itself - does not hold: the English
is the source's own heading, which carries no chapter label, so nothing repeats.
What the stripping actually did was drop "Chapter 1" from the page, and a reader
who lands mid-page loses the only place it appears. The Arabic is now written
exactly as it was, label and all. If a pair reads awkwardly that way, awkward
and complete beats tidy and lossy.

## Build rules that constrain a bilingual heading

Three build rules in `scripts/lib/translation-rules.mjs` can refuse a page
because of its headings. They were written to catch untranslated pages, so they
were written before headings carried English, and each one has now cost an agent
a rebuild to discover. The rules and the course that shows each:

- **Minimum Arabic-letter ratio, 50%** (`ARABIC_RATIO_MINIMUM`). The share of
  Arabic letters against Latin ones outside code. kinney: 30 of 157 pages in the
  react dry run flipped to "not valid Arabic" and were published in English,
  each set off by one or two headings that are mostly a Latin product name, like
  `### Lighthouse CI Integration (تكامل Lighthouse CI)`.
- **Maximum run of 20 consecutive Latin words** (`LATIN_RUN_MAXIMUM`). A long
  English heading, or an English example sentence quoted in a heading, can pass
  the ratio and still trip this one.
- **A heading is still English when its Arabic is under a fifth of its letters**
  (`UNTRANSLATED_ARABIC_SHARE`, with `UNTRANSLATED_HEADING_MINIMUM_WORDS` at 4).
  A short heading clears the 12-word prose threshold by accident, so headings
  are judged at four words: `## Removing keys and values from a dictionary` was
  the line that forced this rule.

**A heading line is judged by the heading rule alone.** The prose checks and the
Arabic-letter ratio both run with heading lines dropped, so an English heading in
front of its Arabic never reads as an untranslated line and never drags a page
toward the ratio floor. That is one rule for the whole library, kept in
`scripts/lib/translation-rules.mjs`, not an exemption a course arranges for
itself: `tanstack-router` and `tanstack-form` found it first and fixed it inside
their own validator, and once the shared rule lands their local copy is
redundant.

The fix is always a fuller Arabic side, never a shorter English one. Give the
gloss the words a reader needs:

```markdown
### Lighthouse CI Integration (تكامل Lighthouse CI مع خط النشر)
```

A page that flips to English is a failed conversion, not a style choice, and no
heading count shows it: the gate reads headings, the build reads ratios, and the
two never meet. So `scripts/prepush.sh` runs the course's own validity check for
every course the push touches, and a page that flips fails the push.

**When the heading rule and a build rule collide on a page with almost no
prose, the build rule gets the exemption.** A page that is a title and two
sentences cannot carry a 50% Arabic ratio once its headings are bilingual, and
its purpose is not to prove translation. The exemption belongs in the builder,
for genuinely short structural pages, not in a shortened English that drops what
the source says.

Courses with a validity check that can flip a page: `kinney`, `mooc`,
`tanstack-router`, `tanstack-form` (all through `validatePageTranslation`). The
rest publish whatever the translation says, so a heading conversion there cannot
flip a page silently, but nothing checks their Arabic either: read the pages you
change.

**A generated heading with no source takes the plainest word a reader would use.**
Some headings belong to the site, not to the book: a chapter index page's
`محتوى الفصل`, a front page's `بيانات النشر`. There is no English to copy, so the
English half matches the scope of the Arabic half, in the word a reader would
say, and the commit message records the choice. `محتوى الفصل` is `Chapter
Contents` and not `Table of Contents`, because that name belongs to the
book-level list and two different blocks should not share a name. `ملاحق` is
`Appendices` rather than the source's structural `Backmatter`: where the source's
word is jargon for people who build books and the Arabic says the plain thing,
the plain thing wins.

## Pairing a heading with its source

Two ways to pair, and both fail quietly when they are not constrained.

**By anchor attribute** - reading a heading's `{#id}` and looking the same id up
in the source. It has to be scoped to the page's own chapter directory. A
near-miss on dive-into-systems: the pass looked the anchor up across the whole
course, and because the chapters share anchor names, the x86-64 page silently
took IA32's headings - the first match won. It was caught on a spot check before
committing.

**By position** - pairing the n-th heading of a page with the n-th heading of
its source. This is safe only when the page's heading count equals its source's,
which is the check that has made the scripted passes in this repo safe so far.

Whichever method is used, run it first over one page whose headings are visibly
different from its neighbour's, and read the result. A wrong pair is the worst
outcome this work can produce, worse than an unconverted heading, because it is
invisible to the gate: the heading is English-first and correctly formed, and it
says the wrong thing.

## The glossary

Every course has a glossary page, and it is a deliverable, not a by-product: the pages that settle a term are not finished until the pair is in the course's glossary file. Every term you settle goes into `content/<course>/glossary.json`, in the shape defined in [glossary-format.md](glossary-format.md), which `scripts/build-content.mjs` turns into `src/lib/generated/glossaries.json` and the site renders at `/book/<course>/glossary/`. For a generated course the file has to be emitted by that course's builder from a source file outside the generated directory, the way `scripts/build-kinney.mjs` writes `content/kinney/glossary.json` from `content-src/kinney-glossary.json`. Write it in the same pull request as the pages that settled the terms. Do not keep pairs in a PR body, in memory, or in a file of your own invention, and do not edit `src/lib/generated/glossaries.json` (generated).

What the rows look like, as a reader sees them:

| English | Arabic | Where it first appears |
| --- | --- | --- |
| computational process | العمليّة الحسابيّة | chapter 1, introduction |
| primitive expressions | التعابير الأوّليّة | 1.1 |
| operator | العامل | 1.1.1 |
| operands | المعامَل عليه | 1.1.1 |
| arguments | المعطيات | 1.1.1 |
| predicate | المسند | 1.1.6 |

Rules for the rows:

- One row per English term, one Arabic spelling per term - the source decides. Where the translation uses two words for one term, settle it and note the decision in the PR.
- The Arabic column carries the spelling the page uses after the pass, so the glossary and the pages never disagree.
- The glossary is the only place the pairs are listed together; pages carry the gloss once and then English.
- The glossary carries the book's own phrases, not a cleaned-up textbook vocabulary. A phrase the source uses is a row even when it reads oddly; clean textbook terms go alongside, not instead.

## Build rules that fail silently

These bit agents the hard way. Every course's builder probably behaves the same, and none of the failures announce themselves.

**1. Exception markers have a length limit.** A long English sentence inside an `<!-- EXC(a): … -->` comment trips the builder's "N consecutive Latin words" rule and the page republishes in English. Keep the marker short: `<!-- EXC(a): noun for gerund slot -->`. The reasoning goes in the pull request body, never in the page.

**2. Link targets must survive the conversion.** When a term is the text of a link, turning it into a bold English label drops the link and invalidates the page. Keep the link and put the gloss inside it: `[**expression (تعبير)**](…)`, not a bare bold label where the link was.

**3. The build exiting 0 proves nothing.** In kinney, `build-kinney.mjs` exits 0 and publishes the page in English when a rule trips; only `scripts/check-kinney.mjs` catches it. Find that course's checker, run it after every batch, and read its report. The build exit code tells you nothing about whether the page is right.

**4. Measure a defect on the built page, not on its source.** The markdown and the rendered page disagree about in-page links, and the gap is large: 441 fragments in the sources name no id on their own page, the builder's `linkAcrossSections` repoints 274 of them at build time, and 183 are dead for a reader. A count taken on the sources would have sent someone to repair 258 links that work. Count a defect class on the built output, then look for the one cause that owns most of the number before treating the rows as independent work: in that same measurement 114 of the 183 dead fragments were ids like `x13-130001r3` that one course's import never emitted, so 62% of the population was a single conversion gap, and a per-link list hid it completely.

The same lesson sits one layer below the built page, in the fragment itself. Of the 183 links that looked dead in the built html, 26 had a percent-encoded fragment (`#42-architectural-overview-%D9%86%D8%B8...`) while the id on the page is plain Arabic. The decoded form matched a real id every time, and a browser decodes a fragment before comparing it with ids, so those links work: the real population was 157. A string comparison is not the reader's experience. When a link "fails", check what the reader's browser would resolve before counting it, and do not repair an encoded fragment into a plain one for a checker's benefit.

### A number pair reverses when Arabic precedes it, not when the separator is neutral

This one is easy to get wrong from the algorithm alone, so the test is stated as a question: **is there an Arabic letter before the first number?** If yes, the pair renders reversed.

The mechanism, in two lines. UBA rule W2 turns a European number into an Arabic number when the nearest preceding strong character is an Arabic letter. Once both numbers are Arabic numbers, W4's merge of two European numbers around a single separator never fires, so the separator resolves to the paragraph direction and the two numbers swap. When the preceding strong character is Latin, W2 does not apply, W4 does, and the pair stays left to right.

Measured in Chrome, same characters throughout: `1-1000` after Latin renders 1-1000; after Arabic it renders 1000-1; `الشكل 2-1` renders `الشكل 1-2`; `2020-01-01` renders 01-01-2020; `1–5` with an en dash renders 5–1. So a tight hyphen is not safe in Arabic prose, and the separator is not the test. Latin identifiers that touch the digits (`x86-64`, `UTF-8`) are safe because the preceding strong character is Latin, which is why they stay out of any count.

A count taken on the separator therefore measures the wrong thing. Count the pairs that Arabic precedes, then split them: a range, a date, a phone number, a figure or table number, and a section or version number are five different repairs, and a reversed date or phone number is a wrong fact on the page rather than an awkward read.

## Terms settled, and the residuals we accept

Each line here is a decision, not a preference. Read it before you "fix" one of these words.

**operator is العامل / العوامل; parameter is المعامل.** Settled against mit-6100l, where operator had been rendered five ways (المعاملات، العاملات، العوامل، مشغّل، عامل) and the split turned out to be by page family rather than by sense: the transcripts used the معامل family, the notes the عامل family, and the notes were the ones that were right. The direction of the fix follows the numbers: parameter is about 35 gloss sites library-wide and operator about 22, so operator is the word that moves.

Two residuals are accepted on purpose, and neither is a bug to be tidied later:

- **عامل also renders factor** (`factors (عوامل)` in sicp, `load factor (عامل الحِمل)` in hello-algo). Operator and factor rarely share a sentence, and العامل as operator is what the pages overwhelmingly use. Do not disambiguate this by moving operator back to معامل.
- **مشغّل stays runner** (`test runner` is مشغّل الاختبارات). It is not the word for operator even though a few pages used it that way; converting those sites to العامل is right, converting العامل to مشغّل is not.

**A settled term takes the plural this document names, and a plural no course uses is a variant, not a choice.** operator is العامل and its plural is العوامل. mooc's operator pass wrote العاملات in six files, sixteen sites: a sound feminine plural that appears in no other course, invented inside one file, which gave a reader a fourth form for a term the library had already settled. When this document names only the singular, take the plural from the pages that already use it, and if a pass needs a plural form this document does not name, name it here first. Broken and sound plurals are not interchangeable: -ات and -ون/-ين are folded by the collision gate precisely because they are the same name in another number, while a broken plural like العوامل is a different form and the gate will report it against العاملات as two names for one term, which is right.

**Accepted residual: متزامن for concurrent, تزامني for synchronous.** The two
differ by one letter and a reader can blur them at a glance. The alternative is
rewriting a chapter that says متزامن thirty-six times, so the distinction is
accepted rather than fixed; what disambiguates it in practice is the sentence,
which pairs synchronous with حاجِبة (blocking) at the point where the two would
otherwise be confused (`content/ocaml-cs3110/conc--index.md:334`).

Where a course had both words at once, both passes were run: sicp's operator prose moved to العامل in 46 places, and 7 occurrences of مشغّل stayed because they are the runner sense, six in the driver loop of 4.3 and one for مشغّل إحلال. The split followed the section each site sat in, not a word list, which is the check to make before assuming a remaining مشغّل is a miss.

**statement is جملة, plural الجمل.** Settled on the count, not on taste: statement
was six names across eight gloss sites library-wide (الجمل 3, التصريحات 1, جملة 1,
عبارات 1, عبارة 1, الأوامر 1), which is what a term looks like when nobody ever
settled it. الجمل leads, it is the word Arabic uses for a sentence in grammar and
in programming, and it leaves the other two words free. instruction is
التعليمات (twenty of twenty-seven sites) and does not move; commands keeps
الأوامر. The three must stay apart in any course that teaches all three, which is
why `mit-6100l` holds commands الأوامر, statements الجمل and instructions
التعليمات, and why pointing statements at التعليمات was the wrong fix even though
it cleared a collision.

**operand is المعامَل عليه.** It is the wordiest of the three and that is its cost, named here so nobody shortens it back: operator العامل, parameter المعامل, operand المعامَل عليه. The phrase is what keeps the three distinct in writing rather than only in diacritics, because معامَل with a fatha is invisible in running text and would give one course two meanings for one word. sicp carries the gloss at 1.1 and its 52 later mentions were converted under the collision exception above, sentence by sentence, because العوامل was also doing duty as operator in the same book. It is not a find-and-replace: العوامل المقيَّمة has no feminine-singular form of المعامَل عليه, so each sentence had to be re-agreed or re-phrased around the phrase. That is the cost of the wordiness.

## Known deviations, with sizes

Recorded so the next pass has a number instead of a surprise, and so a later
reader does not re-litigate a decision that was made with the evidence in front
of it.

**`dive-into-systems` says عبارات for statement.** Library-wide, statement is
جملة. The course uses عبارات in roughly forty places, prose and headings, and it
is internally consistent there. It is a temporary exception: the course moves to
الجمل when its table-import pass finishes, because sweeping the same files
during that import would cost more than the inconsistency does.

**`mooc` said المشغّلات for operator, and no longer does.** Eight operator gloss
sites, seven of them المشغّلات and one المعامل الثلاثي, and seventy-three
occurrences of مشغّل across seventeen source pages. It was a deviation rather
than a collision because the course never used مشغّل for a runner, which is what
made a mechanical pass safe; the pass ran in `terms/mooc-operator`, edited in
`content-src` and rebuilt, and moved the two glossary rows with it. The lesson
worth keeping: eight gloss sites looked like the size of the job, and the prose
was nine times that.

## Read the collision report, do not obey it

The gate prints four classes, and three of them are not defects to fix:

- **Same page.** Two terms glossed on one page. A reader meets them together;
  this is the class that fails the run.
- **Senses that meet in the prose of one book.** The glosses never matched
  because one side was inside a compound name, but the page uses the same Arabic
  word for both senses. `aosabook`'s nosql page glosses sharding as التجزئة and
  writes hash functions (دوالّ التجزئة) twelve lines later: that is the case this
  pass exists for, and nothing else in the toolchain sees it.
- **Same book, different pages.** An inconsistency in one translation. Worth a
  pass; no reader meets both at once.
- **Different books.** Spelling. Standardizing across the library is a separate
  job nobody has scoped.

Read the third and fourth, and read the second before acting on it: about
two-thirds of the prose hits on main are two English words for one idea
(kernel/core, memory/cache, AST/syntax tree, assert library/assertion library),
which is an English-side variant and not a collision at all. The output prints
both English terms with the file and line so that judgement takes a second
rather than a search. A curated synonym list would quieten it and would be wrong:
a gate that needs maintenance to stay quiet stops being read.

One number worth keeping: adding the prose pass and folding int/integer moved the
same-page count from 19 to 18. The gate got better by getting quieter, which is
the opposite of what usually happens when a check gets stricter.

## Cross-course spelling is not a collision

The collision gate separates three things, and only the first is a defect:

- **Same page.** One Arabic name for two English terms a reader meets together.
  That fails the run.
- **Same book, different pages.** One translation being inconsistent with
  itself. Worth a pass; nobody meets both at once.
- **Different books.** The same Arabic word used for different English terms in
  two translations that never share a page. That is spelling, not a collision.
  The gate reports it and counts it (165 names on main, against 19 that collide
  on a page and 138 that disagree inside one book) and no one should act on it
  alone: standardizing a word across the library is a separate job nobody has
  scoped, and a course that is internally consistent is not improved by being
  bent toward another book's habit.

The examples are what tell the three apart, which is why every row carries the
file and line of each term. A count said twenty-one problems; the examples said
about four.

**parameter is المعامل, and in a database course the bare plural المعاملات belongs to
transactions.** The two share a root and a spelling, so a sentence alone cannot tell
them apart, and the library has both senses live in the same courses: postgres-internals
writes المعاملات 119 times for transactions, go-tasker's observability page glosses
transactions with it, and go-tasker's SQL pages use معاملات مسمّاة and المعاملات الموضعية
for named and positional parameters. The scoped rule: where a course teaches
transactions — postgres-internals, db-design, database-foundations,
db-performance-at-scale, use-the-index-luke and go-tasker — المعاملات means transactions,
and a parameter is written المعامل in the singular or with its owner in the plural,
معاملات الاستعلام or معاملات الدالة, never bare المعاملات. Everywhere else parameter keeps
المعامل and its plural المعاملات as the settled pair, unchanged.

Moving parameter to وسائط is not the fix, and this is the reason to write the scope
down: وسائط is argument, so that swap trades a collision inside one family of courses
for a collision in every course that teaches functions. The spelling does not change
here; only the owner of the bare plural does, and only where both senses are live.

**A configuration parameter is معاملات التهيئة, and an adjective is not an owner.**
Two follow-ons, settled here because they are the shapes the rule meets first.
postgres-internals writes معاملات التهيئة four times (pgsql01 twice, pgsql03 twice) and
معاملات التخزين once, on the same pages where المعاملات means transactions, so the owner
form is the one that already survives there: a GUC parameter is معاملات التهيئة, never
bare المعاملات, and a page that lists settings and says "المعاملات التالية" (pgsql08)
is the shape this sentence is for. An adjective does not own the noun either:
go-tasker's المعاملات الموضعية for `$1` and `$2`, and خريطة المعاملات for a map of
parameters passed to a count query, still hand the bare plural to a reader who met
المعاملات as transactions in the same course. In the courses this rule scopes, the
owner is the thing the parameter belongs to: معاملات الاستعلام الموضعية, خريطة معاملات
الاستعلام, معاملات الدالة. Outside those courses nothing changes, and a course that
mentions no transaction keeps the plain plural.

**The rest of the table, read off the glosses.** Each pair below was checked
against every bold bilingual gloss in the library rather than taken on trust: the
count is gloss sites, and a pair is written in only where the glosses already agree
with it. Anything that disagrees is left out and listed after them.

- **method is طريقة**, plural الطرائق and الطرق (29 glosses; no course uses another word).
- **function is دالة**, plural الدوال (26 glosses).
- **indirection is الوصول غير المباشر** (6 glosses; one crafting-interpreters site said
  طبقة استدلال and is corrected on terms/tail-rejected-forms).
- **debugging is تصحيح الأخطاء** (22 glosses, plus one التصحيح).
- **discussion is مناقشة.** open-data-structures says مناقشة in 18 places and النقاش in 6, and the 6 are fixed on `terms/tail-rejected-forms`. Settled late and recorded here so the next pass does not have to rediscover it or guess.
- **return value is قيمة الإرجاع** (6 glosses).
- **bogo sort is ترتيب بوغو** (4).
- **hash is التجزئة** (3).
- **throughput is الإنتاجية** (4).
- **monitoring is المراقبة** (1).
- **empty string is سلسلة فارغة** (2).
- **acknowledgment is إقرار for a formal acknowledgment of receipt.** **acknowledgment
  is شكر وتقدير for a book's acknowledgments section** (aosabook 8.6 is the second).
- **instance is نسخة**, plural النسخ (11 glosses; three sites still say مثيلات in
  mit-6100l and الموضوع in kinney, which the check reports rather than hides).
- **backend is الواجهة الخلفية**, plural الواجهات الخلفية (5 glosses; one الخلفية).
- **variation is تنويع for a variant of a proof or an argument.** **variation is
  التفاوت for spread or dispersion.** Both are right in their own sense; the split is
  the ruling, and a checker that reports one as a second name for the other is
  missing the split, not finding a defect.
- **variance is التباين, and it is a different term that shares the root.** A page
  about round-trip-time estimation says التباين where the English says "the variance
  of the sample RTTs", and that is correct Arabic doing a different job; a scan that
  only knows the variation split flags it, because the page never writes the English
  word it would have had to exclude. So: variance التباين, variation التفاوت (spread)
  or تنويع (a variant), and تباين is not a form of variation at all. Where one English
  sentence uses variance and variation for the same statistical quantity, which
  networks-systems-approach ch05 does inside one paragraph, the Arabic keeps التباين
  for the quantity and does not switch mid-sentence; التفاوت is for spread and
  dispersion outside that statistical use. Any count of variation sites is an upper
  bound until each site's English is read, because this is the collision the scan
  cannot see.

Four more, each settled on the corpus rather than on a preference:

- **boolean is منطقي in the computer-science courses and بوليانية in introtcs.** Two
  spellings, one per book, and that is accepted: fourteen gloss sites say منطقي and
  introtcs says البوليانية forty-seven times, so neither is a defect and neither book
  moves. A course that mixes the two inside itself is the defect, not the split.
- **NULL is the Latin keyword with its gloss, NULL (قيمة غير معروفة).** The keyword stays
  Latin the way a SQL keyword does; only the gloss is Arabic.
- **DEFAULT is القيمة الافتراضية.** One site glossed it مفتاح أساسي, which describes what
  the option resolves to rather than what the word means; it is corrected and logged
  in `content-src/postgres-internals/defects.md`.
- **tuple is صف, plural الصفوف** (twenty-four sites). An earlier suggestion of زوج is
  retired: no course in the library uses it, and a ruling nobody's pages follow is
  not a ruling.

## What the tools cannot see

Four failure shapes have reached main while both checkers were green. Each is
written here with the example that exposed it, because the next agent will meet
the same shape and neither tool will say a word about it.

**1. A gloss that is a sentence fragment.** mit-6100l's `lists` is glossed once as
المتعلقة بالقوائم, "related to lists". It is a well-formed pair to both checkers:
English on one side, Arabic on the other, inside a bold span. Only a reader sees
that the Arabic is a phrase about the term rather than the term.

**2. A number or a title prefix baked into the name.** `3.1. overview` and
شريحة 1: عنوان المحاضرة are headings that arrived as glosses with their numbering
still attached. Both checkers fold the prefix away, which is right for grouping
and wrong for judging: a name that only ever appears with a number looks settled
to the tool and looks like a title to a reader.

**3. A collision the gate folds on purpose.** An acronym beside its expansion
(mcv / most common values) and a term inside a longer title (assignment /
assignment statements) are treated as one term, because otherwise the report is
all headings. A real collision written in either shape will not be reported.

**4. A negation placed outside the gloss.** `غير **immutable (قابلة للتغيير)**`
says "not immutable (mutable)" and then explains that the value cannot be
changed. The gloss is positive, the prose around it is negative, and neither
checker compares a gloss with its sentence. This one was found only because the
positive gloss collided with mutable on the same page
(`content/mit-6100l/lecture-26--transcript.md:113`, and three recitation pages for
immutable). The same bug on a term that collides with nothing is invisible to
both tools, which is the reason it is written down here rather than left as a
fixed defect: the shape will recur, and the fix is to read the sentence, not to
run the gate again.

**5. A gloss split across a line.** `**Boolean (نوعاً منطقيّاً)**` wraps after
نوعاً, and a reader of the rendered page sees the whole pair. A checker that cuts at
the line break sees a gloss whose Arabic is نوعاً, which is a different word, and
reports a mis-gloss that is not there. Read the rendered page before reporting one.


## Typos are not this pass

A typo you notice while labelling goes into one defects file per course, one line each with the page and the exact string. For an authored course the file is `content/<course>/defects.md`. For a generated course it is `content-src/<course>-defects.md`, because `scripts/build-<course>.mjs` wipes `content/<course>/` on every build: a defects file written there is deleted by the next build, and the notes it held are gone before anyone acts on them. It gets fixed in a separate pass, not inside a terminology change: a labelling diff that also rewrites sentences cannot be reviewed.

## The process

1. Pick one page: `content/<book>/<chapter>--<slug>.md`.
2. Open its source page: `content-src/<book>/<chapter>/<slug>.md`. For an `index` page the source is the chapter's `index.md` **plus** its first section file (`1-1.md`, `2-1.md`, …) — the index page is the chapter intro and the first section merged.
3. Read the page against the source, paragraph by paragraph. Note the English term the source actually uses; do not invent one.
4. Convert: gloss at first appearance, English elsewhere, headings both.
5. Mark exceptions with `<!-- EXC(a): … -->`.
6. Run `node scripts/build-content.mjs` and confirm it exits 0.

7. Run `node scripts/check-glosses.mjs <course>` (or `pnpm check:glosses <course>`). It pulls every bold gloss off the pages and looks for the English term in that page's own source text. A term the source never uses is a synonym you recalled rather than the one the source uses: fix the gloss, not the check. `--all` sweeps every course, `--file <page>` checks one page, `--json` is for wiring it into other tools. A gloss that is right but sits against a misspelled source can be excused in `scripts/gloss-allowlist.json`, one entry per page and term with the reason; excused terms are printed, and the file is not a place to tolerate a class of error. A course whose English lives outside the repo's layout can commit `content-src/<course>/source-map.json` mapping page to source path, and the checker uses it when the usual shapes find nothing. It is a reading aid, not a replacement for the reading: a hit only proves the words are somewhere on the page.
8. Commit the page and its regenerated `src/lib/generated/sections/*.json` together. One page, or one small group of pages, per commit.
9. Before pushing, run `bash scripts/prepush.sh` and commit what it stages.


## Worked example: the chapter 1 page

`content/sicp/c1-building-abstractions-with-procedures--index.md` is the reference. Before and after, from 1.1:

Before:

```markdown
- **التعابير الأوّليّة (primitive expressions)**، التي تمثّل أبسط الكيانات التي تعنى بها اللغة،
في البرمجة، نتعامل مع نوعين من العناصر: الإجراءات والبيانات.
```

After:

```markdown
- **primitive expressions (التعابير الأوّليّة)**، التي تمثّل أبسط الكيانات التي تعنى بها اللغة،
في البرمجة، نتعامل مع نوعين من العناصر: procedures وdata.
```

And the sentence that defines evaluation, before and after:

```markdown
وقيمة التركيب تُحصَل بتطبيق الإجراء الذي يُحدّده المشغّل على *المعطيات (arguments)* التي هي قيم العوامل.

وقيمة الـ combination تُحصَل بتطبيق الـ procedure الذي يُحدّده الـ operator على **arguments (المعطيات)** التي هي قيم الـ operands.
```

## Scope and size

2,735 Arabic pages across 53 courses, about 5.8M words. SICP alone is 31 pages, about 208,000 words, with at least 744 gloss points. The reading is the cost, not the insertions: a page takes as long as it takes to read it against its source.

## A scan is wrong about as often as it is right

Measured once, on the rejected-form audit: 43 candidate sites, 16 verified against the course's own English, 12 proven false positives, 15 left unread. A scan of this kind is wrong about as often as it is right, so its output is a worklist for reading, never a list of defects.

The method note, which is the part worth keeping word for word: **every false positive came from the scan matching a word that the page uses in an ordinary sense, and none came from a bad English match.** That is the opposite of what a checker's author assumes, and it is the third time in one evening that the measurement, not the content, was the defect.

The false positives came in three shapes, and a future scan can filter two of them: the possessive التابع or التابعة meaning "belonging to" rather than method; التباين meaning variance rather than variation; and a different sense entirely, image contrast for variation, a refinement for debugging, a disagreement for variation.

## The collision gate, and the pairs that are not collisions

`scripts/check-term-variants.mjs` asks whether one English term keeps one Arabic name, and it already folds what is spelling rather than naming: diacritics, hamza forms, ى against ي, ة against ه, the article and its clitics, and the sound plurals -ات and -ون/-ين. Those folds are right and should stay.

What it cannot judge is a legitimate second label, and in aosabook sixteen of nineteen reported pairs were legitimate: an acronym and its expansion (GC and garbage collection, VM and virtual machine), a spelling variant (backend and back end), a noun and its derivation (reentrancy and reentrant, serialization and serializing), a compound and its head (prototype and prototype pattern), and the same concept written twice (dead code elimination and dead code removal).

**Ruling.** The glossary row gains an optional `aliases` field: an array of the other labels the course uses for that concept. The gate treats a pair listed there as one concept with two labels and does not report it. The alias lives with the term in the course's own glossary, not in a list inside the gate, because the gate is shared and the vocabulary is the course's. A row without `aliases` behaves exactly as today, so no course has to be edited to satisfy the checker. `note` stays free text for the human reader; `aliases` is the machine-readable half.

Two of the classes are folded mechanically instead of aliased, because the gate can see them: an initialism of a term in the same run (GC and garbage collection), and a pair sharing a stem with a part-of-speech suffix (-tion, -ing, -ent, -al, -ance). What still needs `aliases` is the spelling variant, the compound and its head, and the two names for one thing.

**The shared-skeleton case is a separate rule, because no edit can clear it.** عقد for contract and عُقَد for nodes are two different terms whose consonants are identical, and the gate strips diacritics before comparing, so it reports a pair the glossary itself carries as two rows. Rule: when the pair appears as two distinct glossary rows keyed by two different English terms, the gate reports a skeleton overlap and does not fail the run; when it appears under one English term, it is a collision and fails. A gate that no edit can satisfy teaches everyone to ignore its output, which costs more than the check is worth.
