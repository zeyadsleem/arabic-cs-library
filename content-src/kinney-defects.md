# kinney: source defects found during the terminology pass

One line each: page, the exact string, and what is wrong. These are fixed in a separate pass, not inside a terminology change.

- `content-src/kinney/react-performance--index.md` (Core Web Vitals list): `Cummulative Layout Shift (CLS)` — misspelled "Cumulative". The gloss on the Arabic page uses the correct spelling, so `check-glosses` reports this line until the source is fixed.

- `content-src/kinney/react-performance--lifting-state-intelligently.md`: heading `Nearest common parent` sits against the page's Arabic `أبقِ الحالة قريبة من المكوّنات التي تحتاجها` — the English source heading and the Arabic say different things ("nearest common parent" vs "keep state close to the components that need it"). A translation error, older than the terminology pass; left as-is rather than rewritten inside the pass.

Note: this file lives in `content-src/` rather than the `content/kinney/defects.md` path the standard names, because `scripts/build-kinney.mjs` deletes `content/kinney` on every build (`fs.rmSync` on the output directory), so a defects file placed there would not survive.

## Cache, runtime, batching, truncation pass (batch 1)

- `content-src/kinney-translations/tailwind--truncation-and-wrapping.md` (Text truncation): the gloss read `**truncation (اقتطاعه)**`, a pronoun form ("its truncation") where the term's name belongs. The gloss is now البتر; the source sentence around it is correct.
- `content-src/kinney-translations/aws--creating-a-cloudfront-distribution.md` (line 163): the gloss read `**cache (نسخة مخزّنة مؤقتًا)**`, a phrase ("a temporarily stored copy") rather than the term. Gloss is now ذاكرة مؤقتة.
- `content-src/kinney-translations/aws--creating-a-cloudfront-distribution.md` (line 192): the gloss read `**cache behavior (السلوك)**`, "the behavior" alone, where the term is cache behavior. Gloss is now سلوك الذاكرة المؤقتة.
- `content-src/kinney-translations/aws--iam-policy-exercise.md`: the gloss read `**cache (ذاكرة)**`, which names memory rather than the cache. Gloss is now ذاكرة مؤقتة.
- `content-src/kinney-translations/python-ai--decoders.md`: the gloss read `**Batching (الدفعات)**`, where الدفعات is "the batches", the objects being batched, not the name of the technique. Gloss is now التجميع.
- `content-src/kinney-translations/aws--full-static-pipeline.md` (line 103): `4. **غياب في **cache (ذاكرة مؤقتة)** (الزيارة الأولى)**:` opens bold twice and closes it once, so the line renders as broken emphasis. Not a terminology defect and not repaired here; it needs its own pass.

## Method/function pass (تابع)

- `content-src/kinney-translations/aws--request-and-response-mapping.md` (line 90): `استخدم التابع الاختياري (optional chaining) دائمًا` — optional chaining is neither a method nor a function, so the Arabic names the wrong thing. Left as-is rather than inventing a term; it needs a wording fix of its own.
- `content-src/kinney-translations/react-typescript--migrating-from-proptypes.md` (line 261): `استخدمت PropTypes التابع \`PropTypes.node\`` — the source calls `PropTypes.node` a validator, not a method, so التابع is the wrong word here. Left as-is; the fix is wording, not a term swap.
