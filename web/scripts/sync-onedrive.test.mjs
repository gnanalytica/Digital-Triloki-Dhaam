import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, rmdirSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

const script = fileURLToPath(new URL('./sync-onedrive.sh', import.meta.url));
const folders = ['gallery', 'flyers', 'hindi-lessons', 'hindu-basics', 'hindi-curriculum', 'hindi-basics-books', 'hindu-dharma-books', 'donations'];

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

function sync({ root, source, destination }) {
  return spawnSync('bash', [script], {
    encoding: 'utf8',
    env: { ...process.env, SOURCE_ROOT: source, DESTINATION_ROOT: destination, RCLONE_CONFIG: path.join(root, 'rclone.conf') },
  });
}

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
  writeFileSync(path.join(f.source, 'hindi-curriculum', 'unsupported.jpg'), 'unsupported');
  writeFileSync(path.join(f.destination, 'flyers', 'Old.jpg'), 'old');
  writeFileSync(path.join(f.destination, 'flyers', 'notes.txt'), 'keep');

  const result = sync(f);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(readFileSync(path.join(f.destination, 'flyers', 'New Flyer.JPG'), 'utf8'), 'new flyer');
  assert.equal(readFileSync(path.join(f.destination, 'hindi-curriculum', 'Curriculum.PDF'), 'utf8'), 'curriculum');
  assert.equal(readFileSync(path.join(f.destination, 'donations', 'donation-qr.png'), 'utf8'), 'qr');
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
  assert.equal(readFileSync(path.join(f.destination, 'gallery', 'Keep.jpg'), 'utf8'), 'keep');
});
