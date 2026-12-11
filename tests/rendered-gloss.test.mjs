import test from 'node:test';
import assert from 'node:assert/strict';

import {resolvedText, glossTexts} from '../scripts/lib/rendered-gloss.mjs';

// A check that compares the stored translation against the page must compare the
// resolved text, because the builders render a **gloss** as a strong tag. These
// cases pin the resolution and, just as importantly, pin what it must not hide.

test('a gloss resolves to the text the page carries', () => {
  const stored = 'هذا كورس في معمارية الواجهات الأمامية، لذلك لن نتحدث عن **microservices (الخدمات المصغّرة)** أو غيرها.';
  assert.equal(
    resolvedText(stored),
    'هذا كورس في معمارية الواجهات الأمامية، لذلك لن نتحدث عن microservices (الخدمات المصغّرة) أو غيرها.'
  );
  assert.deepEqual(glossTexts(stored), ['microservices (الخدمات المصغّرة)']);
});

test('text without a gloss comes back unchanged', () => {
  const stored = 'الواجهة الأمامية طبقة تعمل على العميل.';
  assert.equal(resolvedText(stored), stored);
  assert.deepEqual(glossTexts(stored), []);
});

test('every gloss is listed, and an unpaired marker is not one', () => {
  assert.deepEqual(glossTexts('**code (شيفرة)** و**view (واجهة عرض)**'), ['code (شيفرة)', 'view (واجهة عرض)']);
  assert.deepEqual(glossTexts('**نصف اقتباس'), []);
});

test('an untranslated string still misses after resolution', () => {
  const page = 'هذا كورس في معمارية الواجهات الأمامية، لذلك لن نتحدث عن microservices أو غيرها.';
  assert.equal(page.includes(resolvedText('This is a frontend architecture course.')), false);
});
