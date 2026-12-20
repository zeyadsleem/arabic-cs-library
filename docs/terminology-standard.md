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

   **A slide title is a heading, not prose.** `## Slide 31: **Guess-and-check with word problems** (الشريحة 31: التخمين والاختبار مع مسائل كلامية)` is a title a reader reads before the sentence under it, so it follows rule 5 like any other heading: English term first, Arabic gloss in parentheses, the structural label repeated in both halves. It does not get to keep an Arabic that disagrees with the prose two lines down, which is the seam this rule exists to close. A pass that changes the Arabic of a slide title, or of any heading the heading gate compares against the base commit, records the change in `scripts/heading-allowlist.json` with its reason: the gate sees the letters change and cannot tell a deliberate correction from a clipped heading, and the entry is matched on the title's exact current text so it cannot excuse a later, different title on the same line.

**Rule 2 is for generated pages, where the library wrote the prose.** On an
authored Arabic page the pass is the first-appearance gloss and nothing else: the
Arabic stays exactly as the author wrote it, later mentions included. Swapping a
later mention for the English term on an authored page forces الـ onto nouns whose
case and definiteness come from the sentence around them, and across a course of
tens of thousands of lines that is where a mechanical pass destroys the writing
instead of translating it. `ocaml-cs3110` is the case that made this clear: its
pages are authored Arabic prose, and a pass that replaces later mentions ends up
rewriting sentences the author wrote correctly.

## The library's own headings

Every course shares a set of structural sections. Their English is the same in
every book, so it is fixed here rather than left to each page's own vocabulary:
a concept heading earns its English from the source, and these do not need one.

| Arabic | English |
| --- | --- |
| مقدمة | Introduction |
| مناقشة | Discussion |
| الخلاصة | Conclusion |
| المراجع | References |
| قراءات إضافية | Further Reading |
| شكر وتقدير | Acknowledgments |
| ملاحظات | Notes |
| الأسئلة الشائعة | FAQ |
| تمارين | Exercises |

The rule is the same one as for any heading, `English (عربي)`, and the English
comes from this table rather than from the page's source: `## References
(المراجع)`. A numbering prefix or trailing punctuation does not change the
heading's identity (`## 3. المراجع` is References too).

`check-headings` treats these as a class rather than as exceptions. A bare
المراجع is reported as `structural`, with the English the table gives, and it
fails the course the way any other missing English half does. That is on purpose:
a course that translated ninety-nine headings and left المراجع bare has a visible
seam on every page, and the mapping was never written down, so nothing caught it
before `go-production` showed 37 of them.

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

## The conversion guard

Every mechanical pass that rewrites a gloss pair runs under this guard. Rewrite a site only when all six conditions hold. Reject otherwise, leave the page in its old shape, and list the site in the pull request with the reason.

1. **The italic span must contain the term's head noun.** The Arabic inside the span has to be a noun phrase that can stand alone as the term: a noun, with or without its article, its adjective, or a following genitive. A bare adjective or participle agreeing with a noun outside the span is rejected. All twelve Kind B sites fail this.
2. **The gloss must still name the thing.** After the rewrite, the text inside the parentheses has to contain the head noun of the English term. If it does not, the Arabic head noun is still sitting in the sentence and the English term repeats it, which is exactly `الحالة **intrinsic state (الجوهرية)**`. Reject.
3. **No numerals or foreign matter.** A span containing a count, a unit, a citation marker or any token that is not part of the term is rejected. `*633 تركيبةً اختزالية*` is the case that got through.
4. **No verb slots.** A span that is a verb or verbal noun filling a verb slot is not converted mechanically. It needs the EXC(a) marker and a human read, as the standard says. `*تغطّي* (cover)` is the case that got through.
5. **No nested emphasis, no wrapped parenthetical.** Reject a span that sits inside another bold or italic run, and reject a pair whose parenthetical is separated from the span by a line break. The first produced the broken bullet at `state--index.md:127`; the second produced the half-converted pair at `double-buffer--index.md:176`.
6. **Strip the source's own italics.** If the English inside the parenthetical is italicised in the source (`(*keyed permutation*)`), the bold term must not inherit them. Build `**English (عربي)**` with the English plain.

A pass that rejects a site leaves it in the page's old shape and lists it with the reason, so a partly converted page is a stated state rather than a silent one. These six conditions catch every defect the network-security conversion audit found, and each one was a real site on a published page before it was caught.

## What converts, and what does not

