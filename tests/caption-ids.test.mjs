import test from 'node:test';
import assert from 'node:assert/strict';
import {
  assignCaptionIds,
  captionAlias,
  captionId,
  readCaptionLabel,
  readCaptions,
  readDeadLinks,
  readLinkLabel,
} from '../scripts/lib/caption-ids.mjs';

test('a caption number reads in Arabic-Indic digits as well as Latin', () => {
  assert.deepEqual(readCaptionLabel('الشكل ١٠.١: مخطط موجّه'), { kind: 'figure', number: '10.1' });
  assert.deepEqual(readCaptionLabel('الجدول ٦-١: انتقالات الحالة'), { kind: 'table', number: '6-1' });
  assert.deepEqual(readCaptionLabel('Table 2.1. Example operands'), { kind: 'table', number: '2.1' });
  assert.deepEqual(readCaptionLabel('Figure 12-22: a graph'), { kind: 'figure', number: '12-22' });
});

test('a number followed by a word is prose, not a caption', () => {
  assert.equal(readCaptionLabel('الجدول ٣ يبيّن خصائص المصفوفات'), null);
  assert.equal(readCaptionLabel('(انظر الشكل ٧.٥.)'), null);
});

test('the id keeps the caption number and drops nothing', () => {
  assert.equal(captionId('table', '2.1'), 'tab-2-1');
  assert.equal(captionId('figure', '10.1'), 'fig-10-1');
  assert.equal(captionId('table', '6-1'), 'tab-6-1');
  assert.equal(captionAlias('table', '2.1'), 'Tab2.1');
  assert.equal(captionAlias('figure', '6-1'), 'Fig6.1');
});

test('a link names a number in its own text, or in the word before it', () => {
  assert.deepEqual(readLinkLabel('الجدول 2'), { kind: 'table', number: '2' });
  assert.deepEqual(readLinkLabel('الشكل ١٢.٢١(أ)'), { kind: 'figure', number: '12.21' });
  assert.equal(readLinkLabel('2.1'), null);
});

const page = (body) => body;

test('a captioned table gets the id its number names, plus the Tab spelling', () => {
  const html = page('<p>text</p><p><strong>الجدول 2.1. مثال على المعاملات</strong></p><table><tbody><tr><td>1</td></tr></tbody></table>');
  const result = assignCaptionIds(html);
  assert.match(result.html, /<p id="tab-2-1"><strong>الجدول 2.1./);
  assert.match(result.html, /<span class="content-anchor" id="Tab2.1"><\/span><p id="tab-2-1">/);
  assert.equal(result.derived.length, 1);
});

test('an author marker wins over a derived id', () => {
  const html = page('<p id="my-own-id"><strong>الجدول 2.1. مثال</strong></p>');
  const result = assignCaptionIds(html);
  assert.equal(result.html, html);
  assert.equal(result.derived.length, 0);
});

test('a number that appears twice on the page is left alone', () => {
  const html = page(
    '<p><strong>الجدول 1. أولًا</strong></p><p>prose</p><p><strong>الجدول 1. ثانيًا</strong></p>'
  );
  const result = assignCaptionIds(html);
  assert.equal(result.derived.length, 0);
  assert.equal(result.skipped.length, 2);
  assert.match(result.skipped[0].reason, /more than once/);
});

test('a dead link that names a number binds the fragment it already carries', () => {
  const html = page(
    '<p>عندئذٍ تُقيَّم الـ operands في <a href="#Operands32">الجدول 2</a>.</p>' +
      '<p><strong>الجدول 2. مثال على المعاملات</strong></p><table><tbody><tr><td>1</td></tr></tbody></table>'
  );
  const links = readDeadLinks(html);
  assert.equal(links.length, 1);
  assert.equal(links[0].fragment, '#Operands32'.slice(1));
  const result = assignCaptionIds(html, { links });
  assert.match(result.html, /<span class="content-anchor" id="Operands32"><\/span><p id="tab-2">/);
  assert.equal(result.bound.length, 1);
});

test('a bare number takes its kind from the fragment prefix', () => {
  const html = page(
    '<p>كما في <a href="#fig:api">1.2</a>.</p>' +
      '<p><strong>الشكل 1.2: واجهة نداءات النظام</strong></p><img src="/x.webp">'
  );
  const result = assignCaptionIds(html, { links: readDeadLinks(html) });
  assert.match(result.html, /id="fig:api"/);
});

test('captions that are long, or continue into prose, still read', () => {
  const long = 'الجدول 5-1. ' + 'كلمة '.repeat(300);
  const html = page(`<p><strong>${long}</strong></p>`);
  const captions = readCaptions(html);
  assert.equal(captions.length, 1);
  assert.deepEqual({ kind: captions[0].kind, number: captions[0].number }, { kind: 'table', number: '5-1' });
});

test('a link whose fragment already resolves is not reported dead', () => {
  const html = page('<p id="target">x</p><p><a href="#target">الجدول 1</a></p>');
  assert.deepEqual(readDeadLinks(html), []);
});
