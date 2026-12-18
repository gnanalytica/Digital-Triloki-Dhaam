import { lstatSync, readFileSync } from 'node:fs';
import path from 'node:path';

export type WebsiteDonation = { holder: string; iban: string; ibanRaw: string; qrImage: string };

function validIban(iban: string): boolean {
  if (!/^[A-Z]{2}[0-9]{2}[A-Z0-9]{11,30}$/.test(iban)) return false;
  const rearranged = iban.slice(4) + iban.slice(0, 4);
  let remainder = 0;
  for (const char of rearranged) {
    const digits = /[A-Z]/.test(char) ? String(char.charCodeAt(0) - 55) : char;
    for (const digit of digits) remainder = (remainder * 10 + Number(digit)) % 97;
  }
  return remainder === 1;
}

export function getWebsiteDonation(
  fallback: Omit<WebsiteDonation, 'qrImage'>,
  root = path.join(process.cwd(), 'public', 'website', 'donations'),
): WebsiteDonation | null {
  function defaultQr(): WebsiteDonation | null {
    try {
      if (!lstatSync(path.join(root, 'donation-qr.png')).isFile()) throw new Error('Donation QR image is not a regular file');
      return { holder: fallback.holder, iban: fallback.iban, ibanRaw: fallback.ibanRaw, qrImage: '/website/donations/donation-qr.png' };
    } catch (error) {
      if (typeof error === 'object' && error !== null && 'code' in error && error.code === 'ENOENT') return null;
      throw error;
    }
  }
  let contents: string;
  try {
    contents = readFileSync(path.join(root, 'donations.json'), 'utf8');
  } catch (error) {
    if (typeof error === 'object' && error !== null && 'code' in error && error.code === 'ENOENT') {
      return defaultQr();
    }
    throw error;
  }
  const data: unknown = JSON.parse(contents);
  if (!data || typeof data !== 'object') throw new Error('Invalid donations.json: expected an object');
  if ('_example' in data && data._example === true) {
    console.warn('Example donations.json is ignored; using the default account and QR if available');
    return defaultQr();
  }
  if (!('accountHolder' in data) || typeof data.accountHolder !== 'string' || !data.accountHolder.trim() ||
      !('iban' in data) || typeof data.iban !== 'string' ||
      !('qrImage' in data) || typeof data.qrImage !== 'string') {
    throw new Error('Invalid donations.json: accountHolder, iban and qrImage are required');
  }
  const ibanRaw = data.iban.replace(/\s/g, '').toUpperCase();
  if (!validIban(ibanRaw)) throw new Error('Invalid donations.json: IBAN checksum failed');
  const filename = data.qrImage;
  if (!filename || filename.startsWith('.') || path.basename(filename) !== filename || filename.includes('\\') ||
      !['.png', '.jpg', '.jpeg'].includes(path.extname(filename).toLowerCase())) {
    throw new Error('Invalid donations.json: qrImage must be a local PNG or JPG filename');
  }
  if (!lstatSync(path.join(root, filename)).isFile()) throw new Error('Invalid donations.json: QR image is not a regular file');
  return {
    holder: data.accountHolder.trim(),
    iban: ibanRaw.replace(/(.{4})/g, '$1 ').trim(),
    ibanRaw,
    qrImage: `/website/donations/${encodeURIComponent(filename)}`,
  };
}