**Converts: terms of the discipline.** `function`, `array`, `matrix`, `loop`, `compiler`, `predicate`, `operand`, `closure`, `heap`, `stack`, `type`, `scope`. These are the words a reader comes to this library to learn in both languages, and they are the reason the pass exists.

**Does not convert: plain nouns, academic disciplines, product names, person names.** Mathematics stays الرياضيات; a person called Knuth stays Knuth; a language called Scheme stays Scheme; "the design of the program" is prose, not terminology.

The failure this prevents: an agent converts the technical words and leaves the core vocabulary in Arabic, so a page ends up with `الـ compiler` in one sentence and `مصفوفة رياضية` in the next. That mix is exactly the inconsistency the pass is meant to remove. Decide per term by asking what the source means by it, and be consistent on the page.

## Acronyms

One pair of parentheses holds the Arabic gloss and then the acronym, separated by an Arabic comma:

`**instruction set architecture (معمارية مجموعة التعليمات، ISA)**`

Not `**instruction set architecture (معمارية مجموعة التعليمات) (ISA)**`. After the first appearance, the acronym alone carries the sentence: `فالـ ISA هي...`.

## Assembly pages: what stays Latin, and what address means

Assembly chapters (dive-into-systems `c5`, `c7`, `c8`, `c9`) are where a well-meant pass does the most damage, because half of what looks like English is the machine's own vocabulary. The rule for them:

**Never touched.** Mnemonics (`mov`, `lea`, `push`), register names (`%rax`, `%eax`, `w0`, `x29`), hex and binary literals (`0x4006C5`, `0b0111`), AT&T `%` syntax, and the contents of a table cell. A pass does not edit these and does not translate a table cell: a table is data, not prose.

**Latin term, Arabic gloss at first appearance on a page.** `instruction (التعليمة)`, `register (السجل)`, `operand (المعامل)`, `opcode (رمز التشغيل)`, `addressing mode (نمط العنونة)`, `effective address (العنوان الفعّال)`, `displacement (الإزاحة)`, `immediate value (قيمة فورية)`. After the first appearance the English term alone carries the sentence, as rule 2 says.

**`address` is the exception, and the one a pass gets wrong.** It is a plain noun in most sentences and takes the Arabic word عنوان:

- `يحسب الـ instruction عنوان المتغيّر في الـ memory.`
- `تحمل السجلات عناوين تشير إلى مواضع في الـ memory.`

It stays Latin only where the sentence is about an address as a value held in a register, a field or a table entry, where عنوان would read as the location rather than the bits:

- `يخزّن الـ register `%rsp` الـ address 0x7ffd4a.`
- `يحوّل جدول الصفحات الـ address الافتراضي إلى الـ address الفيزيائي.`

The test: if the sentence says *where* something is, write عنوان; if it says *what bits* a register or a table entry holds, write address. The glossary row `address | عنوان` is the plain-noun rendering; the Latin form above is the exception, not a second term.

**One vocabulary per course.** The Arabic for addressing mode, effective address, displacement and immediate value is settled in the course glossary, and a page pass uses those words rather than coining a second rendering.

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

`go-tour` is generated as well, but by a different route: `scripts/build-go-tour.mjs` reads `src/lib/tour/translations/<module>.json`, validates it node for node against `src/lib/tour/source.json`, and writes `src/lib/tour/lessons.json`, which a block in `scripts/build-content.mjs` turns into the section files. It never writes a `content/go-tour/` directory, which is why the checkers below cannot see it.

`go-tasker`'s builder rewrites every page it publishes without deleting the directory first, so a hand edit to `content/go-tasker/` survives until the next build overwrites that page and then silently disappears; edit `content-src/go-tasker-translations/` and rebuild, the same as the rest.

For those, the Arabic page you convert is the one under `content-src/` (for kinney: `content-src/kinney-translations/<key>.md`), then run the course's generator and commit what it produces. SICP is authored: `content/sicp/*.md` is edited directly, and `node scripts/build-content.mjs` regenerates the section JSON from it.

If you find another generated course, add it to this list in the same pull request that taught you.

## Committing generated files

CI decides this, not preference. `.github/workflows/ci.yml` runs the `content` script and then `git diff --exit-code` over the generated `content/` directories, their structure files, and all of `src/lib/generated`. Everything the generators produce therefore has to be committed and match exactly: `src/lib/generated/manifest.json`, `glossaries.json`, `search-index.json`, and every section JSON. A branch that leaves a generated file modified in the working tree fails CI, so reverting `manifest.json` to keep a diff small is not a shortcut, it is a red build.

