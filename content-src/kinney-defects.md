# kinney: source defects found during the terminology pass

One line each: page, the exact string, and what is wrong. These are fixed in a separate pass, not inside a terminology change.

- `content-src/kinney/react-performance--index.md` (Core Web Vitals list): `Cummulative Layout Shift (CLS)` — misspelled "Cumulative". The gloss on the Arabic page uses the correct spelling, so `check-glosses` reports this line until the source is fixed.

- `content-src/kinney/react-performance--lifting-state-intelligently.md`: heading `Nearest common parent` sits against the page's Arabic `أبقِ الحالة قريبة من المكوّنات التي تحتاجها` — the English source heading and the Arabic say different things ("nearest common parent" vs "keep state close to the components that need it"). A translation error, older than the terminology pass; left as-is rather than rewritten inside the pass.

Note: this file lives in `content-src/` rather than the `content/kinney/defects.md` path the standard names, because `scripts/build-kinney.mjs` deletes `content/kinney` on every build (`fs.rmSync` on the output directory), so a defects file placed there would not survive.
