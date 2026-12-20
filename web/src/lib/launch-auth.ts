import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

const SESSION_MS = 2 * 60 * 60 * 1000;
export const LAUNCH_COOKIE = 'mandir-launch-organiser';

export function validLaunchCode(code: unknown, expectedHash: string | undefined): boolean {
  if (typeof code !== 'string' || code.length > 128 || !expectedHash || !/^[a-f0-9]{64}$/.test(expectedHash)) return false;
  const actual = createHash('sha256').update(code.trim().toUpperCase()).digest();
  return timingSafeEqual(actual, Buffer.from(expectedHash, 'hex'));
}

export function launchSession(secret: string, now: number): string {
  const expires = String(now + SESSION_MS);
  return `${expires}.${createHmac('sha256', secret).update(expires).digest('hex')}`;
}

export function validLaunchSession(value: string | undefined, secret: string | undefined, now: number): boolean {
  if (!value || !secret || !/^\d{13}\.[a-f0-9]{64}$/.test(value)) return false;
  const [expires, signature] = value.split('.');
  if (Number(expires) <= now || Number(expires) > now + SESSION_MS) return false;
  const expected = createHmac('sha256', secret).update(expires).digest();
  return timingSafeEqual(Buffer.from(signature, 'hex'), expected);
}