The last step before every push is one command: `bash scripts/prepush.sh`. It runs `pnpm install --frozen-lockfile`, then the full content build (`npm run content`), then the slow and networked gates (`npm run check:heavy`: the content audit, the link, quiz and term sweeps, the archive-object and archive-map checks, and the spec-against-film check), then stages everything under `src/lib/generated`, `content` and `content-src`. It then gates the staged tree: in-page anchors library-wide; headings, term collisions and damaged tokens compared against the base commit for the courses this push touches; each touched course's own validity check, its quiz quotes and its glossary slices; conflict markers; foreign tokens on the staged pages; and `check_rows_have_specs.py`, which fails a video row no spec claims. A merge commit additionally sweeps quizzes and headings across the whole library. Then it prints exactly what it staged and stops without committing. Read that list, commit it with your own message, and push.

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

### Merging main, and the test that answers a different question mid-merge

`npm run test:content` includes `tests/generated-content.test.mjs`, which rebuilds
every generated course and then asks git whether the rebuild dirtied the tree. On
a committed tree that answers "does content/ match a build from its sources". In
the middle of an uncommitted merge it answers nothing useful: HEAD is still the
pre-merge commit, so every file the incoming branch changed reads as dirty after
the rebuild, and a healthy main looks broken. Commit the merge first, then run the
test, then push. A merge that fails it before the commit has not been tested yet.

To check a ref before you merge it, `bash scripts/premerge-check.sh [ref]` runs the
same test against that ref in a throwaway worktree, where HEAD and the tree agree.
It exits non-zero when the ref does not build its own content, which is the state
where merging it drops a drift into your branch that your course cannot repair.
The worktree has no dependencies of its own: the script links the current
checkout's `node_modules` into it, and refuses to report a verdict at all when
there is none, because a worktree without dependencies fails every build and would
read as a broken ref. Exit 2 means the script could not answer, not that the ref
is bad.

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

The same goes for a Latin word at the front of the Arabic half. `WebAssembly (w/
WASI) (WebAssembly (مع WASI))` repeats the English half's own first word inside
the Arabic; the word the Arabic repeats is already standing in front of it, so it
goes and the heading reads `WebAssembly (w/ WASI) (مع WASI)`.

**A heading and a page title follow the same two rules when the Arabic half
carries a parenthetical of its own.** Take the inner parenthetical first, then
decide how the outer pair is written:

1. **The inner parenthetical is Latin only, and every word of it already stands
   in the English half: delete it.** The rule above. The reader has just read
   that word, so the Arabic loses nothing, and the nesting goes with it.
2. **The inner parenthetical contains Arabic: keep it, and write the outer pair
   in square brackets.** Deleting it would delete Arabic words, which no rule
   permits, and nesting two sets of parentheses still renders badly in a
   right-to-left line. The heading or title keeps every Arabic word, parenthesis
   included, and the gloss goes in brackets:

- `Before v3.10.0 (deprecated) [قبل الإصدار v3.10.0 (مهمل)]`
- `Use offline cache (no network) [استخدام التخزين المؤقت دون اتصال (بدون شبكة)]`
- `Compile your code before using it (recommended) [ترجم الكود قبل استخدامه (مُوصى به)]`

The rules apply wherever a heading or a page title is composed: by hand in a
sweep, in the nav titles of a structure file, and in the build of a generated
course, which applies both in one place to headings, page titles and nav titles
alike. The bracket is a rendering decision, not a change to the Arabic: what
sits inside it is exactly what the page had, parenthesis included. A heading
whose Arabic half is a bare technical name still keeps no gloss at all.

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

### When two names have the same number of sites

The pages usually say which name wins: count the sites and the majority is the
course's name. A tie is the case this section answers, and it has one rule.

**On a tie, the glossary row wins.** A row records a decision that someone made;
the pages only record usage, and a tie means the usage never settled. So the
losing site moves to the row, not the row to the losing site. The ten families
that made this rule in `mit-6100l` are the worked examples: `modular` (four
renderings, one site each) settled on the row's وحدوية; `running product`
(حاصل الضرب المتراكم against حاصل ضرب تراكمي), `ide` (بيئة التطوير against بيئة
التطوير المتكاملة), `lost woods` (الغابة المفقودة against الغابة الضائعة),
`shorthand notations` (صيغ مختصرة against ترميزات مختصرة), `getters and setters`
(طرائق against دوال), `workout` (جلسة التمرين against تمرين رياضي), `size` (معامل
للسعة against حجم), `knowledge of concepts` (معرفة المفاهيم against الفهم
المفاهيمي) and `recitation` (حصة المراجعة against جلسة التمارين) each had one
site on either side.

