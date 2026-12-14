# abaq

A self-contained storefront served at
`https://zeyadsleem.github.io/arabic-cs-library/abaq/`.

Everything here is build output, copied in as-is. `static/` is published
verbatim, so there is no build step for it here and nothing in the library's
code imports it.

## What built it

The source is the ABAQ storefront (Vite + React, Arabic and English). It talks
to a `StoreApi` and ships a sample catalogue in the exact shape of the
WooCommerce Store API v1, so a headless WordPress can replace the sample data
without touching a component.

    BASE_PATH=/arabic-cs-library/abaq/ npm run build

`BASE_PATH` sets the asset URLs and the client router's base, and
`scripts/static-routes.mjs` writes an `index.html` into every route directory so
deep links resolve on a static host.

## The Store API endpoint

The API base is a setting, not a hardcoded path, and it defaults to this
deploy's own base path: `/arabic-cs-library/abaq/wp-json/wc/store/v1`. Point it
at a real WordPress install at build time with
`VITE_API_BASE=https://cms.example.com`, or at runtime with
`window.__ABAQ_STORE_CONFIG__ = { mode: 'live', apiBase: 'https://cms.example.com' }`.

## Updating it

Rebuild the source with the same `BASE_PATH` and copy `dist/` over this
directory. Keep the route directories: they are what makes deep links work.
