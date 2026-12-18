import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, unlinkSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { getWebsiteDonation } from '../src/lib/website-donations.ts';

const fallback = { holder: 'Example holder', ibanRaw: 'NL91ABNA0417164300', iban: 'NL91 ABNA 0417 1643 00' };

function fixture(t) {
  const root = mkdtempSync(path.join(os.tmpdir(), 'mandir-donation-test-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  writeFileSync(path.join(root, 'donation-qr.png'), 'example image');
  const write = (data) => writeFileSync(path.join(root, 'donations.json'), JSON.stringify(data));
  const data = { accountHolder: fallback.holder, iban: fallback.ibanRaw, qrImage: 'donation-qr.png' };
  return { root, write, data };
}

test('reads donation details and QR image without separate approval', (t) => {
  const { root, write, data } = fixture(t);
  write(data);
  assert.deepEqual(getWebsiteDonation(fallback, root), {
    holder: fallback.holder,
    iban: 'NL91 ABNA 0417 1643 00',
    ibanRaw: fallback.ibanRaw,
    qrImage: '/website/donations/donation-qr.png',
  });
});

test('rejects invalid IBANs and unsafe or missing QR images', (t) => {
  const { root, write, data } = fixture(t);
  write({ ...data, iban: 'NL91ABNA0417164301' });
  assert.throws(() => getWebsiteDonation(fallback, root), /checksum/);
  write({ ...data, qrImage: '../donation-qr.png' });
  assert.throws(() => getWebsiteDonation(fallback, root), /local PNG or JPG/);
  write({ ...data, qrImage: 'missing.png' });
  assert.throws(() => getWebsiteDonation(fallback, root), { code: 'ENOENT' });
});

test('uses the default account for a manually uploaded QR and ignores example data', (t) => {
  const { root, write, data } = fixture(t);
  assert.deepEqual(getWebsiteDonation(fallback, root), { ...fallback, qrImage: '/website/donations/donation-qr.png' });
  write({ ...data, _example: true });
  assert.deepEqual(getWebsiteDonation(fallback, root), { ...fallback, qrImage: '/website/donations/donation-qr.png' });
  unlinkSync(path.join(root, 'donation-qr.png'));
  assert.equal(getWebsiteDonation(fallback, root), null);
});
