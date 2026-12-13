#!/usr/bin/env node
/**
 * Does the host actually hold the files we say it holds?
 *
 *   node scripts/check-release-assets.mjs --release library-videos \
 *     --tsv /downloads/dbf-15-24-b3bf11bf.tsv --asset-column 2 --bytes-column 3 --sha-column 4
 *
 *   node scripts/check-release-assets.mjs --release library-videos --names-file /tmp/queue.txt
 *
 * The uploader reports a file as delivered when its own PUT comes back ok. That
 * is the write's opinion, not the host's, and a 200 that leaves no file reads
 * exactly like a success. This asks the host: for every row we believe is
 * uploaded, is there an asset with that exact name, at that byte count, with
 * that sha256? Anything else is printed as absent or disagreeing.
 *
 * The release asset list carries a sha256 `digest` per asset, so the comparison
 * is by bytes, not by name alone.
 *
 * Exits 1 when anything is absent or disagrees (that is the point: it is a gate),
 * unless --allow-absent is passed, in which case it reports and exits 0.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const value = (name) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? undefined : args[i + 1];
};

const die = (message) => { console.error(`check-release-assets: ${message}`); process.exit(2); };

function token() {
  const file = value('token-file')
    || (process.env.GITHUB_TOKEN ? null : findSandboxToken());
  if (file) {
    if (!existsSync(file)) die(`token file ${file} does not exist`);
    return readFileSync(file, 'utf8').trim();
  }
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN.trim();
  die('no token: pass --token-file, set GITHUB_TOKEN, or run where the vault has written one');
}

/** The vault writes one directory per entry: github-token-<name>-<hash>/password. */
function findSandboxToken() {
  const root = '/home/sandbox/.vault';
  if (!existsSync(root)) return null;
  const entry = readdirSync(root).find((name) => name.startsWith('github-token-'));
  return entry ? join(root, entry, 'password') : null;
}

function repoSlug() {
  if (value('repo')) return value('repo');
  let url;
  try {
    url = execFileSync('git', ['remote', 'get-url', 'origin'], { encoding: 'utf8' }).trim();
  } catch {
    die('cannot read the origin remote; pass --repo owner/name');
  }
  const match = url.match(/github\.com[:/]([^/]+)\/(.+?)(?:\.git)?$/);
  if (!match) die(`origin ${url} is not a GitHub remote; pass --repo owner/name`);
  return `${match[1]}/${match[2]}`;
}

function rows() {
  const tsv = value('tsv');
  const names = value('names-file');
  if (!tsv && !names) die('pass --tsv with column numbers, or --names-file with one asset name per line');
  if (tsv) {
    const assetColumn = Number(value('asset-column') ?? 1) - 1;
    const bytesColumn = value('bytes-column') ? Number(value('bytes-column')) - 1 : null;
    const shaColumn = value('sha-column') ? Number(value('sha-column')) - 1 : null;
    return readFileSync(tsv, 'utf8').split('\n').filter((line) => line.trim()).map((line) => {
      const cells = line.split('\t');
      const name = (cells[assetColumn] ?? '').trim();
      if (!name) die(`a row has no value in column ${assetColumn + 1}: ${line.slice(0, 80)}`);
      return {
        name,
        bytes: bytesColumn === null ? null : Number(cells[bytesColumn]),
        sha: shaColumn === null ? null : (cells[shaColumn] ?? '').trim().toLowerCase(),
      };
    });
  }
  return readFileSync(names, 'utf8').split('\n').map((line) => line.trim())
    .filter(Boolean).map((name) => ({ name, bytes: null, sha: null }));
}

async function assets(slug, release, auth) {
  const res = await fetch(`https://api.github.com/repos/${slug}/releases/tags/${encodeURIComponent(release)}`, {
    headers: { Authorization: `token ${auth}`, Accept: 'application/vnd.github+json' },
  });
  if (res.status === 404) die(`no release tagged ${release} in ${slug}`);
  if (!res.ok) die(`release lookup answered ${res.status}`);
  const body = await res.json();
  return (body.assets || []).map((asset) => ({
    name: asset.name,
    size: asset.size,
    sha256: (asset.digest || '').replace(/^sha256:/, '').toLowerCase() || null,
    state: asset.state,
  }));
}

const slug = repoSlug();
const release = value('release') ?? 'library-videos';
const wanted = rows();
const held = await assets(slug, release, token());
const byName = new Map(held.map((asset) => [asset.name, asset]));

const absent = [];
const disagree = [];
const present = [];
for (const row of wanted) {
  const asset = byName.get(row.name);
  if (!asset) { absent.push(row); continue; }
  const problems = [];
  if (row.bytes !== null && Number.isFinite(row.bytes) && asset.size !== row.bytes) {
    problems.push(`host holds ${asset.size} bytes, the row says ${row.bytes}`);
  }
  if (row.sha && asset.sha256 && asset.sha256 !== row.sha) {
    problems.push(`host digest ${asset.sha256.slice(0, 12)}…, the row says ${row.sha.slice(0, 12)}…`);
  }
  if (asset.state !== 'uploaded') problems.push(`host state is ${asset.state}`);
  if (problems.length) disagree.push({ ...row, problems });
  else present.push(row);
}

if (flag('json')) {
  console.log(JSON.stringify({
    repo: slug, release, checked: wanted.length, present: present.length,
    absent: absent.map((row) => row.name),
    disagree: disagree.map((row) => ({ name: row.name, problems: row.problems })),
    unreferenced: held.filter((asset) => !wanted.some((row) => row.name === asset.name)).map((asset) => asset.name),
  }, null, 2));
} else {
  for (const row of present) console.log(`held      ${row.name}`);
  for (const row of absent) console.log(`ABSENT    ${row.name}`);
  for (const row of disagree) console.log(`DISAGREES ${row.name}: ${row.problems.join('; ')}`);
  const unreferenced = held.filter((asset) => !wanted.some((row) => row.name === asset.name));
  for (const asset of unreferenced) console.log(`extra     ${asset.name} (on the release, in none of the rows)`);
  console.log(`\n${present.length} of ${wanted.length} held by ${slug}@${release}; `
    + `${absent.length} absent, ${disagree.length} disagreeing`);
}

if ((absent.length || disagree.length) && !flag('allow-absent')) process.exit(1);
