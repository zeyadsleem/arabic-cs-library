#!/usr/bin/env node
/**
 * The mechanical half of "a row is written by the tool that measured it".
 *
 *   node scripts/check-hashes.mjs          # fail with a list of problems
 *   node scripts/check-hashes.mjs --json   # same, for a script
 *
 * What it refuses:
 *
 *   video-hash-malformed  a row's sha256 is not exactly 64 lowercase hex
 *                         characters. A short or uppercase or partly invented
 *                         value is the fingerprint of a hash that was retyped
 *                         instead of copied, and against an archive it either
 *                         fails outright or matches loosely on the one row
 *                         where the hash was the whole question.
 *   video-hash-duplicate  the same sha256 appears on two rows. Two rows cannot
 *                         honestly serve one file, so a duplicate means a value
 *                         was copied to the wrong place.
 *
 * Both are cheap, both are mechanical, and together they catch the retype and
 * mis-paste family without anyone having to be careful. check:video calls it,
 * so a red build is the default outcome rather than something to remember.
 */
import { existsSync, readFileSync } from 'node:fs';

const HEX64 = /^[0-9a-f]{64}$/;

export function checkHashes({ mapPath = 'src/lib/video-map.json' } = {}) {
  const problems = [];
  if (!existsSync(mapPath)) return { problems, entries: 0 };

  const map = JSON.parse(readFileSync(mapPath, 'utf8'));
  const entries = Object.entries(map.videos || {});
  const byHash = new Map();

  for (const [page, entry] of entries) {
    const sha = entry?.sha256;
    if (typeof sha !== 'string' || !HEX64.test(sha)) {
      problems.push({
        kind: 'video-hash-malformed',
        page,
        detail: `sha256 is ${typeof sha === 'string' ? JSON.stringify(sha) + ' (' + sha.length + ' chars)' : 'missing'}, not 64 lowercase hex`,
      });
      continue;
    }
    if (byHash.has(sha)) {
      problems.push({
        kind: 'video-hash-duplicate',
        page,
        detail: `sha256 ${sha} is also on ${byHash.get(sha)}`,
      });
    } else {
      byHash.set(sha, page);
    }
  }

  return { problems, entries: entries.length };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { problems, entries } = checkHashes();
  if (process.argv.includes('--json')) {
    console.log(JSON.stringify({ problems, entries }, null, 2));
  } else {
    for (const p of problems) console.log(`${p.kind}: ${p.page} - ${p.detail}`);
    console.log(
      problems.length
        ? `\n${problems.length} problem(s); ${entries} entries`
        : `hashes: ${entries} entries, all 64 lowercase hex, no duplicate`,
    );
  }
  process.exit(problems.length ? 1 : 0);
}
