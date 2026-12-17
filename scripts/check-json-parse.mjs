// Parse every JSON file the site reads, before anything builds on them.
//
// This exists because a merge resolution in src/lib/video-map.json produced a
// doubled comma and a stray tail tonight, `git am --continue` accepted it without
// complaint, and only a hand check caught it. Git will always accept a broken
// structured file; a build only notices if it happens to parse that file early,
// and the ones it reads late fail as a content fault rather than as a syntax error
// in a file nobody edited by hand.
//
// So: parse them all, first step in the chain, and name the file and the offset.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = process.cwd();
const failures = [];
let checked = 0;

function walk(dir) {
  let entries;
  try {
    entries = readdirSync(dir);
  } catch {
    return;
  }
  for (const name of entries) {
    const path = join(dir, name);
    let st;
    try {
      st = statSync(path);
    } catch {
      continue;
    }
    if (st.isDirectory()) walk(path);
    else if (name.endsWith('.json')) check(path);
  }
}

function check(path) {
  const rel = relative(root, path);
  let text;
  try {
    text = readFileSync(path, 'utf8');
  } catch (err) {
    failures.push(`${rel}: unreadable (${err.message})`);
    return;
  }
  checked += 1;
  try {
    JSON.parse(text);
  } catch (err) {
    // V8 reports "at position N (line L column C)"; keep it, it is the offset.
    failures.push(`${rel}: ${err.message}`);
  }
}

for (const name of readdirSync(join(root, 'src/lib'))) {
  if (name.endsWith('.json')) check(join(root, 'src/lib', name));
}
walk(join(root, 'src/lib/generated'));

if (failures.length) {
  for (const line of failures) console.error(`check:json-parse: ${line}`);
  console.error(`check:json-parse: ${failures.length} file(s) do not parse, ${checked} checked. ` +
    `Nothing downstream can be trusted until they do.`);
  process.exit(1);
}
console.log(`check:json-parse: ${checked} file(s) parse`);
