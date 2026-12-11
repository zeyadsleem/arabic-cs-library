/** Guardrails in the shared translation rules: a page that is complete enough to
 * pass the Arabic-ratio check can still be a placeholder, a truncation, or carry
 * leaked tool output. These cases pin the checks that reject them. */
import assert from 'node:assert/strict';
import test from 'node:test';
import { validatePageTranslation, HEADING_NAME_EXEMPTIONS } from '../scripts/lib/translation-rules.mjs';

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

test('an English heading under Arabic prose is rejected', () => {
  const problems = validatePageTranslation(
    'book--page',
    SOURCE,
    translation(`# عنوان الصفحة

هذه فقرة تشرح الفكرة بما يكفي من الكلمات العربية لتقارن الأطوال، وتحتفظ
بـ[مرجع](https://example.com/docs) وعيّنة شيفرة.

## Removing keys and values from a dictionary

\`\`\`javascript
const answer = 42;
\`\`\`
`)
  );
  assert.ok(
    problems.some((p) => p.includes('heading(s) still in English')),
    `expected the English heading to be reported, got ${JSON.stringify(problems)}`
  );
});

test('an all-headings page with no Arabic at all is rejected', () => {
  const problems = validatePageTranslation(
    'book--page',
    SOURCE,
    translation(`# Page title

## First section

## Second section
`)
  );
  assert.equal(problems.length, 1, `one cause, one problem, got ${JSON.stringify(problems)}`);
  assert.ok(
    problems[0].includes('no Arabic letters'),
    `expected the untranslated body to be reported, got ${JSON.stringify(problems)}`
  );
});

test('a Title Case English heading is rejected', () => {
  const problems = validatePageTranslation(
    'book--page',
    SOURCE,
    translation(`# عنوان الصفحة

هذه فقرة تشرح الفكرة بما يكفي من الكلمات العربية لتقارن الأطوال، وتحتفظ
بـ[مرجع](https://example.com/docs) وعيّنة شيفرة.

## Why It Matters

\`\`\`javascript
const answer = 42;
\`\`\`
`)
  );
  assert.ok(
    problems.some((p) => p.includes('heading(s) still in English')),
    `expected the Title Case heading to be reported, got ${JSON.stringify(problems)}`
  );
});

test('a heading that is only a name stays quiet', () => {
  const problems = validatePageTranslation(
    'book--page',
    SOURCE,
    translation(`# عنوان الصفحة

هذه فقرة تشرح الفكرة بما يكفي من الكلمات العربية لتقارن الأطوال، وتحتفظ
بـ[مرجع](https://example.com/docs) وعيّنة شيفرة.

### Jest

## API Gateway

\`\`\`javascript
const answer = 42;
\`\`\`
`)
  );
  assert.deepEqual(problems, []);
});

test('pure Title Case English is rejected even with no function word', () => {
  const problems = validatePageTranslation(
    'book--page',
    SOURCE,
    translation(`# عنوان الصفحة

هذه فقرة تشرح الفكرة بما يكفي من الكلمات العربية لتقارن الأطوال، وتحتفظ
بـ[مرجع](https://example.com/docs) وعيّنة شيفرة.

## Test Listing Items

\`\`\`javascript
const answer = 42;
\`\`\`
`)
  );
  assert.ok(
    problems.some((p) => p.includes('heading(s) still in English')),
    `expected the Title Case heading to be reported, got ${JSON.stringify(problems)}`
  );
});

test('an English heading with a one-word Arabic gloss is still reported', () => {
  const problems = validatePageTranslation(
    'book--page',
    SOURCE,
    translation(`# عنوان الصفحة

هذه فقرة تشرح الفكرة بما يكفي من الكلمات العربية لتقارن الأطوال، وتحتفظ
بـ[مرجع](https://example.com/docs) وعيّنة شيفرة.

## Setting Up TypeScript with React Testing Library (إعداد)

\`\`\`javascript
const answer = 42;
\`\`\`
`)
  );
  assert.ok(
    problems.some((p) => p.includes('heading(s) still in English')),
    `a gloss of one word does not make the heading bilingual, got ${JSON.stringify(problems)}`
  );
});

test('a heading with a real Arabic gloss stays quiet', () => {
  const problems = validatePageTranslation(
    'book--page',
    SOURCE,
    translation(`# عنوان الصفحة

هذه فقرة تشرح الفكرة بما يكفي من الكلمات العربية لتقارن الأطوال، وتحتفظ
بـ[مرجع](https://example.com/docs) وعيّنة شيفرة.

## Setting Up TypeScript with React Testing Library (إعداد مكتبة الاختبارات)

\`\`\`javascript
const answer = 42;
\`\`\`
`)
  );
  assert.deepEqual(problems, []);
});

test('an exempt product name stays exempt when it carries an anchor', () => {
  const problems = validatePageTranslation(
    'book--page',
    SOURCE,
    translation(`# عنوان الصفحة

هذه فقرة تشرح الفكرة بما يكفي من الكلمات العربية لتقارن الأطوال، وتحتفظ
بـ[مرجع](https://example.com/docs) وعيّنة شيفرة.

## Create React App {#create-react-app}

\`\`\`javascript
const answer = 42;
\`\`\`
`)
  );
  assert.deepEqual(problems, []);
});

