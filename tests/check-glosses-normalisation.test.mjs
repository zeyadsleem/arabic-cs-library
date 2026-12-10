import test from 'node:test';
import assert from 'node:assert/strict';

import { everyWordPresent, closestSpan, stem } from '../scripts/lib/gloss-match.mjs';

// Each shape gets one case that must match and one that must still miss, so
// the loosening cannot swallow a real miss.

test('plural ending on the page matches a singular source', () => {
  assert.equal(everyWordPresent('statement coverage', 'statements coverage'), true);
  assert.equal(everyWordPresent('credentials', 'the credential leak'), true);
  assert.equal(everyWordPresent('modals', 'a dialog window'), false);
});

test('plural ending in the source matches a singular gloss', () => {
  assert.equal(everyWordPresent('custom property', 'custom css properties'), true);
  assert.equal(everyWordPresent('remote module', 'remote modules and a host shell'), true);
  assert.equal(everyWordPresent('toasts', 'notifications on screen'), false);
});

test('hyphen and space are interchangeable', () => {
  assert.equal(everyWordPresent('account level block', 'account-level block'), true);
  assert.equal(everyWordPresent('edge servers', 'edge-server ips'), true);
  assert.equal(everyWordPresent('design specs', 'design review notes'), false);
});

test('word order inside the window does not matter', () => {
  assert.equal(everyWordPresent('public access block', 'block public access'), true);
  assert.equal(everyWordPresent('listing bucket contents', 'listing the bucket contents'), true);
  assert.equal(everyWordPresent('contracts', 'agreement notes'), false);
});

test('a word the source never uses is still a miss', () => {
  assert.equal(everyWordPresent('responsive variants', 'responsive prefixed utilities'), false);
  assert.equal(everyWordPresent('repository', 'monorepo layout'), false);
  assert.equal(everyWordPresent('test doubles', 'stub and spy'), false);
});

test('an invented phrase does not pass just because its words are on a long page', () => {
  // The words exist, far apart, on a page that talks about all of them.
  const page =
    'A bucket policy is where you write public rules about access. ' +
    'Later the chapter moves on to something else entirely: debugging errors in a ' +
    'long transcript, then a discussion of policy and governance, and finally a note ' +
    'about guardrails that deny everything by default.';
  assert.equal(everyWordPresent('bucket debugging guardrails', page), false);
  assert.equal(everyWordPresent('access transcript default', page), false);
  // The same page does contain a real phrase, in order and out of order.
  assert.equal(everyWordPresent('block public access', 'the bucket and the block public access setting'), true);
});

test('the span is measured in source tokens', () => {
  assert.equal(closestSpan('public access block', 'block public access'), 3);
  assert.ok(closestSpan('public policy', 'public rules about access and policy') <= 6);
  assert.equal(closestSpan('alpha omega', 'alpha one two three four five six seven eight nine ten eleven twelve thirteen omega'), 15);
});

test('status and statuses share a stem, news and new do not', () => {
  assert.equal(stem('status'), 'status');
  assert.equal(stem('statuses'), 'status');
  assert.equal(stem('news'), 'news');
  assert.equal(stem('new'), 'new');
  assert.notEqual(stem('news'), stem('new'));
  assert.equal(everyWordPresent('status codes', 'the statuses and their codes'), true);
});

test('stemming keeps real words whole', () => {
  assert.equal(stem('class'), 'class');
  assert.equal(stem('classes'), 'class');
  assert.equal(stem('properties'), 'property');
  assert.equal(stem('property'), 'property');
  assert.equal(stem('es'), 'es');
});

test('an empty term never matches', () => {
  assert.equal(everyWordPresent('', 'anything at all'), false);
});