**The exception: a row that is wrong for the term moves, and the pages keep
theirs.** The tie-break is not a licence to keep a mistranslation. `floating
point numbers` had a page majority for الأعداد العشرية and a row for الأعداد ذات
الفاصلة العائمة; the majority was the losing side, because الأعداد العشرية says
decimal numbers, which is a different term the same course already uses for
decimal. `extremes` was the same shape from the other direction: the row said
التطرف, which means extremism, and the pages' القيم القصوى was the term. A row
that is not a lemma at all (a pronoun, a dual, a tanwin, a sentence fragment:
تحويلها, تخمينا, عاملان مدمجان, موقعا في الذاكرة, نصله) also moves, for the reason
this page gives elsewhere: a glossary is a list of terms.

**Settled: operator is العامل, plural العوامل.** Not المشغّل, and not المعامل. The
pages had three renderings of it (العوامل in about thirty sites, المشغّل in two
page glosses and the glossary row, and العاملات once, a broken plural), and the
plural the pages already used is the one that won. The argument that settled it is
the collision, not a preference: on this course معاملات carries operands, in
"unsupported operand types (أنواع معاملات غير مدعومة)", and a course that teaches
both cannot call them the same word. So operands are المعاملات and operators are
العوامل, and a pass that moves either one has to look at what the other is doing on
the same page.

**Operand is المعامَل عليه, not المعامَل, and the reason is orthography rather
than taste.** These pages carry no diacritics, so parameter المعامل and operand
المعامَل render identically in every sentence a reader actually sees: a
distinction that exists only in the standard is not a distinction. المعامَل عليه
is distinct in plain writing, which is the only test that matters. A term that
needs vocalisation to be read correctly is the wrong term; the answer is a
different word, never a harakat pass.

**Accepted pair: vertex is رأس and node is عقدة, and mcs says so on the page.**
The two are not a variant to unify. Definition 10.0.1 of mcs writes
`ويُسمّى الرأس عقدةً أيضًا، والكلمتان «رأس» و«عقدة» تُستعملان بالتبادل`, and the
chapter 12 definition of a simple graph writes `تُسمّى الرؤوس عقدًا (nodes)،
وسنستعمل الكلمتين بالتبادل`. Where the book itself offers both names and tells the
reader it uses them interchangeably, the Arabic that carries both is faithful, and
a pass that picks one and deletes the other is editing the source's usage, not
labelling it. Leave the pair alone; a note here is the fix, so the next pass does
not "correct" it back.

**A glossary row is evidence of a decision, not proof of one.** The aosabook row
for `workflow` said مسار العمل, and it had been written from the one chapter that
glossed the term; the rest of the book said سير العمل in 72 places. A row written
from a single page can lock in a name the book never uses, and once it is in the
glossary the checker reports the 72 sites as the drift. When a row and the pages
disagree, count the pages, not the row. `scripts/check-term-coverage.mjs` exists to
make that cheap: it lists the English terms a page's source uses that the page
never names the glossary's way, which is where a row written from one page shows up.

**Settled: graph is رسم بياني.** Every course that names the mathematical object
in its glossary says رسم بياني: `discrete-math`, `introtcs`, `hello-algo`,
`algorithms-unplugged`, `learn-ocaml`, `kinney`. None of them enters it as مخطط,
which those courses keep for a diagram or a chart, and `aosabook` says رسم بياني
for `scene graph` and `product graph` and رسوم بيانية for `flow graphs`. `mcs` was
the one course saying رسم alone, in its own headings and its glossary, and a pass
moved it onto رسم بياني to match the library. مخطط is not wrong for a chart: it is
the other sense of the same English word, settled apart in
[term-variants.md](term-variants.md) under Senses that split, and a pass that finds
مخطط on a page has to ask whether the sentence is about a graph or about a plot.

The accepted residual ambiguity is that parameter reads المعامل and an operand in
running prose can read المعاملين where the sentence has just named its operator
("if both المعاملين are integers"). That is accepted knowingly: the operator is
in the same sentence, so the reader is never left to guess. Do not "fix" either
term by moving the other.

## Heading chrome: the clause after the name

**Settled.** A heading whose Arabic is the settled name plus a trailing clause the
English heading does not carry is accepted heading style, not a variant. It is not
to be shortened, and a pass that shortens it is wrong.