test('a four-word English heading with no function word is reported', () => {
  const headings = [
    '## API Integration or SDK Upgrade',
    '## A Good TDD Prompt',
    '## Shipping it as a plugin',
    '## Creating a JWT Authorizer',
    "## Security Isn't a One-Time Task",
    '## BFF Versus API Gateway',
  ];
  for (const heading of headings) {
    const problems = validatePageTranslation(
      'book--page',
      SOURCE,
      translation(`# عنوان الصفحة

هذه فقرة تشرح الفكرة بما يكفي من الكلمات العربية لتقارن الأطوال، وتحتفظ
بـ[مرجع](https://example.com/docs) وعيّنة شيفرة.

${heading}

\`\`\`javascript
const answer = 42;
\`\`\`
`)
    );
    assert.ok(
      problems.some((p) => p.includes('heading(s) still in English')),
      `${heading} should be reported, got ${JSON.stringify(problems)}`
    );
  }
});

test('a heading with a long Latin run and a long Arabic half is still caught', () => {
  // The share test accepts this heading, so only the Latin-run rule can catch it.
  const heading =
    '## Setting Up TypeScript React Testing Library Vitest Playwright Storybook Tailwind PostCSS ESLint Prettier Husky Lint Staged Commitlint Changesets Rollup Vite Esbuild Tsup Nx Turborepo Bazel (إعداد الأدوات لمشروع الواجهة بالكامل من الصفر حتى النشر)';
  const problems = validatePageTranslation(
    'book--page',
    SOURCE,
    translation(`# عنوان الصفحة

هذه فقرة تشرح الفكرة بما يكفي من الكلمات العربية لتقارن الأطوال، وتحتفظ
بـ[مرجع](https://example.com/docs) وعيّنة شيفرة.

${heading}

\`\`\`javascript
const answer = 42;
\`\`\`
`)
  );
  assert.ok(
    problems.some((p) => p.includes('consecutive Latin words')),
    `a twenty-two word Latin run in a heading must be reported, got ${JSON.stringify(problems)}`
  );
});

test('a product name on the closed list stays quiet', () => {
  const problems = validatePageTranslation(
    'book--page',
    SOURCE,
    translation(`# عنوان الصفحة

هذه فقرة تشرح الفكرة بما يكفي من الكلمات العربية لتقارن الأطوال، وتحتفظ
بـ[مرجع](https://example.com/docs) وعيّنة شيفرة.

## Spring Cloud Contract

### Create React App

\`\`\`javascript
const answer = 42;
\`\`\`
`)
  );
  assert.deepEqual(problems, []);
});

test('every name exemption says why it is there', () => {
  for (const [key, reason] of HEADING_NAME_EXEMPTIONS) {
    assert.ok(reason && reason.trim().length > 10, `exemption ${key} needs a reason`);
  }
});

test('a comment inside a fenced code block is not a heading', () => {
  const problems = validatePageTranslation(
    'book--page',
    SOURCE,
    translation(`# عنوان الصفحة

هذه فقرة تشرح الفكرة بما يكفي من الكلمات العربية لتقارن الأطوال، وتحتفظ
بـ[مرجع](https://example.com/docs) وعيّنة شيفرة.

\`\`\`javascript
// this comment line explains the sample and is not a heading
const answer = 42;
\`\`\`
`)
  );
  assert.ok(
    !problems.some((p) => p.includes('heading(s) still in English')),
    `a fenced comment must not be read as a heading, got ${JSON.stringify(problems)}`
  );
});

/** A paragraph that sits under the ratio floor while carrying enough prose for
 * the ratio to be judged at all: Arabic sentences loaded with English terms. */
const EXCEPTION_UNIT =
  'يستخدم الفريق ci runner و build pipeline و deploy step و release gate و rollback plan في كل خطوة من خطوات النشر.';

const withConsole = (run) => {
  const lines = [];
  const original = console.log;
  console.log = (line) => lines.push(String(line));
  try {
    return { problems: run(), lines };
  } finally {
    console.log = original;
  }
};

test('the ratio exception is applied and printed for its page', () => {
  const body = `# عنوان الصفحة\n\n${Array.from({ length: 14 }, () => EXCEPTION_UNIT).join(' ')}\n`;
  const { problems, lines } = withConsole(() =>
    validatePageTranslation('testing--task-list-example', SOURCE, translation(body))
  );
  assert.ok(
    !problems.some((p) => p.includes('Arabic letters outside code')),
    `the exception should absorb the ratio, got ${JSON.stringify(problems)}`
  );
  assert.ok(
    lines.some((line) => line.includes('exception on file')),
    `the exception must be printed, got ${JSON.stringify(lines)}`
  );
});

test('a stale exception is reported when the page clears the ratio on its own', () => {
  const arabic = Array.from(
    { length: 14 },
    () =>
      'تشرح هذه الفقرة الفكرة بكلمات عربية خالصة تكفي لتجاوز حد الكلمات الذي يقاس عنده نسبة الحروف العربية في الصفحة.'
  ).join(' ');
  const { lines } = withConsole(() =>
    validatePageTranslation('testing--task-list-example', SOURCE, translation(`# عنوان الصفحة\n\n${arabic}\n`))
  );
  assert.ok(
    lines.some((line) => line.includes('stale')),
    `a stale exception must be reported, got ${JSON.stringify(lines)}`
  );
});
