# Exceptions

Where a heading, a page title or a translation fragment cannot take the library's
shape without breaking something else, the line is left as it is and recorded
here, one line each, with the reason. A line in this file is a decision someone
made, not an oversight someone missed.

## Shared-fragment calques: hono

The hono catalogue, `content-src/hono/hono-translations.json`, keys each Arabic
fragment by the SHA-256 of its English text. A fragment that appears on several
pages therefore has one Arabic value, and no page can differ from another. Four
lines end on a fragment shared that way, and the natural Arabic puts the noun in
front of the code span, `كائن `Response`` rather than ``Response`` كائن`. Doing
that needs the shared key to become a bare period, which leaves a space before
the period on every other line that uses the key (`object.` is on five pages,
`header.` on four), and there is no per-page key to fall back on. A per-page key
scheme is the real fix; it touches every generated course, so it does not belong
in a reading pass.

- `content/hono/api--hono.md` — "`app` will return a `Response` object." still
  reads ``app`` سيُرجع ``Response`` كائن.
- `content/hono/api--request.md` — "The raw `Request` object." still reads
  الخام ``Request`` كائن.
- `content/hono/api--request.md` — "which wraps a `Request` object." still reads
  يغلّف ``Request`` كائن.
- `content/hono/api--routing.md` — "... you can change the routing by
  `User-Agent` header." still reads عبر ``User-Agent`` الترويسة.

Each one is readable as an apposition and none is broken grammar. They are
recorded because they are the same calque the rest of the pass removed, so the
next reader sees a known limit rather than a miss.
