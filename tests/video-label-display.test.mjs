import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { displayLabel } from '../src/lib/video-label.js';

const map = JSON.parse(readFileSync(new URL('../src/lib/video-map.json', import.meta.url), 'utf8')).videos;

test('a production number in front of a name is dropped', () => {
  assert.equal(displayLabel('الفيديو الخامس · مساعد Accepts'), 'مساعد Accepts');
  assert.equal(displayLabel('الفيديو الأول · البدء'), 'البدء');
  assert.equal(displayLabel('الفيديو العاشر · تراكيب الأصناف'), 'تراكيب الأصناف');
  assert.equal(displayLabel('الفيديو الحادي عشر · API'), 'API');
  assert.equal(displayLabel('الفيديو الحادي والثلاثون · مساعد Adapter'), 'مساعد Adapter');
  assert.equal(displayLabel('الفيديو التاسع والخمسون · التجريد: العملية'), 'التجريد: العملية');
  assert.equal(displayLabel('الفيديو الثامن والثلاثون · مُساعد البث'), 'مُساعد البث');
});

test('a chapter and part coordinate is kept, because the book does keep that order', () => {
  assert.equal(displayLabel('الفصل الأول · الجزء الأول · ما هو البرهان؟'), 'الفصل الأول · الجزء الأول · ما هو البرهان؟');
  assert.equal(displayLabel('الفصل الخامس عشر · الجزء الثاني · المتتاليات مع التكرار'),
    'الفصل الخامس عشر · الجزء الثاني · المتتاليات مع التكرار');
});

test('ordinary names are printed exactly as stored', () => {
  assert.equal(displayLabel('فيديو الفصل · الفحص (التحليل المعجمي)'), 'فيديو الفصل · الفحص (التحليل المعجمي)');
  assert.equal(displayLabel('مقدمة إلى TanStack Form'), 'مقدمة إلى TanStack Form');
  assert.equal(displayLabel('الوسيط'), 'الوسيط');
  assert.equal(displayLabel('مقدمة الكتاب · تعلّم SQL بالقراءة والتمرين'), 'مقدمة الكتاب · تعلّم SQL بالقراءة والتمرين');
  assert.equal(displayLabel('حلقة الأحداث: خيط واحد لا ينتظر'), 'حلقة الأحداث: خيط واحد لا ينتظر');
  assert.equal(displayLabel(''), '');
  assert.equal(displayLabel(null), '');
  assert.equal(displayLabel(undefined), '');
});

test('the word after الفيديو must be a real ordinal, not any word', () => {
  assert.equal(displayLabel('الفيديو الخاص · شيء'), 'الفيديو الخاص · شيء');
  assert.equal(displayLabel('الفيديو التالي · شيء'), 'الفيديو التالي · شيء');
  assert.equal(displayLabel('الفيديو 5 · شيء'), 'الفيديو 5 · شيء');
  assert.equal(displayLabel('الفيديو الخامس عشرون · شيء'), 'الفيديو الخامس عشرون · شيء');
});

test('the whole map: nothing keeps a production number, nothing loses its name', () => {
  const rows = Object.entries(map);
  assert.ok(rows.length > 400, `map has ${rows.length} rows`);
  let stripped = 0;
  for (const [key, row] of rows) {
    const stored = String(row.label ?? '').trim();
    const shown = displayLabel(row.label);
    assert.ok(!/^الفيديو (الأول|الثاني|الثالث|الرابع|الخامس|السادس|السابع|الثامن|التاسع|العاشر|الحادي)\b/.test(shown),
      `${key} still prints a production number: ${JSON.stringify(shown)}`);
    if (!stored) {
      assert.equal(shown, '', `${key} has no stored label, so it must print none`);
      continue;
    }
    assert.ok(shown.length > 0, `${key} would print nothing`);
    if (shown !== stored) {
      stripped += 1;
      assert.ok(stored.startsWith('الفيديو '), `${key} changed but does not open on الفيديو`);
      assert.ok(stored.includes(` · ${shown}`), `${key}: ${JSON.stringify(stored)} -> ${JSON.stringify(shown)}`);
    }
  }
  assert.equal(stripped, 367, `expected 367 rows to lose a production number, got ${stripped}`);
});
