# Course video assets

The code that builds a video now lives in [`scripts/video/`](../scripts/video/),
with its README: the command, the inputs, the models, the key, the measured cost
and the gates.

What stays in this directory is the material the pipeline reads:

```
specs/     one JSON per video: the scenes in order, each with a template, its
           copy, the narration text, and the reveal moment
fonts/     self-hosted woff2, never the CDN (a fallback font is silent)
fonts.css  the @font-face rules the cards link to
```

Specs are inputs, so they stay next to the book they belong to and are reviewed
like content. `scripts/video/build.py` takes a spec path and does not care where
it lives.

`pipeline/` holds two forwarders (`build.py`, `provenance.py`) so a command line
written before the move still runs. New work should call `scripts/video/`.

A spec for a clip that already serves is read off the delivered file, not
off the page or the label: see
[`reconstructing-a-spec.md`](reconstructing-a-spec.md) for the method and the
number that counts as a match.
