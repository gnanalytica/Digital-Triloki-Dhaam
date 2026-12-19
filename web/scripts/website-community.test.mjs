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
  assert.throws(() => getWebsiteVolunteers(root), /local JPG, PNG or WebP/);
  write('volunteers', 'volunteers.json', { items: [{ ...volunteer, photo: 'missing.jpg' }] });
  assert.throws(() => getWebsiteVolunteers(root), { code: 'ENOENT' });
  write('puja-inventory', 'inventory.json', { items: [{ ...item, price: -1 }] });
  assert.throws(() => getWebsitePujaItems(root), /invalid price/);
  write('puja-inventory', 'inventory.json', { items: [item, item] });
  assert.throws(() => getWebsitePujaItems(root), /duplicate id/);
});

test('loads supplied people and core team with optimized photos', async () => {
  const { getWebsitePeople, getWebsiteCoreTeam } = await import('../src/lib/website-community.ts');
  const root = path.resolve(import.meta.dirname, '../public/website');
  const people = getWebsitePeople(root), team = getWebsiteCoreTeam(root);
  assert.equal(people.length, 4);
  assert.ok(people.some(person => person.name === 'Pandit Harry Narain' && person.photo.endsWith('.webp')));
  assert.equal(team.length, 4);
  assert.ok(team.every(person => person.photo.endsWith('.webp') && person.description.nl && person.description.en && person.description.hi));
  assert.deepEqual(getWebsiteVolunteers(root), []);
});

test('catalogue previews omit sample prices and stock claims', async () => {
  const { getWebsitePujaPreviews } = await import('../src/lib/website-community.ts');
  const previews = getWebsitePujaPreviews(path.resolve(import.meta.dirname, '../public/website'));
  assert.equal(previews.length, 2);
  assert.ok(previews.every(item => !('price' in item) && !('available' in item) && item.image));
});