`Common pitfalls (المزالق الشائعة وكيف تتجنّبها)` carries the name and then a clause
a title can afford: "and how to avoid them". A reader scanning a table of contents
learns something from the clause that the bare name does not tell them, and the
Arabic of a title is allowed to say more than the English when the English is
terse. Shortening it to `المزالق الشائعة` to make a checker quieter is the trade
this rule forbids.

The measurement behind it, on kinney after the terminology pass: 375 remaining
variant sites, of which 266 sit in 70 terms whose Arabic differs from the settled
name only by a trailing clause or an inflection of the same head word. The count
was the reason to write the rule down: three quarters of what looked like
unfinished work was heading style.

What is *not* covered: a clause that carries a different word for the term itself
(`المآخذ` for pitfalls where the course says `المزالق`), or a prefix that changes
what the section is (`نمط:` in front of a name). Those are terminology and are
fixed like any other site.

The checker cannot tell a clause from a second name, so it keeps reporting these.
That is the same class as the two other gaps below: the tool is measuring a proxy
and the reader is the one who knows the difference.

## A Latin gloss inside the Arabic half

**Settled, with a gate defect recorded.** Where the English half of a bilingual
heading already carries a Latin term, a duplicate Latin gloss inside the Arabic
half may be dropped. The heading gate must not read that as clipping; today it
does, because it counts Latin letters and a dropped gloss lowers that count.

The example, from kinney:

```markdown
## Mapped types (الأنواع المُسقطة (Mapped Types): تحويل أنواع الكائنات)
```

`Mapped Types` stands twice in one heading, once as the English half and once
nested inside the Arabic half, which renders as a parenthesis inside a
parenthesis. Dropping the inner one loses nothing and reads better:

```markdown
## Mapped types (الأنواع المُسقطة: تحويل أنواع الكائنات)
```

`check-headings.mjs --against origin/main` reports that change as `clipped-arabic`,
because its test is `arabicCount(now) >= arabicCount(before) && latinCount(now) >=
latinCount(before)` and the Latin count fell. The rule is right for Arabic and
wrong for a duplicated Latin gloss. Until the gate learns the difference, the
heading stays as it is: allowlisting it would also excuse the Arabic change in the
same heading, which is worse than the nesting.

## One Arabic name for two terms: locator and selector

**Settled.** In the testing courses `locator` is محدِّد الموقع and `selector` is
المحدِّد. The glossary had both as المحدِّد, which is one Arabic name carrying two
English terms a reader meets in the same paragraph: a Playwright locator and a
CSS selector are different things, one of which finds elements and one of which
is a pattern written into the other.

The pages had already half-decided it: fifteen sites wrote Playwright's locator as
محدِّد الموقع before the ruling, and every selector page wrote المحدِّد. The rows
and the remaining gloss sites now follow, including the derived rows (locators,
locator hierarchy, semantic locators).

The test this pair passes is the one the collision gate exists for: could a reader
be misled in one sentence? Here, yes, and that is why this pair was ruled on
rather than counted.

## The eight rulings, closed

The kinney pass left eight families it could not settle from the source. They were closed on 2026-12-12 in the branch that converted them, so each one is now a decision to apply rather than a question to re-open. The counts are sites on kinney's pages, measured before that pass.

**microfrontends is الواجهات المصغّرة.** 46 sites moved off the front-end phrasings: الواجهات الأمامية الدقيقة (18, three of them carrying a لـ prefix), الواجهات الأمامية المصغّرة (15), واجهات أمامية دقيقة (5), واجهة أمامية دقيقة (3), واجهات أمامية مصغّرة (3), واجهاتك الأمامية الدقيقة (1), واجهاتٍ أمامية مصغّرة (1). The pages already wrote الواجهات المصغّرة 33 times, and the glossary already carried the singular as واجهة مصغّرة. micro is the head word being rendered, and الأمامية الدقيقة reads as a precise front-end to a reader who does not know the English. The rows for microfrontends and micro-frontend moved to the same name.

**React Compiler is مُصرّف React.** Two sites, both the same heading on react-performance--index, moved off المصرّف التلقائي. It is a product name, and المصرّف التلقائي describes it rather than naming it. The row already said مُصرّف React.

**closing is خاتمة.** The one الختام, on react-performance--web-workers-with-react, moved to the خاتمة the other four Closing headings already used. Five against one is too close to call on volume, but the feminine form is what the courses that write a closing section use.

