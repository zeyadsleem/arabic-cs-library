# Which tables are hand-maintained and which are generated

Three separate problems on 20 December came from someone reading a hand-maintained
count as if the tree had produced it: `video/rows-without-specs.tsv` still listed a
page a spec had claimed, `video/licences.tsv` said `patterns-dev` had 1 closing card
while the tree had 11 and `use-the-index-luke` had 38 while the tree had 69, and a
baseline in `scripts/video/video-reports-baseline.json` was treated as a measurement
rather than as a number a person last wrote.

The rule, in one line: **a count inside a file that gates something is a number waiting
to be wrong, unless a script writes it.**

## Three kinds of file

**Generated.** A script writes the whole file, so the count is the tree's own. Running
the script again is always safe and is the fix for drift.
`video/book-credits.tsv` (derive_book_credits.py), `video/gate-reachability.tsv`
(report_gate_reachability.py), `src/lib/video-map.json` (wire_map.py `--write`),
`src/lib/generated/manifest.json` and `src/lib/generated/sections/*`
(build-content.mjs, which the build runs), `video/licence-debt` style queues written by
their reporters.

**Baseline.** A gate compares the tree against the number, and the number is written by
that gate's own `--update-baseline` (or `--write-derived`). It is a measurement with a
person's hand on the commit that changes it: correct to update in the same commit as the
fix, and the gate's own message says so.
`scripts/video/video-reports-baseline.json` (check-video-reports.mjs
`--update-baseline`), `video/closing-names-accepted.tsv` (check_closing_names.py
`--update-accepted`, a row per card), `video/byline-baseline.tsv`, `video/label-baseline.tsv`,
`video/closing-forward-baseline.tsv`, `video/spec-pages-baseline.tsv`,
`video/bidi-isolate-baseline.tsv`, `video/closing-coverage.json`,
`video/duration-coverage-baseline.json`.

**Hand-maintained record.** No script writes it. A person edits it, and it is the record
of a decision rather than a count of the tree. Every one of these can drift, and a count
inside one drifts silently.
`video/licences.tsv` (the pipeline owner's file - a row's `required_credit`,
`marker_required`, `licence_id`), `video/licence-exceptions.tsv`,
`video/licence-wave-budget.tsv`, `video/licence-deeds.tsv`,
`video/closing-card-known-failures.tsv` (the backlog: rows added with a reason, deleted
when the card passes), `video/closing-forward-reviewed.tsv`,
`video/label-defects.tsv`, `video/rows-without-specs.tsv` and
`video/specs-without-rows.tsv` (both are records of an expectation, and both are edited
by hand), `video/held-pages.tsv`, `video/pending-lessons.tsv`,
`video/recut-queue.tsv`, and the per-book `*-closing-cards.tsv` files.

`video/closing-step-findings.tsv` is the one file that is both: check_closing_step.py
`--tsv` writes it, so it is generated, but a person chooses when to regenerate it, which
makes it stale between runs. It carries the date-free sentence "the queue at this commit"
and nothing else, so a stale copy is visible as a commit behind rather than as a wrong
number.

## How this list was derived, and its one weakness

Every `video/*.tsv`, `video/*.json` and `src/lib/*.json` was matched against every
script under `scripts/`, and a file counts as generated when a script both names it and
carries a write on that line. The weakness: a script that opens a path held in a
variable will not be caught, so a file listed here as hand-maintained whose writer uses
an indirect path is mislabelled. Check before relying on it:

    grep -rn "video/<file>" scripts/ | grep -v __pycache__

If the hit shows `open(..., "w")`, `writeFile`, `--write` or `--update-baseline`, the
file is written and belongs in the first two groups.

## What to do when a hand-maintained count disagrees with the tree

Fix the tree or fix the row, in one commit, and say which. Do not move the row to match
the tree without saying so: `patterns-dev` saying 1 closing card while the tree has 11
means the row was written before a batch landed, and the next person needs to know that
rather than see a number that happens to be right today.

## Two flags that look alike and are not

`--write-baseline` rewrites a whole list from the tree. `--prune` drops only the rows
that have gone stale and leaves every other line byte-identical. Reach for `--prune`.

The difference is not tidiness. On 20 December `check_rows_have_specs.py --write-baseline`
took 33 lines out of `video/rows-without-specs.tsv` and put 3 in, because it rebuilds the
file from the tree and the file's own comments are not in the tree; the six rows that
were actually stale needed 6 lines out and nothing else. A flag that rewrites the file is
a reset button, not a maintenance tool, and it loses the record of why a row was there.

Prune flags, and the step a batch landing runs:

    python3 scripts/video/check_rows_have_specs.py --prune
    python3 scripts/video/check_spec.py --no-heads --bylines --duration-baseline \
        --closings --prune-closing-backlog video/specs

Both drop exactly the rows the run named stale, and both print the count they dropped, so
a run that prunes nothing says so rather than passing quietly.

**A failed content build leaves the generated tree looking modified.** `pnpm content` writes
as it goes, so a build that stops on a content rule leaves 300-plus files in
`src/lib/generated` rewritten or deleted, and a commit made in that state commits a half-built
tree. After a failed build, restore before doing anything else:
`git checkout -- src/lib/generated content && git clean -fd src/lib/generated content`.
Read the build's own error first - it names the page and the rule - because the restore throws
the evidence away with the damage.
