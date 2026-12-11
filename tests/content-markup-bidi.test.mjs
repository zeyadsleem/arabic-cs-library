import test from 'node:test';
import assert from 'node:assert/strict';
import { isolateBareUrls } from '../scripts/lib/content-markup.mjs';

// A bare URL in Arabic prose is a neutral run: without isolation the page's
// right-to-left direction moves its trailing slash to the front and swaps the
// punctuation around it, so the address the reader sees does not exist.

test('a URL inside Arabic parentheses is isolated and keeps its trailing slash', () => {
  const html = isolateBareUrls('<p>قاعدة (https://www.hyperelliptic.org/EFD/)، المتجر</p>');
  assert.equal(html, '<p>قاعدة (<bdi class="url">https://www.hyperelliptic.org/EFD/</bdi>)، المتجر</p>');
});

test('a sentence period stays outside the isolated URL', () => {
  const html = isolateBareUrls('<p>انظر https://example.com/a.html.</p>');
  assert.equal(html, '<p>انظر <bdi class="url">https://example.com/a.html</bdi>.</p>');
});

test('parentheses the address opened itself stay inside it', () => {
  const html = isolateBareUrls('<p>https://en.wikipedia.org/wiki/Foo_(bar)</p>');
  assert.equal(html, '<p><bdi class="url">https://en.wikipedia.org/wiki/Foo_(bar)</bdi></p>');
});

test('a URL already inside code is left alone', () => {
  const html = isolateBareUrls('<p><code>https://example.com/a</code></p>');
  assert.equal(html, '<p><code>https://example.com/a</code></p>');
});

test('a URL inside a code block is left alone', () => {
  const html = isolateBareUrls('<pre><code>curl https://example.com/a\n</code></pre>');
  assert.equal(html, '<pre><code>curl https://example.com/a\n</code></pre>');
});

test('link markup is untouched: only the visible address is wrapped', () => {
  const html = isolateBareUrls('<p><a href="https://example.com/a" dir="ltr">https://example.com/a</a></p>');
  assert.equal(html, '<p><a href="https://example.com/a" dir="ltr"><bdi class="url">https://example.com/a</bdi></a></p>');
});
