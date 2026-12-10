/** Guardrails in the shared translation rules: a page that is complete enough to
 * pass the Arabic-ratio check can still be a placeholder, a truncation, or carry
 * leaked tool output. These cases pin the checks that reject them. */
import assert from 'node:assert/strict';
import test from 'node:test';
import { headingExemptionKey, untranslatedLines, validatePageTranslation } from '../scripts/lib/translation-rules.mjs';

const SOURCE = `# A page title

This paragraph explains the idea in enough English words to compare lengths.
It keeps a [reference](https://example.com/docs) and a code sample.

\`\`\`javascript
const answer = 42;
\`\`\`
`;

const translation = (body, title = 'عنوان الصفحة') => ({ title, body });

test('a faithful translation passes every rule', () => {
  const problems = validatePageTranslation(
    'book--page',
    SOURCE,
    translation(`# عنوان الصفحة

هذه فقرة تشرح الفكرة بما يكفي من الكلمات العربية لتقارن الأطوال، وتحتفظ
بـ[مرجع](https://example.com/docs) وعيّنة شيفرة.

\`\`\`javascript
const answer = 42;
\`\`\`
`)
  );
  assert.deepEqual(problems, []);
});

test('leaked tool output is rejected even when the Arabic ratio is healthy', () => {
  const problems = validatePageTranslation(
    'book--page',
    SOURCE,
    translation(`# عنوان الصفحة

هذه فقرة عربية سليمة تمامًا، فيها ما يكفي من الحروف لتجاوز فحص النسبة.
filePath">
/home/zeyad/projects/library/content-src/book-translations/book--page.md
`)
  );
  assert.ok(problems.some((problem) => problem.includes('leaked non-page text')));
});

test('a translator placeholder is rejected', () => {
  const problems = validatePageTranslation(
    'book--page',
    SOURCE,
    translation(`# عنوان الصفحة

تمت ترجمة هذا القسم إلى العربية.
تمت ترجمة هذا القسم إلى العربية.
`)
  );
  assert.ok(problems.some((problem) => problem.includes('leaked non-page text')));
});

test('a summarized page is rejected by the source coverage check', () => {
  const longSource = `# A page title\n\n${'This sentence explains the topic in enough detail. '.repeat(20)}`;
  const problems = validatePageTranslation(
    'book--page',
    longSource,
    translation(`# عنوان الصفحة

هذه جملة واحدة فقط تختصر الصفحة كلها.
`)
  );
  assert.ok(problems.some((problem) => problem.includes('summarized or truncated')));
});

const IMAGE_SOURCE = `${SOURCE}
![A screenshot of the settings panel](/images/book/settings.webp)

A closing paragraph with enough English words to keep the coverage check quiet.
`;

test('a dropped image is rejected', () => {
  const problems = validatePageTranslation(
    'book--page',
    IMAGE_SOURCE,
    translation(`# عنوان الصفحة

هذه فقرة تشرح الفكرة بما يكفي من الكلمات العربية لتقارن الأطوال، وتحتفظ
بـ[مرجع](https://example.com/docs) وعيّنة شيفرة.

\`\`\`javascript
const answer = 42;
\`\`\`

وفقرة ختامية فيها من الكلمات ما يُبقي فحص التغطية هادئًا.
`)
  );
  assert.ok(problems.some((problem) => problem.includes('images differ')));
});

test('images must keep their order, not just their set', () => {
  const source = `${SOURCE}
![First diagram](/images/book/first.webp)

![Second diagram](/images/book/second.webp)
`;
  const problems = validatePageTranslation(
    'book--page',
    source,
    translation(`# عنوان الصفحة

هذه فقرة تشرح الفكرة بما يكفي من الكلمات العربية لتقارن الأطوال، وتحتفظ
بـ[مرجع](https://example.com/docs) وعيّنة شيفرة.

\`\`\`javascript
const answer = 42;
\`\`\`

![المخطط الثاني](/images/book/second.webp)

![المخطط الأول](/images/book/first.webp)
`)
  );
  assert.ok(problems.some((problem) => problem.includes('images differ')));
});

test('a translated alt text keeps the image rule quiet', () => {
  const problems = validatePageTranslation(
    'book--page',
    IMAGE_SOURCE,
    translation(`# عنوان الصفحة

هذه فقرة تشرح الفكرة بما يكفي من الكلمات العربية لتقارن الأطوال، وتحتفظ
بـ[مرجع](https://example.com/docs) وعيّنة شيفرة.

\`\`\`javascript
const answer = 42;
\`\`\`

![لقطة شاشة للوحة الإعدادات](/images/book/settings.webp)

وفقرة ختامية فيها من الكلمات ما يُبقي فحص التغطية هادئًا.
`)
  );
  assert.deepEqual(problems, []);
});

test('the exemption key drops an anchor so an exempt name stays exempt', () => {
  assert.equal(headingExemptionKey('## Create React App'), 'create react app');
  assert.equal(headingExemptionKey('## Create React App {#create-react-app}'), 'create react app');
  assert.equal(headingExemptionKey('### Spring Cloud Contract {#scc}'), 'spring cloud contract');
  assert.equal(headingExemptionKey('## Test Listing Items'), 'test listing items');
  assert.equal(headingExemptionKey('## `GET /items` Endpoint {#get}'), 'get /items endpoint');
});

test('the exemption lookup runs the anchor strip at its call site', () => {
  // Four Latin words clear the heading minimum, so the exemption is the only
  // thing keeping this heading quiet: if the call site ever stops using
  // headingExemptionKey, the anchored form below is reported and this fails.
  const exempt = new Set(['create react app with router']);
  assert.deepEqual(untranslatedLines('## Create React App With Router {#router}\n', { exempt }), []);
  assert.deepEqual(untranslatedLines('## Create React App With Router\n', { exempt }), []);
  assert.deepEqual(untranslatedLines('## Create React App With Router {#router}\n'), [
    '## Create React App With Router {#router}',
  ]);
});
