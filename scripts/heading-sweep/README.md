# Heading sweep

The tooling for the library-wide heading pass: every body heading and every page
`title` becomes `English (عربي)` with the English term first, as
[docs/terminology-standard.md](../../docs/terminology-standard.md) requires.

The English always comes from the page's own source in `content-src/`. Nothing here
translates the Arabic, and nothing looks a term up in a list: a heading is only rewritten
when it can be paired with the source heading at the same position on the page.

## Files

| file | what it does |
| --- | --- |
| `bilingual.py` | Reads a page's headings, finds the page's English source, strips structural chrome from both sides (`Section`, `Subsection`, `القسم 3.6`, `قسم فرعي:`), and detects headings whose Arabic already carries a Latin gloss. |
| `align2.py` | Pairs the two heading lists. Ordinal, in lockstep, anchored on the numbers both sides carry (`3.6`, `6.1.1`) and on structural labels that occur once per page (Reading Questions, Objectives, Investigate!, chapter summary). A gap whose two sides differ in length is never squeezed: those headings stay as they are and are reported. |
| `apply.py` | `apply.py <course> [--write]` runs the pass over one course, prints `converted / flagged / titles / pages` and the flagged list. Without `--write` it changes nothing. |
| `catalog.py` | `catalog.py <course> <src-dir> <catalogue.json>` for generated courses whose translations are keyed by the SHA-256 of the English string (hono). Headings that are a single text node convert; headings split around inline code do not, which is why hono still needs a node-level pass. |
| `ship.py` | `ship.py "<note>" <course>...` does the whole cycle for a normal course: rebase onto the current `origin/main`, apply, `npm run content`, commit, push, open the PR, merge. Needs `GITHUB_TOKEN` in the environment. |

Run everything from the repository root.

## A normal course

```bash
python3 scripts/heading-sweep/apply.py sicp              # look first
python3 scripts/heading-sweep/apply.py sicp --write      # then write
npm run content && git add -A && git commit -m "content(sicp): ..."
```

`ship.py` does those steps plus the PR and the merge:

```bash
GITHUB_TOKEN=... python3 scripts/heading-sweep/ship.py "<note for the PR body>" sicp
```

## A course whose pages are generated

The page directory under `content/` is rewritten by the course's own generator, so the
edit belongs in the translation tree. Point `apply.py` at it with the course's English
source alongside, then run that course's generator:

```bash
# mooc: pages in content-src/mooc-translations, English in content-src/mooc
python3 scripts/heading-sweep/apply.py --dir content-src/mooc-translations --src content-src/mooc
node scripts/build-mooc.mjs
npm run content
```

(`--dir`/`--src` are the remaining piece of work: today `apply.py` reads
`content/<course>/` and finds the source itself.)

## A course with no English source

`algorithms-unplugged` and `mathematics-for-cs` have no English text in the repository.
Their English has to be derived from the Arabic with settled terminology, and every
heading where that English is a judgment call rather than a settled term goes in the PR
body. These are translated courses, not sourced ones, and the PR must say so.

## Before you push

Regenerate and confirm the tree is clean, and run the content audit:

```bash
npm run content && git status --porcelain && npm run audit:content
```

CI cannot be observed on `main`: the workflow's concurrency group is per ref, so a run on
`main` is usually `cancelled`, which is not a failure. The check above is the acceptance
criterion the standard names.