**third-party libraries is مكتبات الطرف الثالث.** الأطراف الثالثة and المكتبات الخارجية moved to the singular الطرف, which is the standard Arabic for third party. Two of the three sites also lead with a verb the English does not have; the prefix stays, under the heading rule below, and only the term moved.

**promise is وعد.** The row's وعدًا was a case ending inside a sentence, not a name, so the row now reads وعد, and the two page sites that used the sentence form moved to الوعد. كائن الوعد stays available where a sentence needs the object.

**panels is لوحات.** The nine الألواح sites moved to لوحات, the name the row and 80 sites already used: the four panels of a trace viewer, the three-panel view, and the VS Code panels. Two of the nine gloss panes rather than panels; they are the same regions of the same page, so they take the same name.

**spacing splits by sense.** التباعد is the spacing scale a design system defines, its tokens, and the utility family. المسافة is a concrete distance in a sentence, which is what Tailwind's `space-*` and `gap-*` utilities set. 28 sites moved: 26 that named a concrete distance, with the headings and captions that title them, from التباعد to المسافة, and two مقياس المسافات to مقياس التباعد. The pair is recorded in [term-variants.md](term-variants.md), so the checker reports it as a decision instead of a variant.

**A heading may lead with a verb the English does not have.** Accepted heading style, the same treatment as the trailing clause: `### Event handlers (التعامل مع معالجات الأحداث)` keeps its التعامل مع. The shortened form reads worse than the extra verb, and the English half stands beside it. Six headings in kinney have this shape with a bare-noun English half; the larger set where the English carries its own gerund is a faithful translation and was never in question.

## Two English terms, one Arabic name

The checkers ask whether one English term keeps one Arabic name. Neither asks the
reverse, and the reverse is usually not a defect: two English terms for the same
idea can share one Arabic name without misleading anyone.

kinney's `additional reading` and `further reading` both take قراءات إضافية. They
are near-synonyms naming the same kind of section, the two kinds of page never sit
beside each other, and splitting them would invent a distinction the source does
not make. Written down here so the next pass does not spend an hour rediscovering
that and then split the pair to satisfy a count.

The defect is one Arabic name for two terms a reader has to keep apart in one
sentence: operator and operand, statement and instruction. The test is whether a
reader can be misled, not whether the strings differ.

**introtcs, four pairs the headword pass collapsed.** Folding the definite article
off 224 introtcs headwords made Arabic names identical where only the article had
separated them. Four of the eight new collisions are homonyms and stay as they
are, recorded here so a later pass does not split them to satisfy a count.

- `BFS` and `breadth first search` share بحث بالعرض أولا. The acronym and its
expansion are one term; the course never sets them against each other.
- `onto` and `surjective` share مغطية. The two English words are synonyms, and the
course uses them interchangeably in the same lecture.
- `heads` and `image` share صورة. The face of a coin in the probability lecture and
the image of a function in the mathematics background are two senses of one Arabic
word, and no sentence carries both.
- `arrays` and `matrices` share مصفوفات. Arabic calls both مصفوفة; the course
distinguishes them by dimension in the sentence, not by name.

### Recording a homonym

A collision is not automatically a defect, and it is not automatically fine
either. The question that decides it is testable: **does the book's own pages
already write a distinct Arabic name for one of the two terms?** If they do, that
row takes the name the pages write, the gloss sites on those pages stop drifting,
and the collision is resolved by the row. If they do not, it is a homonym: two
different English terms that legitimately share one Arabic name in this book, and
the pair is recorded rather than renamed. Inventing an Arabic name for a row no
page uses is the one answer that is always wrong, because it turns a glossary
ambiguity into a drift site and sends a reader from the glossary to a page that
does not say the word.

The record is `scripts/term-collision-homonyms.json`, one entry per pair:

```json
{
  "course": "kinney",
  "ar": "شبكة",
  "en": ["grid", "network"],
  "reason": "a CSS grid and a network are both شبكة; the Tailwind chapter is about layout and the MSW chapter about requests, and neither writes a second name"
}
```

`check-term-collisions` reads that file, prints the pair under its own `hom` mark
with the reason, and stops failing the course on it. An unrecorded collision still
fails. Three things about the record are deliberate:

- **It is the only place the decision can live.** A reason in a commit message is
  read by nothing, so the next agent meets the same collision with no evidence
  that it was settled.
- **It describes one collision, not one name.** Every English term under that
  Arabic name has to be in the record. A third term arriving later is a new
  question, and the collision comes back rather than hiding under the old record.
