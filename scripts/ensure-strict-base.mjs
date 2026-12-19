#!/usr/bin/env node
/**
 * Make the deployed source tip reachable before the chain runs, for the gates that
 * still read a diff.
 *
 * This exists because check_spec.py's byline gate judged the specs whose byline
 * moved between deploy/last-deployed.json's source_tip and HEAD, and fell back to an
 * empty set when git could not answer. CI checks out shallow, git diff failed there,
 * the strict-bylines line was never printed, and a green run meant the gate could
 * not run rather than that it passed (main, 17 Dec).
 *
 * The byline gate no longer reads a diff: it judges every spec against
 * video/byline-baseline.tsv, so a shallow checkout cannot blind it. What is left
 * here serves the two poster gates, which compare the branch against the tip that
 * deployed, and it stays because that base is still worth having reachable.
 *
 * The fix lives in the chain rather than in one workflow: the same blindness
 * reaches any shallow clone - CI's, a fresh one, a checkout made to test one file -
 * and package.json is an ordinary file, so no workflow-scoped token is needed to
 * keep it working.
 *
 * One commit at depth 1 is enough, because comparing two trees does not need the
 * history between them.
 *
 * Silent exit 0 when the base is already here. Exit 2 when it is not and cannot be
 * fetched: the same class and the same advice as the archive gate's unreachable
 * rows, re-run and do not edit the tree. A run that cannot see must not read green.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

function git(args, opts = {}) {
  return execFileSync('git', args, { encoding: 'utf8', stdio: opts.stdio ?? ['ignore', 'pipe', 'pipe'] }).trim();
}

function tryGit(args, opts = {}) {
  try {
    return { ok: true, out: git(args, opts) };
  } catch (err) {
    return { ok: false, out: (err.stderr || '').toString().trim() };
  }
}

function giveUp(why) {
  console.error('');
  console.error('ensure-strict-base: ' + why);
  console.error('  check_spec.py would read an empty diff and keep every byline finding a');
  console.error('  lead, so this run knows nothing about bylines: re-run; do not edit the tree.');
  process.exit(2);
}

const top = tryGit(['rev-parse', '--show-toplevel']);
if (!top.ok) {
  giveUp('this is not a git checkout, so the strict byline gate cannot diff against ' +
         'anything and would pass every byline finding as a lead.');
}

// The base is what gh-pages last deployed, read from the deploy commit's own
// message ("deploy: <sha>"). deploy/last-deployed.json is the fallback and only the
// fallback: it is written by hand, and by 19 Dec it had not been written since 17
// Dec while six deploys went out, so the gates were diffing two days of commits.
// A manual record is the shallow-clone failure again; the deploy writes its own.
let tip = null;
let where = '';
const ghPages = tryGit(['log', '-1', '--format=%s', 'origin/gh-pages']);
const subject = ghPages.ok ? ghPages.out : '';
if (subject.startsWith('deploy:') && /^[0-9a-f]{7,40}$/.test(subject.slice(7).trim())) {
  tip = subject.slice(7).trim();
  where = 'origin/gh-pages head: ' + subject;
}
if (!tip) {
  try {
    tip = (JSON.parse(readFileSync(join(top.out, 'deploy', 'last-deployed.json'), 'utf8')) || {}).source_tip || null;
  } catch {
    tip = null;
  }
  if (tip) {
    where = 'FALLBACK to deploy/last-deployed.json source_tip, because the gh-pages head ' +
            'could not be read (' + (ghPages.ok ? 'head is not a deploy commit: ' + subject : ghPages.out) + ')';
    console.error('ensure-strict-base: ' + where);
  }
}
if (!tip) {
  giveUp('neither the gh-pages head commit nor deploy/last-deployed.json names a tip, ' +
         'so there is no base to diff against.');
}

if (tryGit(['cat-file', '-e', `${tip}^{commit}`]).ok) {
  console.error('ensure-strict-base: base ' + tip + ' (' + where + ')');
  process.exit(0);
}

const remotes = tryGit(['remote']).out.split('\n').filter(Boolean);
const remote = remotes.includes('origin') ? 'origin' : remotes[0];
if (!remote) {
  giveUp(`the strict byline base ${tip} is not in this clone and there is no remote to ` +
         'fetch it from.');
}

let fetched = tryGit(['fetch', '--depth=1', remote, tip]);
if (!fetched.ok) {
  const shallow = tryGit(['rev-parse', '--is-shallow-repository']).out === 'true';
  fetched = shallow
    ? tryGit(['fetch', '--unshallow', remote])
    : tryGit(['fetch', remote, tip]);
}
if (!fetched.ok || !tryGit(['cat-file', '-e', `${tip}^{commit}`]).ok) {
  giveUp(`the strict byline base ${tip} is not in this clone and could not be fetched ` +
         `from ${remote} (depth 1, then unshallow).`);
}

console.log(`ensure-strict-base: fetched the strict byline base ${tip} from ${remote}`);
process.exit(0);
