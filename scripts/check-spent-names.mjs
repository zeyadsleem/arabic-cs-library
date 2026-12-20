#!/usr/bin/env node
/**
 * No record may call a name spent while a row still points at that name.
 *
 * unused-deliveries.tsv exists to account for objects the tree does not serve: a
 * superseded object, a withdrawn cut, an orphan with no row. Its records say, in
 * prose and in a column, that nothing may point at that file. Nothing compared that
 * claim against the map, so a page could serve an object its own record called
 * superseded and every gate stayed green. pgexercises/basic/index did exactly that:
 * one record said the clip had no closing surface and must not be pointed at, and the
 * row pointed at it, on a CC BY-SA book whose attribution is the condition of
 * publication.
 *
 * This asks the question the archive cannot: is the record about this object true?
 * It is the pair to check-row-objects, which asks whether a row's object belongs to
 * its page. Between them, a row must name the right object and the record must agree
 * that the object is served.
 *
 * The archive-name column is the identity. A name mentioned inside another line's
 * reason is prose, not a record - testing the whole file for a string is how a
 * superseded line went unwritten while its name appeared in the line above.
 *
 * A withdrawn record is a claim about bytes, not necessarily about the name: a cut
 * whose bytes were never stored frees its name, and the name may be reused by the
 * replacement. Those are read from the reason and skipped, and any other withdrawn
 * line still counts as a name claim.
 *
 * No network and no item listing: this runs when the archive is unreachable.
 *
 * Known limitation, recorded 20 Dec 2026: the check keys on the object's NAME, so it
 * cannot tell a row pointing at the superseded bytes from a row pointing at a newer
 * file uploaded later under the same name. It should assert the bytes. Until it does,
 * a reused name is recorded as withdrawn with the reuse written into its reason, which
 * frees the name and leaves the bytes claim standing.
 *
 * Usage: node scripts/check-spent-names.mjs [--json]
 */
import { readFileSync } from 'node:fs';

const MAP = 'src/lib/video-map.json';
const RECORDS = 'video/unused-deliveries.tsv';

// Names whose record still says "spent" while a row points at them, accepted on
// purpose, each with the reason and the condition that clears it. Exact names only:
// adding one is a deliberate act, and a reason that does not name the clearing
// condition is not a reason.
const ACCEPTED = new Map([
  // empty: the pgexercises basic acceptance cleared when its credited re-cut was rowed
  // on 15 Dec, which is the condition the entry named.
]);

const NAME_CLAIM_KINDS = new Set(['superseded', 'delivery', 'orphan', 'misnamed']);
const NAME_FREED_PHRASES = [
  'name was then reused',
  'name is now taken',
  'the name is taken by',
  'name was reused by',
];

const rows = JSON.parse(readFileSync(MAP, 'utf8')).videos ?? {};
const live = new Map();
for (const [page, row] of Object.entries(rows)) {
  const name = String(row?.src ?? '').split('/').pop() ?? '';
  if (name) live.set(name, page);
}

const problems = [];
const accepted = [];
const lines = readFileSync(RECORDS, 'utf8').split('\n');
lines.forEach((line, index) => {
  if (!line || line.startsWith('#')) return;
  const f = line.split('\t');
  if (f.length < 7) return;
  const [kind, , name, , , , reason = ''] = f;
  if (!name) return;
  let claims = NAME_CLAIM_KINDS.has(kind);
  if (kind === 'withdrawn') {
    const freed = NAME_FREED_PHRASES.some((p) => reason.includes(p));
    claims = !freed;
  }
  if (!claims) return;
  const page = live.get(name);
  if (!page) return;
  const entry = { page, name, kind, line: index + 1, reason: reason.slice(0, 140) };
  if (ACCEPTED.has(name)) accepted.push({ ...entry, accepted: ACCEPTED.get(name) });
  else problems.push(entry);
});

// An acceptance is a claim about a row. When no row points at the name any more the
// claim is about nothing, and a gate that keeps passing on it is telling the reader
// there is nothing to look at. So a dead acceptance is a failure, named.
for (const name of ACCEPTED.keys()) {
  if (!live.has(name)) {
    problems.push({
      page: '(no row)', name, kind: 'acceptance', line: 0,
      reason: 'the acceptance has outlived its reason: no row points at this name any more, so remove it',
    });
  }
}

if (process.argv.includes('--json')) {
  console.log(JSON.stringify({ problems, accepted }, null, 1));
} else {
  console.log(`check:spent-names: ${live.size} row(s), ${problems.length} problem(s), ${accepted.length} accepted`);
  for (const p of problems) {
    console.log(`  SPENT NAME STILL SERVED ${p.page}`);
    console.log(`    object ${p.name}`);
    console.log(`    record ${p.kind} at line ${p.line}: ${p.reason}`);
  }
  for (const a of accepted) {
    console.log(`  accepted ${a.name}: ${a.accepted}`);
  }
}

if (problems.length) process.exit(1);
