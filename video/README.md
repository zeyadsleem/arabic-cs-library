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

## A stated licence carries its URI

Every closing card that names a licence prints that licence's own URL beside it -
`creativecommons.org/licenses/by-sa/4.0/`, `opensource.org/licenses/MIT` - and the URL is
isolated so it keeps its order inside the Arabic line. A licence name without its URI is
not the notice the licence asks for, and the video travels without the page: a viewer who
watches the film on its own sees the card and nothing else.

This is enforced rather than noted. `scripts/video/check_licence_per_video.py` walks the
rows the site serves, finds the spec that claims each page, reads that page's own closing
card, and fails when a card names a licence but prints no URI for it. It is not yet in
`check:library`, because 164 cards predate this rule and are queued for one rebuild wave;
until that wave lands the check runs by hand.
