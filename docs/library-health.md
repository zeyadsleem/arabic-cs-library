# Library health: what is already checked, and what is not a defect

Measured on 2026-12-11 against `main` at `4fc902bc76010fbcf5d62b948a5613c0fce00c59`: 54 courses, 2,859 pages.

Re-run this file's numbers before quoting them. A health doc that does not date itself turns into a lie within a week, and most of the counts below move whenever a translation lands.

## Re-measuring

```
npm run test:content                                   # 211 tests, generated content matches its sources
node scripts/check-headings.mjs [course]               # heading shape, English-first rule
node scripts/check-glosses.mjs --all                   # bold English glosses against their source text
node scripts/check-quiz.mjs <course>                   # quiz structure, keys, explanations
node scripts/build-content.mjs                         # regenerate content/ after touching a source
```

The h1 and title counts in this file come from this snippet over `src/lib/generated/sections/*.json`:

```python
import json, glob, re
h1diff = generic = 0
for p in glob.glob('src/lib/generated/sections/*.json'):
    d = json.load(open(p))
    m = re.search(r'<h1[^>]*>(.*?)</h1>', d['html'], re.S)
    if m and re.sub('<[^>]+>', '', m.group(1)).strip() != d['title'].strip():
        h1diff += 1
    if re.match(r'^(introduction|summary|recap|conclusion|preface|foreword|review|appendix|overview|index|مقدمة|مقدّم|ملخص|خلاصة|خاتمة|الملحق|تصدير|مراجعة|نظرة عامة)\b',
                re.sub(r'\([^)]*\)', '', d['title']).strip(), re.I):
        generic += 1
print(h1diff, generic)   # 297 97 on the commit above
```

## 1. Checked and not a defect

### Formulas look destroyed to any text scan

| course | pages | pages with formulas |
| --- | --- | --- |
| mathematics-for-cs | 219 | 188 |
| hello-algo | 118 | 86 |
| discrete-math | 44 | 35 |
| introtcs | 26 | 23 |
| mit-6100l | 120 | 23 |
| sicp | 31 | 22 |
| open-data-structures | 14 | 14 |
| 500-lines | 23 | 12 |

Every formula is written twice: once as hidden MathML for screen readers, once as visible spans. Strip the tags and you get the variable three times over plus the raw LaTeX macros (`\card`, `\log`) as if they were prose. A reader sees one clean formula.

Do not file these counts as defects, and do not "clean" the macros. This was investigated once, from a scan that reported 9,183 leaked macros in `introtcs` alone.

### Four hello-algo titles end in `*`

`chapter_data_structure--character_encoding`, `chapter_data_structure--number_encoding`, `chapter_tree--avl_tree`, `chapter_array_and_linkedlist--ram_and_cache`.

The asterisk is the book's own marker for optional and more advanced sections, and the book says so in its preface (`content/hello-algo/chapter_preface--suggestions.md:17`: sections marked with `*` after the title are optional and somewhat more challenging). The English source carries the same asterisk. Removing it deletes a signal the book explains and uses. If the marker should look deliberate rather than stray, that is a styling decision, not a content fix.

### 297 pages whose h1 differs from their title

Definition: first `<h1>` text is not exactly equal to the frontmatter title. The causes are formatting, not wrong titles: `ostep` and `mit-6100l` pages whose h1 begins `Chapter 26 …`, code-template headings, and headings that repeat the title with different spacing or a trailing anchor.

An earlier pass reported 198 for the same question using a narrower comparison. Quote the number with its definition, or re-run the snippet above.

### 97 titles that name no subject

`Introduction (…)`, `Summary`, `Preface`, `الملحق`, `مقدمة`. The largest group is `aosabook`, where `Introduction (Contingent: نظام بناء ديناميكي بالكامل)` is that article's introduction, and the chapter introduction of a book is an introduction. Not a defect.

### The gloss checker's 20 unchecked courses

`node scripts/check-glosses.mjs --all` currently reports 2,760 pages, 8,260 glosses, 13 glosses that do not appear in their source, 905 Arabic-first bold terms, and **20 courses not checked at all**. A course in that list has no number to trust in either direction: a clean line is not a pass, it is an absence of measurement.

Twelve found no bold gloss to check: `500-lines`, `backend-first-principles`, `crypto-101`, `effective-go`, `go-faq`, `how-to-write-go-code`, `nand2tetris-1`, `nand2tetris-2`, `network-security`, `pgexercises`, `tanstack-form`, `xv6`. Their prose carries English terms without the bold-gloss pair, so the checker has nothing to compare.

