import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, rmdirSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

const script = fileURLToPath(new URL('./sync-onedrive.sh', import.meta.url));
const folders = ['gallery', 'flyers', 'hindi-lessons', 'hindu-basics', 'hindi-curriculum', 'hindi-basics-books', 'hindu-dharma-books', 'donations', 'volunteers', 'puja-inventory'];

function fixture(t) {
  const root = mkdtempSync(path.join(os.tmpdir(), 'mandir-onedrive-test-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const source = path.join(root, 'source');
  const destination = path.join(root, 'destination');
  for (const folder of folders) {
    mkdirSync(path.join(source, folder), { recursive: true });
    mkdirSync(path.join(destination, folder), { recursive: true });
    writeFileSync(path.join(destination, folder, '.gitkeep'), '');
  }
  return { root, source, destination };
}

function sync({ root, source, destination }, rclone = 'rclone') {
  return spawnSync('bash', [script], {
    encoding: 'utf8',
    env: { ...process.env, SOURCE_ROOT: source, DESTINATION_ROOT: destination, RCLONE_CONFIG: path.join(root, 'rclone.conf'), RCLONE_BIN: rclone, TEST_LOG: path.join(root, 'calls.log') },
  });
}

test('preflights and configures volunteer and inventory mirrors', (t) => {
  const f = fixture(t);
  const stub = path.join(f.root, 'rclone-stub');
  writeFileSync(stub, '#!/usr/bin/env bash\nprintf "%s\\n" "$*" >> "$TEST_LOG"\n', { mode: 0o755 });
  const result = sync(f, stub);
  assert.equal(result.status, 0, result.stderr);
  const calls = readFileSync(path.join(f.root, 'calls.log'), 'utf8').trim().split('\n');
  assert.equal(calls.filter((line) => line.startsWith('lsf ')).length, folders.length);
  assert.ok(calls.slice(0, folders.length).every((line) => line.startsWith('lsf ')));
  assert.ok(calls.some((line) => line.startsWith(`sync ${f.source}/volunteers `) && line.includes('+ /volunteers.json')));
  assert.ok(calls.some((line) => line.startsWith(`sync ${f.source}/puja-inventory `) && line.includes('+ /inventory.json')));
});

test('syncs supported top-level files and removes only eligible deleted files', (t) => {
  const f = fixture(t);
  writeFileSync(path.join(f.source, 'flyers', 'New Flyer.JPG'), 'new flyer');
  writeFileSync(path.join(f.source, 'gallery', 'Photo.png'), 'photo');
  writeFileSync(path.join(f.source, 'gallery', '.hidden.jpg'), 'hidden');
  mkdirSync(path.join(f.source, 'gallery', 'nested'));
  writeFileSync(path.join(f.source, 'gallery', 'nested', 'photo.jpg'), 'nested');
  writeFileSync(path.join(f.source, 'hindi-curriculum', 'Curriculum.PDF'), 'curriculum');
  writeFileSync(path.join(f.source, 'donations', 'donations.json'), '{}');
  writeFileSync(path.join(f.source, 'donations', 'donation-qr.png'), 'qr');
  writeFileSync(path.join(f.source, 'volunteers', 'volunteers.json'), '{"items":[]}');
  writeFileSync(path.join(f.source, 'volunteers', 'Portrait.JPG'), 'portrait');
  writeFileSync(path.join(f.source, 'volunteers', 'private.json'), 'do not sync');
  writeFileSync(path.join(f.source, 'puja-inventory', 'inventory.json'), '{"items":[]}');
  writeFileSync(path.join(f.source, 'puja-inventory', 'Diya.png'), 'diya');
  writeFileSync(path.join(f.destination, 'puja-inventory', 'Old.jpg'), 'old');
  writeFileSync(path.join(f.source, 'hindi-curriculum', 'unsupported.jpg'), 'unsupported');
  writeFileSync(path.join(f.destination, 'flyers', 'Old.jpg'), 'old');
  writeFileSync(path.join(f.destination, 'flyers', 'notes.txt'), 'keep');

  const result = sync(f);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(readFileSync(path.join(f.destination, 'flyers', 'New Flyer.JPG'), 'utf8'), 'new flyer');
  assert.equal(readFileSync(path.join(f.destination, 'hindi-curriculum', 'Curriculum.PDF'), 'utf8'), 'curriculum');
  assert.equal(readFileSync(path.join(f.destination, 'donations', 'donation-qr.png'), 'utf8'), 'qr');
  assert.equal(readFileSync(path.join(f.destination, 'volunteers', 'volunteers.json'), 'utf8'), '{"items":[]}');
  assert.equal(readFileSync(path.join(f.destination, 'volunteers', 'Portrait.JPG'), 'utf8'), 'portrait');
  assert.equal(existsSync(path.join(f.destination, 'volunteers', 'private.json')), false);
  assert.equal(readFileSync(path.join(f.destination, 'puja-inventory', 'inventory.json'), 'utf8'), '{"items":[]}');
  assert.equal(readFileSync(path.join(f.destination, 'puja-inventory', 'Diya.png'), 'utf8'), 'diya');
  assert.equal(existsSync(path.join(f.destination, 'puja-inventory', 'Old.jpg')), false);
  assert.equal(existsSync(path.join(f.destination, 'flyers', 'Old.jpg')), false);
  assert.equal(existsSync(path.join(f.destination, 'gallery', '.hidden.jpg')), false);
  assert.equal(existsSync(path.join(f.destination, 'gallery', 'nested', 'photo.jpg')), false);
  assert.equal(existsSync(path.join(f.destination, 'hindi-curriculum', 'unsupported.jpg')), false);
  assert.equal(readFileSync(path.join(f.destination, 'flyers', 'notes.txt'), 'utf8'), 'keep');
  assert.ok(existsSync(path.join(f.destination, 'flyers', '.gitkeep')));
});

test('missing source folder fails before modifying any destination', (t) => {
  const f = fixture(t);
  writeFileSync(path.join(f.destination, 'gallery', 'Keep.jpg'), 'keep');
  rmdirSync(path.join(f.source, 'hindu-dharma-books'));

  const result = sync(f);
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /hindu-dharma-books/);
  assert.equal(readFileSync(path.join(f.destination, 'gallery', 'Keep.jpg'), 'utf8'), 'keep');
});
