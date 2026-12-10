# Heading sweep, per course

Tools for converting one course's headings, page titles and sidebar labels to
`English (عربي)`, per `docs/terminology-standard.md`. They are the pass that
produced #135 (devops-roadmap) and #141 (learn-ocaml).

Run everything from the repository root:

```bash
export REPO_ROOT="$PWD"
export GH_PAT_FILE=/path/to/a/github-token-file   # only for mkpr.py
```

## Why this alignment instead of the positional one

`dpalign.py` pairs each Arabic heading with an English source heading by
**depth, the Latin gloss already in the heading, and the `{#anchor}` slug**,
not by position. Positional pairing is what breaks: one source section the
translation dropped, or one extra heading at the top of the page, shifts every
pair below it and the whole page comes out labelled with the wrong English.
On devops-roadmap's detailed index a positional pass labelled "الوحدة 3:
الانطلاق" with "Module 1: Welcome to the DevOps Platform", a page and a half
off. The anchor slug is the strongest signal available, because the anchors
were generated from the English headings in the first place
(`{#11-foreword---what-and-why-devops}` against "1.1 Foreword - What and Why
DevOps?"). Use this one; do not rebuild the positional version.

## The loop, per course

```bash
git checkout -B content/<course>-headings origin/main

python3 scripts/heading-sweep/courses/apply.py <course>          # dry run, review the flags
python3 scripts/heading-sweep/courses/apply.py <course> --apply  # writes the pages
python3 scripts/heading-sweep/courses/archeck.py <course>        # Arabic must be unchanged
python3 scripts/heading-sweep/courses/structure.py <course> --apply   # sidebar titles
bash scripts/prepush.sh                                          # install, build, stage
git commit -m "<course>: English-primary headings, page titles and nav titles"
git push -u origin content/<course>-headings
python3 scripts/heading-sweep/courses/mkpr.py content/<course>-headings "<title>" body.md main
```

Then merge when CI is green. If a pull request's `mergeable` state stays
`unknown` for more than a minute or two, it is conflicting: merge `main` in,
run `npm run content`, commit the regenerated tree, push.

### When the Arabic page is not a mirror of its source

Some courses translate a condensed, reordered version of the source:
`patterns-dev` and `db-design` both are. There, positional pairing is not
merely fragile, it is wrong, and the count will never match. The loop becomes:

1. Run `apply.py <course>` and read the whole `=> ` column against the source,
   page by page. Two alignments are computed per page (all `#` lines, and
   visible headings only); where they disagree, the page needs a human.
2. Write the English for every heading you cannot prove into `manual.json`,
   keyed `<file>|<arabic heading>` (or `<file>|#<n>`, the heading's index on the
   page, when the same Arabic text repeats, as `قبل`/`بعد` pairs do).
3. A `manual.json` value is either the English string, or `{"full": "..."}`
   when the whole heading line is hand-made (an Arabic gloss that would nest
   parentheses, for instance).
4. Re-run until `blocked=0` and the `=> ` column reads correctly for every
   page. Ship then, not when the count matches.

Two things that make this tractable:

- **Headings inside fenced code blocks are not headings.** `iter_headings`
  reports them with `skip_fences=False` so `apply.py` can refuse to edit them,
  but they are excluded from the alignment: a line inside a fence must never
  consume a source heading. patterns-dev has 141 such lines on 42 pages.
- **A pinned heading whose English is in no source heading is an extra
  section** the Arabic page adds (`Key Terms`, `Exercises` in db-design). Those
  are dropped from the alignment too, so they do not shift the page.

`archeck.py` is not optional. It compares the Arabic letters of every heading
before and after the edit and must report zero differences. A heading that
loses Arabic words still passes the gate, because the English leads, and it
reads worse to a reader than the Arabic-only heading it replaced.

## What each file does

| file | job |
| --- | --- |
| `drive.py` | maps each `content/<course>/*.md` page to its English source: `content-src/<course>/<slug>.md`, `content-src/patterns-dev/markdown/`, `content-src/sicp/<chapter>/<slug>.md` (an index page is the chapter index plus its first section), `content-src/db-design/<chapter>.html` (its first two h1s are the book title and the chapter title, and both are dropped because the page title carries them), the learn-ocaml epub, or the live URL in a page's frontmatter for a derived course |
| `dpalign.py` | the alignment described above |
| `headings.py` | heading parsing (fences skipped), the `English (عربي)` composition, the gate's first-script test |
| `apply.py` | proposes and applies heading and frontmatter-title changes; writes a TSV of every change with its source and flags |
| `structure.py` | the nav titles in `content/<course>-structure.json`, edited line by line so the file keeps its hand formatting |
| `archeck.py` | the Arabic-preservation check |
| `mkpr.py` | opens the pull request from a body file |
| `manual.json` | per-file overrides, keyed `<file>|<heading text>` or `<file>|title`, for the handful of headings the source cannot settle |

## Flags `apply.py` prints, and what to do with them

- `unmatched`: no source heading was paired. Decide by hand and add an entry to
  `manual.json`; do not let it through as Arabic-only.
- `gloss-differs`: the heading already carried a Latin gloss whose wording
  differs from the source. Read it: an acronym gloss (`(HSTS)`) is fine, a
  different phrase means the translator and the source disagree and the
  source wins.
- `weak-anchor`: paired with no gloss and no anchor to confirm it. Read those
  pages against the source before pushing; they are where a shift would hide.
- `manual-full`: the whole heading line came from `manual.json`.

Trailing boilerplate is the usual place a shift hides: a page whose Arabic ends
with `الإسناد` (attribution) and whose source ends with `Attribution, License,
Share This Book` will pair the Arabic with the last one. Pin those headings by
hand; do not tune the aligner for them.

## Courses this has run on

`devops-roadmap` (derived, no `content-src`, English from the live site named
in each page's `source:` line), `learn-ocaml` (English from
`content-src/learn-ocaml/lpo.epub`, chapter by chapter), `hpbn` and `sicp`
(markdown sources, one page to one source page), then `patterns-dev` and
`db-design`, which needed the hand-read loop above: 151 and 176 headings
respectively are pinned in `manual.json`.
