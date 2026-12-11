# Gloss verification coverage

`node scripts/check-glosses.mjs <course>` can only verify a gloss against the
course's English source. For eight courses it used to report a clean line while
verifying nothing, because it could not resolve a source file at all. This page
records, per course, either the real number or the reason the glosses cannot be
counted from the repository.

Numbers below are from the tree that carries the resolver changes in
`scripts/check-glosses.mjs` (a JSON-bundle source reader and a flat-layout
chapter-index merge).

| course | pages | glosses | misses | status |
| --- | --- | --- | --- | --- |
| mit-6100l | 121 | 3316 | 321 | counted; sources are produced by `node scripts/import-mit-6100l.mjs` |
| learn-ocaml | 16 | 2 | 0 | counted; text extracted from `content-src/learn-ocaml/lpo.epub` |
| frontend-architecture | 38 | 0 | 0 | resolved, and the course carries no `**English (عربي)**` gloss at all |
| ocaml-cs3110 | 11 | 52 | 0 | counted; all 52 are Arabic-first bold terms |
| algorithms-unplugged | 48 | - | - | unverifiable: no source in the repository |
| devops-roadmap | 35 | - | - | unverifiable: no source in the repository |
| mathematics-for-cs | 219 | - | - | unverifiable: no source in the repository |
| mckinsey-ar | 2 | - | - | unverifiable: no source in the repository |

## Why each unverifiable course cannot be counted

- **algorithms-unplugged**: `content-src/algorithms-unplugged/` is gitignored (the source PDF is kept out of the repository), so every page resolves no source.
- **devops-roadmap**: `content-src/devops-roadmap/` does not exist; the pages have no English anywhere in the repository.
- **mathematics-for-cs**: `content-src/mcs/` is gitignored (the source PDF is kept out of the repository), so every page resolves no source.
- **mckinsey-ar**: `content-src/mckinsey-ar/` does not exist; the two pages have no English anywhere in the repository.

Counting any of these would mean inventing a source, so they stay unverified
until their English is committed.

## What each resolved course still needs

- **mit-6100l**: the sources are build artifacts of `scripts/import-mit-6100l.mjs` and are gitignored, so CI cannot repeat the count without running that import first. Ten pages still resolve no source: `defects.md` (a notes file, not a page) and the recitation pages, which the course's `source-map.json` does not name.
- **learn-ocaml**: the per-page text beside the pages is extracted from `lpo.epub`, which is in the repository; the epub's unpacked tree stays gitignored. `frontmatter` and `references` have no extracted text yet.
- **frontend-architecture**: resolved through `content-src/frontend-architecture/source-map.json` and the `path#key` source reader. The zero is real: the course has no bold English/Arabic gloss pairs on any of its 38 pages, so there is nothing to verify rather than something unverified.
- **ocaml-cs3110**: the flat-layout merge resolves all 11 chapter pages, which are each the join of the chapter's section sources. Its 52 glosses are all written Arabic-first, which the standard does not allow; that is a page fix, not a checker gap.
