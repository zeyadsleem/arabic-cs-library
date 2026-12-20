# Generated artefacts, and what makes each one current

Every file here is written by a tool rather than kept by hand, and every one of them went stale
today in a way nobody noticed until a person tripped over it. The pattern is the same in each
case: the tree moved, the artefact did not, and the failure surfaced far from its cause. This is
the list, what writes each one, and what has to run for it to be current.

The rule that follows from the list: a batch that lands pages, specs or films runs the writers
for everything it touched in the same commit. A writer that is only ever run by the person who
remembers it is a number that is right until it is not.

## Page and section artefacts

| artefact | written from | writer | stale when |
| --- | --- | --- | --- |
| `src/lib/generated/manifest.json` | `content/**/*.md` and `content-src/` sources | `pnpm content` (`scripts/build-content.mjs`, wrapped as `content:blocking` then `content:reporting:all`) | a page is added, renamed or retitled and the build is not run - the manifest keeps the old title, and every check that reads it judges the old words |
| `src/lib/generated/sections/*.json` | the page's own markdown | same build | the page's prose is edited and the build is not run. 20 Dec: the waw fix corrected 34 pages' markdown and 20 of their section files still carried "وGPG", "وSSL", "وTLS" - the gate read the artefact, the reader saw the page |
| `content/<book>-structure.json` | the importer for that book | that book's `scripts/import-*.mjs` | the book's pages move and no importer runs. aosabook's file has 39 section titles glued to their volume name because nothing in the tree writes it at all |

## Video registers and baselines

| artefact | written from | writer | stale when |
| --- | --- | --- | --- |
| `video/licences.tsv` - `specs` and `closing_cards` columns | the specs and their closing cards | `python3 scripts/check-licences-table.py --write-derived` | specs or cards are added. 20 Dec: four rows were behind (xv6 read 1 spec where the tree had 14) |
| `video/closing-coverage.json` - the floor | the count of closing cards | raised by hand, and the gate refuses to let it fall | cards are added. 20 Dec: coverage rose to 306 from a floor of 136 and check_spec failed on a book landing rather than on a defect |
| `video/rows-without-specs.tsv` | `src/lib/video-map.json` against `video/specs` | `scripts/video/check_rows_have_specs.py --prune` | rows or specs are added or cut |
| `video/closing-card-known-failures.tsv` | the specs' closing cards | `python3 scripts/video/check_spec.py --prune-closing-backlog` (read by `qc.gate_closing_distinct`) | cards are written or fixed |
| `video/label-baseline.tsv` | every closing card against its row label | `node scripts/check-labels.mjs --baseline video/label-baseline.tsv`; rows are added and dropped by hand with the reason in the run's own message | a card or a label changes; a row whose finding is gone is a stale row and fails |
| `video/row-label-baseline.tsv` | every row label against its page's heading | `scripts/video/check_row_labels.py`; rows added by hand with a reason | a label or a page heading changes |
| `video/bidi-isolate-baseline.tsv` | the specs that legitimately carry a mark | hand-kept allowlist; a row without a reason fails | a spec gains or loses an isolate |
| `video/sharealike-unrecut.tsv` | the served films whose card predates the ShareAlike statement | written with the 405-card patch; a line leaves when the film is re-cut, judged by the object's sha256 | a film is re-cut and the line is not dropped - the check refuses a stale line |
| `video/recut-queue.tsv` | the pages whose served film prints something the page disagrees with | hand-kept, one row per page with the byline it prints and the one it should print | a re-cut lands and the row is not retired |
| `video/patch-ledger.tsv` | every patch applied to the tree | `scripts/record_patch.py`, at apply time, keyed on the patch file's sha256 | never - it is an append log, and it is how a held patch is told from a lost one |

## What to run after a batch

    pnpm content                                                   # manifest and sections
    python3 scripts/check-licences-table.py --write-derived        # licence row counts
    python3 scripts/video/check_rows_have_specs.py --prune         # rows without specs
    python3 scripts/video/check_spec.py --prune-closing-backlog    # closing-card backlog
    python3 scripts/record_patch.py --patch <patch>                # the ledger

and then `npm run check:library:blocking` and `check:library:reporting`, which between them read
every artefact above. A batch that leaves one of these writers unrun leaves a gate that is red
for a reason that has nothing to do with the code.
