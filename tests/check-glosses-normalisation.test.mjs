import test from 'node:test';
import assert from 'node:assert/strict';

import { everyWordPresent, stem } from '../scripts/lib/gloss-match.mjs';

// Each shape gets one case that must now match and one that must still miss,
// so the loosening cannot swallow a real miss.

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

test('word order inside the phrase does not matter', () => {
  assert.equal(everyWordPresent('public access block', 'block public access'), true);
  assert.equal(everyWordPresent('listing bucket contents', 'listing the bucket contents'), true);
  assert.equal(everyWordPresent('contracts', 'agreement notes'), false);
});

test('a word the source never uses is still a miss', () => {
  assert.equal(everyWordPresent('responsive variants', 'responsive prefixed utilities'), false);
  assert.equal(everyWordPresent('repository', 'monorepo layout'), false);
  assert.equal(everyWordPresent('test doubles', 'stub and spy'), false);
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
