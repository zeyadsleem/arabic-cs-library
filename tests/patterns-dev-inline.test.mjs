/**
 * The patterns.dev importer decodes HTML entities inside a code span before it
 * strips tags, so a span holding markup, `<div id="root">` for instance, used to
 * lose its content to the tag strip and come out as an empty pair of backticks.
 * Every page that named an element in prose carried the hole.
 *
 * These cases pin the fix: the content survives, and a span that is genuinely
 * empty in the source stays empty rather than gaining invented text.
 */
import assert from 'node:assert/strict';
import test from 'node:test';

import { convert, inline } from '../scripts/lib/patterns-dev-html.mjs';

const emptySpans = (text) => (text.match(/(?<!`)``(?!`)/g) || []).length;

test('a code span holding markup keeps its content', () => {
  const out = inline('receives an empty <code>&lt;div id=&quot;root&quot;&gt;</code>, then mounts');
  assert.equal(out, 'receives an empty `<div id="root">`, then mounts');
  assert.equal(emptySpans(out), 0);
});

test('a tag name in a code span survives the tag strip', () => {
  const out = inline('<code>&lt;template&gt;</code> holds the markup');
  assert.equal(out, '`<template>` holds the markup');
});

test('consecutive code spans each keep their own content', () => {
  const out = inline(
    "Apollo's <code>&lt;Query&gt;</code> and <code>&lt;Mutation&gt;</code> components"
  );
  assert.equal(out, "Apollo's `<Query>` and `<Mutation>` components");
  assert.equal(emptySpans(out), 0);
});

test('a span that is empty in the source stays empty', () => {
  assert.equal(inline('an empty <code></code> here'), 'an empty `` here');
});

test('an article converts without leaving an empty span', () => {
  const html =
    '<p>The <code>&lt;li&gt;</code> element and <code>&lt;Suspense&gt;</code> together.</p>' +
    '<ul><li>Use <code>&lt;slot&gt;</code> here</li></ul>';
  assert.equal(emptySpans(convert(html, [])), 0);
});
