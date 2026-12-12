import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const script = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../scripts/video-embed.mjs');

const BODY = Buffer.from('a lesson video, notionally'.repeat(40));
const SHA = createHash('sha256').update(BODY).digest('hex');

function fixture() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'video-embed-'));
  fs.mkdirSync(path.join(root, 'src/lib/generated'), { recursive: true });
  fs.writeFileSync(path.join(root, 'src/lib/generated/manifest.json'), JSON.stringify({
    books: [{ id: 'demo' }],
    sections: [{ book: 'demo', chapter: 'ch01', slug: 'index' }],
  }));
  fs.writeFileSync(path.join(root, 'src/lib/video-map.json'), JSON.stringify({ videos: {} }, null, 2) + '\n');
  fs.writeFileSync(path.join(root, 'poster.jpg'), Buffer.alloc(1200, 1));
  fs.writeFileSync(path.join(root, 'captions.vtt'), 'WEBVTT\n');
  return root;
}

function serve(handler) {
  return new Promise((resolve) => {
    const server = http.createServer(handler);
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

function run(root, args) {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, [script, ...args], { cwd: root });
    let out = '';
    child.stdout.on('data', (d) => { out += d; });
    child.stderr.on('data', (d) => { out += d; });
    child.on('close', (code) => resolve({ code, out }));
  });
}

function map(root) {
  return JSON.parse(fs.readFileSync(path.join(root, 'src/lib/video-map.json'), 'utf8'));
}

const baseArgs = (port, extra = []) => [
  '--book', 'demo', '--chapter', 'ch01', '--slug', 'index',
  '--src-url', `http://127.0.0.1:${port}/lesson.mp4`,
  '--bytes', String(BODY.length), '--sha', SHA,
  '--poster', 'poster.jpg', '--vtt', 'captions.vtt',
  '--label', 'الفيديو الأول', '--duration', '2:45',
  ...extra,
];

test('a 404 refuses and leaves the map untouched', async () => {
  const root = fixture();
  const server = await serve((req, res) => { res.statusCode = 404; res.end('Not Found'); });
  const { port } = server.address();
  try {
    const { code, out } = await run(root, baseArgs(port));
    assert.notEqual(code, 0);
    assert.match(out, /answers 404/);
    assert.deepEqual(map(root), { videos: {} });
    assert.equal(fs.existsSync(path.join(root, 'static/media/demo/ch01--index-poster.jpg')), false);
  } finally {
    server.close();
  }
});

test('a body that does not match --bytes refuses', async () => {
  const root = fixture();
  const server = await serve((req, res) => { res.end(BODY.subarray(0, 100)); });
  const { port } = server.address();
  try {
    const { code, out } = await run(root, baseArgs(port));
    assert.notEqual(code, 0);
    assert.match(out, /served 100 bytes/);
    assert.deepEqual(map(root), { videos: {} });
  } finally {
    server.close();
  }
});

test('a different hash refuses', async () => {
  const root = fixture();
  const server = await serve((req, res) => { res.end(BODY); });
  const { port } = server.address();
  try {
    const args = baseArgs(port).map((a, i, all) => (all[i - 1] === '--sha' ? 'f'.repeat(64) : a));
    const { code, out } = await run(root, args);
    assert.notEqual(code, 0);
    assert.match(out, /hashes to/);
    assert.deepEqual(map(root), { videos: {} });
  } finally {
    server.close();
  }
});

test('--src-url without --bytes or --sha refuses before fetching', async () => {
  const root = fixture();
  const args = baseArgs(1).filter((a, i, all) => all[i - 1] !== '--sha' && a !== '--sha');
  const { code, out } = await run(root, args);
  assert.notEqual(code, 0);
  assert.match(out, /needs --bytes and --sha/);
  assert.deepEqual(map(root), { videos: {} });
});

test('an asset that serves what was declared is recorded', async () => {
  const root = fixture();
  const server = await serve((req, res) => { res.end(BODY); });
  const { port } = server.address();
  try {
    const { code, out } = await run(root, baseArgs(port));
    assert.equal(code, 0, out);
    assert.match(out, /verified .*200/);
    const entry = map(root).videos['/book/demo/ch01/index/'];
    assert.equal(entry.bytes, BODY.length);
    assert.equal(entry.sha256, SHA);
    assert.equal(entry.src, `http://127.0.0.1:${port}/lesson.mp4`);
    assert.equal(entry.poster, '/media/demo/ch01--index-poster.jpg');
  } finally {
    server.close();
  }
});
