import test from 'node:test';
import assert from 'node:assert/strict';
import { isolateUrls, isolateUrlsInText } from '../src/lib/inline-bidi.js';

// The book landing pages render a note from library.json as plain text, so the
// address in it never reaches the content transform. These pin the rules both
// paths share.

test('a note keeps its sentence period outside the address', () => {
  const note = 'وشيفرته من مستودع الدورة: https://github.com/sriniously/tasker.';
  assert.equal(
    isolateUrlsInText(note),
    'وشيفرته من مستودع الدورة: <bdi class="url">https://github.com/sriniously/tasker</bdi>.'
  );
});

test('a note keeps a trailing slash inside the address', () => {
  assert.equal(
    isolateUrlsInText('ونصوصها من https://missing.csail.mit.edu/2020/.'),
    'ونصوصها من <bdi class="url">https://missing.csail.mit.edu/2020/</bdi>.'
  );
});

test('a note is escaped before it is marked up', () => {
  assert.equal(
    isolateUrlsInText('a < b & c https://example.org/a'),
    'a &lt; b &amp; c <bdi class="url">https://example.org/a</bdi>'
  );
});

test('the html path and the text path agree on the same address', () => {
  const address = 'https://www.hyperelliptic.org/EFD/';
  assert.equal(isolateUrls(`<p>(${address})،</p>`), `<p>(<bdi class="url">${address}</bdi>)،</p>`);
  assert.equal(isolateUrlsInText(`(${address})،`), `(<bdi class="url">${address}</bdi>)،`);
});

test('an empty note renders nothing', () => {
  assert.equal(isolateUrlsInText(''), '');
  assert.equal(isolateUrlsInText(null), '');
});
