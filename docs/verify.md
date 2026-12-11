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
| routes | `check-routes.mjs --summary` | a route that renders an empty shell, a section file no route reaches, a dead course landing page, or a nav entry with no route behind it |
| foreign tokens | `check-foreign-tokens.mjs --all --summary` | Latin welded into Arabic prose |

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
- **REPORT** - advisory counts from a checker that is report-only by design,
  such as the foreign-token census. Never fatal.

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
