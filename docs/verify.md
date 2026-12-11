# `pnpm verify`

One command for the whole verification suite. Run it before you push, and let it
tell you what is broken and what nobody is checking.

```bash
pnpm verify                     # the suite; UNCHECKED is reported, not fatal
pnpm verify --strict-unchecked  # UNCHECKED is fatal too (exit 2)
pnpm verify --no-build          # skip the content build, for a quick re-run
pnpm verify --only glosses,quiz # named steps only
```

## What it runs, and in what order

The order is the order that fails fastest: the expensive step that everything
else depends on comes first, and the cheap scanners come last so a broken tree
stops early instead of after nine minutes of scanning.

| step | command | why here |
| --- | --- | --- |
| content build | `pnpm content` | every later step reads what it writes; a failure here stops the run |
| diff guard | `git diff --exit-code -- <generated trees>` | a build that leaves the tree dirty fails CI on its own |
| content tests | `pnpm test:content` | fast structural tests, before the per-course scanners |
| headings | `check-headings.mjs --all` | a heading with no Latin half |
| quiz | `check-quiz.mjs` | quiz schema, and quoted spans that no longer appear on the page |
| spans | `check-spans.mjs --all --gate` | tatweel and span damage |
| glosses | `check-glosses.mjs --all` | a bold term the page's own source never uses |
| anchors | `check-anchors.mjs --summary` | a dead in-page anchor; needs the build |
| joins | `check-joins.mjs --all` | joined words across an inline element |
| routes | `check-routes.mjs --summary` | a route that renders an empty shell, a section file no route reaches, a dead course landing page, or a nav entry with no route behind it; known-and-accepted findings are named in `scripts/route-allowlist.json` |
| foreign tokens | `check-foreign-tokens.mjs --all --summary --gate` | a Latin word in Arabic prose that is not in the checked-in baseline |

A step whose script is not in the tree is reported as UNCHECKED, never as a
pass, and the run keeps going: a class of verification nobody is running is
exactly what this command exists to surface.

**A number nobody else can reproduce is not a result.** Some sources only exist
after a local, gitignored import: `content-src/mit-6100l/extracted/` comes from
`scripts/import-mit-6100l.mjs` and needs the network. When that directory is
present the suite passes `--skip-source` for it and reports the course as
UNCHECKED with the reason, so a run on a working copy prints the same numbers as
a run on a clean clone. Count those glosses by hand if you need them:

```bash
node scripts/import-mit-6100l.mjs && node scripts/check-glosses.mjs mit-6100l
```

## The summary

Three sections, and only the first is fatal by default:

- **FAIL** - a step exited non-zero. `verify` exits 1.
- **UNCHECKED** - the step ran but could not verify something (a course with no
  source to compare against, a checker that is not in the tree). This is never
  printed as a pass. It does not fail the run unless you pass
  `--strict-unchecked`, which makes it exit 2. The default is deliberate: half
  the library has no English source in the repository, and a suite that is
  permanently red teaches everyone to ignore it.
- **REPORT** - counts a step prints for context. The number is visible without
  being the verdict; the step's exit code is.

## The foreign-token baseline

`check-foreign-tokens.mjs --gate` fails on any Latin token in Arabic prose that
`scripts/foreign-token-baseline.json` does not account for. The file has three
parts:

- `accepted` - tokens allowed anywhere, each with a category and the reason it
  is allowed: proper names (`Cairo`, `Linux`), units (`GB`, `ms`), acronyms
  (`CPU`), and code identifiers (`stdin`, `strcpy`).
- `free` - tokens allowed only on the page named, with a count. This is
  pre-existing standalone English in a page that the source itself mixes
  heavily; it does not travel to another page.
- `pages` - welded boundaries that already existed, per page and token. The gate
  may only shrink this section: `--write-baseline` refuses to add a boundary.

## The route allowlist

`scripts/route-allowlist.json` names the route findings that are known and
accepted, one entry each with the reason. A matching finding is printed under
`Allowed by scripts/route-allowlist.json` and does not fail the run, so the count
above the list is only what still needs attention.

An entry that no longer matches a finding is itself a failure, with the line to
delete named in the output. That is what keeps the list honest: it can shrink on
its own, and it cannot grow into a place where findings go to be forgotten. Add
an entry only for a page that is correct as it stands, such as a cover-image
chapter index or a code-only solution page that the visible-text rule reads as
empty.

A new token in a translation is repaired, not listed. Add to the baseline only
when the token is a name, a unit or a code identifier, and say why:

```bash
node scripts/check-foreign-tokens.mjs --all --summary --gate   # what fails
node scripts/check-foreign-tokens.mjs --all --write-baseline   # shrink only
```

## In CI

The workflow should run `pnpm verify --strict-unchecked` on every push and pull
request, so the two outcomes a merge can have are "everything that can be checked
passed" and "the log says exactly what could not be checked".

That step is not in `.github/workflows/ci.yml` yet: the agent token that pushes
this branch has no `workflow` scope, so GitHub refuses a commit that touches the
workflow file. Add these two lines after the diff-guard step, or apply them with
a token that carries the scope:

```yaml
      - name: Verify (build, diff guard, tests, every checker)
        run: pnpm verify --strict-unchecked
```
