# use-the-index-luke: notes for the next author

The book is closed: 139 pages = 79 specs + 52 exclusions + 8 films.

## The borderline page, kept as a lesson

`sql-explain-plan-db2-getting-an-execution-plan` is the one page in this book where a prose-versus-code count and a reading of the page disagree, and it is recorded here so nobody has to re-argue it.

It carries 349 prose words against 892 code words in five blocks, which looks like a printed script appendix. It is not one: its subject is a procedure, so the SQL is evidence rather than the content. The page's argument is the three-step method for getting an execution plan and what the explain tables are for, and that is what its film teaches. A page is a listing when the script is the whole of it, which is what the 32 `sql-example-schema-*` pages are.

Kept as a lesson, deliberately.

## What the exclusions are

52 page rows in `video/film-exclusions.tsv`, in three classes:

- 32 example-schema listings: the create/insert script appendices for each database.
- 19 contents indexes: the landing pages whose whole body is their section links.
- 1 glossary stub: the covering-index entry.

## The four closing-card-only reconstructions

`sql-anatomy-the-leaf-nodes`, `sql-anatomy-the-tree`, `sql-where-clause-the-equals-operator-concatenated-keys` and `sql-where-clause-the-equals-operator-slow-indexes-part-ii` are single-scene records of what shipped, not full specs. They count as specs in the page arithmetic. The last two fail `check_spec` on their card's Arabic line against the destination page's title; that defect is in the reconstruction, not in a film.