- **The reason says why both renderings are defensible in that book**, in one
  line: what the two things are, and where the book keeps them apart. A record
  with no reason is not read at all.

A pair that is one concept the source names two ways is not a homonym and does
not belong in that file: it goes in `scripts/term-collision-allowlist.json`,
which already holds the pairs where both English terms name the same thing. Both
records are printed, never silent, and neither is a way to clear a count: the
page check above comes first, and a pair whose pages write a distinct name is a
row correction instead.

**Should a duplicate row be merged? No.** The two rows stay and the pair is
recorded. A merge deletes an English name from the glossary, and the glossary
page renders only `en`, `ar` and `firstPage`, so the note that was supposed to
carry the dropped name is invisible to the reader: someone who meets the term on
a page and looks it up finds nothing, and the page's own gloss is stranded in
NOT IN THE GLOSSARY. Restoring a row and recording its pair keeps both English
names findable, and the reason lives where the gate reads it. Four rows merged on
2026-12-12 were restored for this reason, and it is the pattern for any further
duplicate.

### The same question asked of one row: a leading ال that is not the article

Before a row is read as carrying a definite article, read it aloud as a
dictionary entry and ask whether the ال is doing article work. التزام and
التزام على مرحلتين open with the ا and ل of the form-VIII masdar of لزم, so
stripping them leaves «لتزام», which is not a word. التقاط الاستثناء in mit-6100l
is the same shape. Those rows are already in the form the rule asks for, and the
counter that flags them is counting letters: leave the row alone and do not chase
the count. The test is the question, not a list of exceptions, and it is not a
licence to leave articles on anything that merely looks odd.

## One Arabic name for two terms: introtcs permutation, parity, invariants, substring

**Decided 2026-12-12, not yet applied.** These four are the collisions that can
mislead, because both English terms live in the same course and a reader meets them
close together. The names are settled:

- `permutation` is التقليب, against `commutativity`'s التبديل.
- `parity` is الزوجية, against `equivalence`'s التكافؤ.
- `invariants` are شروط ثابتة, against `constants`' ثوابت, and it matches the
  course's existing row for `invariant`, الشرط الثابت.
- `substring` is سلسلة جزئية, against `partial`'s جزئية.

They are not applied yet, and the reason is worth keeping: تبديل، تكافؤ، ثوابت and
جزئية each carry their ordinary senses across dozens of sites. التكافؤ alone appears
on seventeen pages, most of them meaning equivalence, and تبديل covers permutation,
commutativity and a plain swap. Which English term an occurrence renders can only be
told by reading it, so the fan-out is a pass of its own, one occurrence at a time.
A blind replace would rename equivalence wherever parity was meant and the reverse,
which is the defect this section exists to prevent. Until that pass lands,
`check-term-collisions` keeps reporting these four pairs, and that is the correct
state rather than a green bought with a substitution.

## Build rules that fail silently

These bit agents the hard way. Every course's builder probably behaves the same, and none of the failures announce themselves.

**1. Exception markers have a length limit.** A long English sentence inside an `<!-- EXC(a): … -->` comment trips the builder's "N consecutive Latin words" rule and the page republishes in English. Keep the marker short: `<!-- EXC(a): noun for gerund slot -->`. The reasoning goes in the pull request body, never in the page.

**2. Link targets must survive the conversion.** When a term is the text of a link, turning it into a bold English label drops the link and invalidates the page. Keep the link and put the gloss inside it: `[**expression (تعبير)**](…)`, not a bare bold label where the link was.

**3. The build exiting 0 proves nothing.** In kinney, `build-kinney.mjs` exits 0 and publishes the page in English when a rule trips; only `scripts/check-kinney.mjs` catches it. Find that course's checker, run it after every batch, and read its report. The build exit code tells you nothing about whether the page is right.

## What the tools cannot see

Every checker here measures a proxy. These four blind spots cost a day to find, and each one was found by reading a page against its source, never by a number.

**1. The variant report only sees a term that is glossed twice.** `check-term-variants` groups by the English term on the gloss sites it finds, so a page naming a term the glossary does not carry never appears in its page-variant list. Three aosabook sites sat in that gap: `traits` glossed as السمات against the glossary's خصائص, `compile time` as زمن التصريف against وقت التصريف, and `embedded Linux` as المدمجة alone against لينكس المدمج. Read the drift list as its own list of defects, not as an explanation of the variants printed above it.

