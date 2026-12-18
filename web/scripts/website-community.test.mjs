import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { getWebsitePujaItems, getWebsiteVolunteers } from '../src/lib/website-community.ts';

const translation = { nl: 'Voorbeeld', en: 'Example', hi: 'उदाहरण' };
const volunteer = { name: 'Volunteer', description: translation, photo: 'Photo 1.jpg' };
const item = { id: 'diya', name: translation, description: translation, image: 'Diya.png', price: 2.5, currency: 'EUR', available: false };

function fixture(t) {
  const root = mkdtempSync(path.join(os.tmpdir(), 'mandir-community-test-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  for (const folder of ['volunteers', 'puja-inventory']) mkdirSync(path.join(root, folder));
  writeFileSync(path.join(root, 'volunteers', volunteer.photo), 'photo');
  writeFileSync(path.join(root, 'puja-inventory', item.image), 'image');
  const write = (folder, filename, data) => writeFileSync(path.join(root, folder, filename), JSON.stringify(data));
  return { root, write };
}

test('reads multilingual volunteers and unavailable inventory', (t) => {
  const { root, write } = fixture(t);
  write('volunteers', 'volunteers.json', { items: [volunteer] });
  write('puja-inventory', 'inventory.json', { items: [item] });
  assert.deepEqual(getWebsiteVolunteers(root), [{ ...volunteer, photo: '/website/volunteers/Photo%201.jpg' }]);
  assert.deepEqual(getWebsitePujaItems(root), [{ ...item, image: '/website/puja-inventory/Diya.png' }]);
});

test('does not publish missing files or marked example data', (t) => {
  const { root, write } = fixture(t);
  assert.deepEqual(getWebsiteVolunteers(root), []);
  assert.deepEqual(getWebsitePujaItems(root), []);
  write('volunteers', 'volunteers.json', { _example: true, items: [volunteer] });
  write('puja-inventory', 'inventory.json', { _example: true, items: [item] });
  assert.deepEqual(getWebsiteVolunteers(root), []);
  assert.deepEqual(getWebsitePujaItems(root), []);
});

test('rejects invalid entries and unsafe or missing images', (t) => {
  const { root, write } = fixture(t);
  write('volunteers', 'volunteers.json', { items: [{ ...volunteer, photo: '../Photo 1.jpg' }] });
  assert.throws(() => getWebsiteVolunteers(root), /local JPG or PNG/);
  write('volunteers', 'volunteers.json', { items: [{ ...volunteer, photo: 'missing.jpg' }] });
  assert.throws(() => getWebsiteVolunteers(root), { code: 'ENOENT' });
  write('puja-inventory', 'inventory.json', { items: [{ ...item, price: -1 }] });
  assert.throws(() => getWebsitePujaItems(root), /invalid price/);
  write('puja-inventory', 'inventory.json', { items: [item, item] });
  assert.throws(() => getWebsitePujaItems(root), /duplicate id/);
});