Eight resolved no source file: see section 3.

### 905 Arabic-first bold terms

The terminology standard wants the English term first with the Arabic gloss in parentheses. The checker only fails these under `--strict`, and the standard exempts authored Arabic pages from the later-mention rule (`ocaml-cs3110` is the case that established the exemption). They are style, not defects, and a mechanical pass over them is what the standard warns against.

### Weak quiz items are not wrong keys

Across `static/quiz/quizzes/` there are 104 option pairs where one option contains another, and a handful of near-duplicates: `aosabook-v1-asterisk--index.json` question 1 offers two options that differ only by the word `العام`. The keyed answer is still correct in each case. The owner's rule stands: weak items are reported, never "fixed" by rewording the question or the distractors.

## 2. Known gaps, with a reason

### devops-roadmap: 13 pages marked as not yet written

`general--learning-plan`, `growth--aiops`, `growth--cloud`, `growth--dataops`, `growth--devops`, `growth--mlops`, `growth--platform`, `growth--sre`, `interview--scenario-questions`, `projects--deployment-automation`, `projects--kubernetes-operator`, `projects--multi-environment-setup`, `projects--release-automation`.

They carry an explicit marker in the page: `قيد الإنجاز` or `يُعلَن لاحقًا`. This is missing content, not a defect in what is there. The rest of the roadmap (22 pages) is written.

### kinney's web-security chapter is one page

`content/kinney/web-security--index.md` is the whole chapter. That matches the upstream course, which covers the topic on a single page. Nothing is missing.

### Four courses need a reading pass

Chosen by reading five pages per course against their source, not by a checker. One line each:

- **hono** (91 pages): API-reference prose transposed from English word order. Sentences have no subject, verbs and objects are swapped around the term, tables are flattened into clauses that stop mid-sentence.
- **discrete-math** (44 pages): core terms mistranslated. The Pigeonhole Principle is `مبدأ الحمّام`, a bathroom, four times in one file, and sentential logic appears as `المنطق العباري` and `المنطق المُنبِّه` on the same page.
- **crafting-interpreters** (35 pages): sentence-level mistranslations that read as nonsense, e.g. "cobbled together" rendered as `ركّع` (knelt), giving "لقد ركّع كثير منّا معاً خليطاً من…".
- **patterns-dev** (53 pages): garbled terms ("hero image" became `الصورة الرئيسية للصورة`) and one empty inline code span that leaves a sentence pointing at nothing.

Everything else sampled read as natural Arabic that follows its source: use-the-index-luke, backend-first-principles, mit-6100l, hello-algo, go-tour, mooc, ostep, go-tasker, algorithms-unplugged, ocaml-manual, go-production, devops-roadmap, mathematics-for-cs, frontend-architecture, aosabook, kinney.

## 3. Needs a source before anyone can finish

These eight courses are listed by the gloss checker as having no resolvable source. What each one actually needs:

| course | what exists | what it needs |
| --- | --- | --- |
| algorithms-unplugged | no `content-src`; pages carry the Springer book URL | English page text committed under `content-src/algorithms-unplugged`, plus a `source-map.json` |
| devops-roadmap | no `content-src`; pages carry `devopsroadmap.io` URLs | snapshots of those pages, plus a map |
| mathematics-for-cs | no `content-src`; pages carry the MIT 6.042 PDF URL | the PDF's text extracted per section, plus a map |
| mit-6100l | `source-map.json` naming 111 `extracted/` files that are build artifacts | run `scripts/import-mit-6100l.mjs` to materialise them |
| frontend-architecture | `content-src/frontend-architecture/source.json` and `translations.json` | a `source-map.json` (the checker does not read `source.json`) |
| learn-ocaml | `content-src/learn-ocaml/lpo.epub` and per-page `.md`/`.html` | a `source-map.json` |
| ocaml-cs3110 | `content-src/ocaml-cs3110` with per-page `.md`/`.html` | a map; and a decision, because its Arabic is authored, so the gloss rule may never apply to it |
| mckinsey-ar | 2 pages, no source | if the Arabic is authored, record that here and stop checking it |

None of these blocks the library from shipping. They block anyone from *measuring* those courses, which is why a clean run today means less than it looks.

## What this file is for

Three questions, answered once so they are not re-derived:

1. A checker printed a large number. Is it a defect? Check section 1 first.
2. A course has no number. Why? Section 3 says what is missing.
3. Someone wants to fix something cosmetic. Check whether it is one of the four reading-pass courses, which need a reader, or a real defect with a named line.
