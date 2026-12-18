import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { getWebsiteFiles } from '../src/lib/website-files.ts';

const root = mkdtempSync(path.join(os.tmpdir(), 'mandir-website-files-'));
after(() => rmSync(root, { recursive: true, force: true }));

test('lists supported files with filename titles and encoded links', () => {
  mkdirSync(path.join(root, 'gallery'));
  mkdirSync(path.join(root, 'flyers'));
  mkdirSync(path.join(root, 'hindi-curriculum'));
  writeFileSync(path.join(root, 'gallery', 'Holi #1.JPG'), '');
  writeFileSync(path.join(root, 'gallery', '.hidden.jpg'), '');
  writeFileSync(path.join(root, 'gallery', 'notes.pdf'), '');
  mkdirSync(path.join(root, 'gallery', 'folder.jpg'));
  symlinkSync(path.join(root, 'gallery', 'Holi #1.JPG'), path.join(root, 'gallery', 'link.jpg'));
  writeFileSync(path.join(root, 'flyers', 'दीपावली.jpeg'), '');
  writeFileSync(path.join(root, 'hindi-curriculum', 'Lesson 2.PDF'), '');
  writeFileSync(path.join(root, 'hindi-curriculum', 'Lesson 10.pdf'), '');
  for (const folder of ['hindi-lessons', 'hindu-basics', 'hindi-basics-books', 'hindu-dharma-books']) {
    mkdirSync(path.join(root, folder));
    writeFileSync(path.join(root, folder, 'A book.pdf'), '');
  }

  const files = getWebsiteFiles(root);
  assert.deepEqual(files.gallery, [{ title: 'Holi #1', href: '/website/gallery/Holi%20%231.JPG' }]);
  assert.deepEqual(files.flyers, [{ title: 'दीपावली', href: `/website/flyers/${encodeURIComponent('दीपावली.jpeg')}` }]);
  assert.deepEqual(files['hindi-curriculum'].map((file) => file.title), ['Lesson 2', 'Lesson 10']);
  for (const folder of ['hindi-lessons', 'hindu-basics', 'hindi-basics-books', 'hindu-dharma-books']) {
    assert.deepEqual(files[folder], [{ title: 'A book', href: `/website/${folder}/A%20book.pdf` }]);
  }
});

test('surfaces filesystem errors other than a missing folder', () => {
  const notADirectory = path.join(root, 'not-a-directory');
  writeFileSync(notADirectory, '');
  assert.throws(() => getWebsiteFiles(notADirectory), { code: 'ENOTDIR' });
});

test('missing folders produce empty lists', () => {
  const files = getWebsiteFiles(path.join(root, 'missing'));
  assert.ok(Object.values(files).every((items) => items.length === 0));
});
