# Heading exceptions

Headings that `node scripts/check-headings.mjs <course>` still reports, with the
reason each one stays Arabic-first. Read this before "fixing" one: the repair is
usually worse than the defect.

## hono (8)

hono's pages are built from `content-src/hono/hono-translations.json`, keyed by
the SHA-256 of each English text node, and a heading line is rebuilt as
`segment + code span + segment`. Each one below carries text after its first
code span, so the leading segment holds only the start of the English phrase and
writing `English (عربي)` into it renders a half-sentence
(`Use (استخدم) \`html\` instead of \`memo\``). The span splits the English phrase,
so no single node can carry it.

- `content/hono/api--routing.md` — `## Routing with \`host\` Header value`
- `content/hono/guides--jsx-dom.md` — `### 2. Using \`viewTransition()\` with \`keyframes()\``
- `content/hono/guides--jsx-dom.md` — `### 3. Using \`useViewTransition\``
- `content/hono/guides--jsx-dom.md` — `## The \`hono/jsx/dom\` runtime`
- `content/hono/guides--rpc.md` — `## Custom \`fetch\` method`
- `content/hono/helpers--css.md` — `## Usage in combination with [Secure Headers](…) middleware`
- `content/hono/helpers--html.md` — `#### Use \`html\` to speed up the process instead of \`memo\``
- `content/hono/middleware-builtin--jwk.md` — `## Using \`verifyWithJwks\` outside of middleware`

Six other headings of the same shape did take the English half, because there
the span is the last thing on the line and the leading segment is a whole phrase:
`### Create (إنشاء) \`wrangler.toml\``, `### Edit (تحرير) \`vite.config.ts\``,
`### Accessing (الوصول) \`EventContext\``, `### Using (استخدام) \`fire()\``,
`## Extending (التوسيع) \`ContextRenderer\``, and
`## Non-Error throws go to (الأخطاء المرميّة غير Error تذهب إلى) \`onError\``.
