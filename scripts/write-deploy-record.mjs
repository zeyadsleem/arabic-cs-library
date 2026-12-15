#!/usr/bin/env node
/**
 * Write deploy/last-deployed.json: what actually shipped, and from which source tip.
 *
 * Whoever deploys runs this after the push that publishes the site:
 *
 *   node scripts/write-deploy-record.mjs --source-tip "$(git rev-parse HEAD)" --gh-pages "$(git rev-parse origin/gh-pages)"
 *
 * It exists because `check:specs` has to know what changed since the last thing
 * that shipped, and `origin/main` cannot answer that: a stale ref makes the diff
 * either enormous (152 specs nobody touched, in the captain's checkout on 15 Dec)
 * or empty. A commit that shipped is in history forever, so a tip recorded here
 * cannot go stale.
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';

const args = process.argv.slice(2);
function arg(name) {
  const i = args.indexOf(name);
  return i === -1 ? null : args[i + 1];
}

const sourceTip = arg('--source-tip');
const ghPages = arg('--gh-pages');
if (!sourceTip) {
  console.error('write-deploy-record: --source-tip <sha> is required');
  process.exit(2);
}

function sha(ref) {
  try {
    return execFileSync('git', ['rev-parse', '--verify', `${ref}^{commit}`], { encoding: 'utf8' }).trim();
  } catch {
    return null;
  }
}

const resolved = sha(sourceTip);
if (!resolved) {
  console.error(`write-deploy-record: ${sourceTip} is not a commit in this repository`);
  process.exit(1);
}

const record = {
  source_tip: resolved,
  gh_pages_commit: ghPages ? sha(ghPages) : null,
  deployed_at: new Date().toISOString(),
};

const out = join(process.cwd(), 'deploy', 'last-deployed.json');
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, JSON.stringify(record, null, 2) + '\n');
console.log(`wrote ${out}: source_tip ${resolved.slice(0, 8)}, gh-pages ${record.gh_pages_commit?.slice(0, 8) ?? '(none)'}`);
