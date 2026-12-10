/** Guardrails in the shared translation rules: a page that is complete enough to
 * pass the Arabic-ratio check can still be a placeholder, a truncation, or carry
 * leaked tool output. These cases pin the checks that reject them. */
import assert from 'node:assert/strict';
import test from 'node:test';
import { validatePageTranslation } from '../scripts/lib/translation-rules.mjs';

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

test('a page whose prose is English still fails', () => {
  const english = Array.from(
    { length: 6 },
    (_, i) =>
      `Paragraph ${i + 1} explains the idea in enough English words to compare lengths, keeps a [reference](https://example.com/docs), and never becomes Arabic at all.`
  ).join('\n\n');
  const problems = validatePageTranslation(
    'book--page',
    `# A page title\n\n${english}\n`,
    translation(`# Page title (عنوان الصفحة)\n\n${english}\n`)
  );
  assert.ok(
    problems.some((p) => p.includes('Arabic letters outside code') || p.includes('still in English')),
    `expected the page to fail, got ${JSON.stringify(problems)}`
  );
});

test('heading-heavy page with short Arabic prose passes once headings are bilingual', () => {
  const source = `# A page title

Short intro.

## First section

## Second section

## Third section
`;
  const problems = validatePageTranslation(
    'book--page',
    source,
    translation(`# A page title (عنوان الصفحة)

مقدمة قصيرة.

## First section (القسم الأول)

## Second section (القسم الثاني)

## Third section (القسم الثالث)
`)
  );
  assert.deepEqual(problems, []);
});