**2. A gloss that absorbs context reads as correct to every check.** One bdb page glossed the source's `API` as واجهة برمجية لنظام التسجيل, folding the sentence's "of the logging system" into the term. `check-glosses` finds `API` in the source, so the gloss passes, and nothing else looks at the Arabic at all. The English side of a gloss is the source's term and the Arabic side names that term alone; the sentence keeps its own words.

**3. A headword borrowed from one sentence is not a lemma.** The aosabook glossary listed `maintainer` twice, once as مسؤولة, the feminine singular from one contributor's sentence. Both page descriptions were right and the row was still wrong, because a glossary is a list of terms. Use the lemma, and check that a term appears once before trusting a count.

**4. Wording changes fan out into the quiz and the glossary.** Quiz files quote page text and glossary rows carry page spellings, so one changed gloss can strand both. On the aosabook pass, two quiz quotes and two glossary rows went stale in a single commit. `check-quiz` catches the quotes and `check-term-variants` catches the rows: run both after any batch that changes wording, not at the end of the branch.

**5. One Arabic word can carry two English terms and still be right.** `iteration` and `redundancy` are both التكرار in aosabook, and each is the standard rendering in its own field: iteration in bdb's log-cursor sentence, redundancy in Graphite's data copies and the distributed-systems chapter's section heading. They never share a chapter, so no reader meets both at once, and the only substitutes are الاحتياط and التضاعف, which read as spare capacity and as doubling rather than duplicated copies. Left as an accepted residual: `check-term-collisions` will keep reporting it and nobody should go and change it.

**6. A compound row is invisible to a search for its head word.** Renaming schema and wizards left three glossary rows stale: meta-schema, schema-less and protocol wizard still carried the old Arabic after the pages had moved. Each one is a separate row keyed by its whole English string, so a pass that looks for `schema` and `wizard` walks straight past them, and the drift only shows up when the variants checker is run over the finished pages. Rename a head word and check its compounds by hand.

**7. A course with no `content/<course>/` directory is invisible to the gloss, heading and term-variant checkers.** The three checkers discover a course by its directory under `content/`, so `go-tour`, whose 103 pages are built from `src/lib/tour`, answers `No such course: go-tour` from `check-glosses`, `unknown course(s): go-tour` from `check-headings`, and `go-tour: no pages found for go-tour` from `check-term-variants`. A clean run of all three therefore says nothing about that course, and neither does a run that fails on every other course. The only gates that read those pages are `scripts/build-go-tour.mjs`'s own validator, which compares each translation with its source node for node, and `audit:content`, which reads the built sections. Closing the gap is a change to course discovery in the three checkers, not to a page, and it is not done as part of a terminology pass.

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

`mit-6100l` keeps its English outside the repository. `content-src/mit-6100l/source-map.json` maps each page to the files `scripts/import-mit-6100l.mjs` extracts from OCW, and `.gitignore` keeps everything under `content-src/mit-6100l/` except that one map, so the map is right and its targets are absent until the import runs. Run `node scripts/import-mit-6100l.mjs` (about a minute) before `check-glosses` on this course. Without it the checker resolves no source files at all and prints `0 glosses` beside 121 pages with no source file, which reads like a clean course and is not one.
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

## parameter and argument are two terms

`parameter` is **معامل** and `argument` is **وسيط**. A course that has both
English terms has both Arabic names, and a gloss that collapses them is wrong
even when the sentence still reads: the reader loses the distinction the book
is making. `crafting-interpreters` had `**parameters (وسائطه)**` on
`resolving-and-binding`, which is the argument's name on the parameter's English
term, and it is fixed there.

This is a rule, not a one-off. A translator who merges the pair once merges it
again in the next course, so a pass that finds one of the two glossed with the
other's name fixes it and says so in the pull request.

## What is not a naming difference: number and gender

A name written in another grammatical number, or with the gender the sentence's
own noun demands, is the same name. The lemma is what the glossary holds; the
sentence decides the inflection.

- Number: `**query strings (سلاسل الاستعلام)**` against the row
  `query string = سلسلة استعلام`, and `**strings (سلسلتان نصيتان)**` for two of
  them. Both are reported apart as number forms and never fail a run.
- Gender: `dive-into-systems` glosses `binary` as **ثنائية** in the row and
  writes `النظام الثنائي` on the page, because النظام is masculine. That is
  agreement with a noun outside the gloss, not a second name for the term, and
  it is not drift.

`check-term-variants` folds the dual and the sound plurals. It cannot see the
gender of a noun outside the gloss, so a site that differs only in agreement is
left alone by hand and noted here rather than "fixed" on the page.
