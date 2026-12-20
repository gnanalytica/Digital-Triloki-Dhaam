import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { createHash } from 'node:crypto';
import vm from 'node:vm';
import { LAUNCH_COOKIE, launchSession, validLaunchCode, validLaunchSession } from '../src/lib/launch-auth.ts';

test('launch API requires same-origin authentication and confirmation; rehearsal never releases the public gate', async () => {
  let started = 0;
  const secret = 'fixture-session-secret';
  const context = {
    exports: {}, Date, Map, Number,
    process: { env: { LAUNCH_CODE_HASH: createHash('sha256').update('TEST-CODE').digest('hex'), LAUNCH_SESSION_SECRET: secret } },
    LAUNCH_COOKIE, launchSession, validLaunchCode, validLaunchSession,
    getLaunchState: async () => ({ enabled: true, opensAt: null }),
    startSharedLaunch: async () => { started++; return { enabled: true, opensAt: Date.now() + 10_000 }; },
    NextResponse: { json: (body, options) => ({ body, status: options?.status ?? 200, cookies: { set: (...args) => { context.cookie = args; } } }) },
  };
  const source = readFileSync(new URL('../src/app/api/launch/route.ts', import.meta.url), 'utf8');
  vm.runInNewContext(stripTypeScriptTypes(source.replace(/^import .*;$/gm, '').replaceAll('export ', '')) + '\nexports.POST = POST;', context);
  const request = (body, session, origin = 'https://temple.test') => ({
    headers: new Headers({ origin }), nextUrl: new URL('https://temple.test/api/launch'),
    cookies: { get: () => session ? { value: session } : undefined }, json: async () => body,
  });
  const post = context.exports.POST;
  assert.equal((await post(request({ action: 'launch', confirm: true }))).status, 401);
  assert.equal((await post(request({ action: 'authorise', code: 'wrong' }))).status, 401);
  assert.equal((await post(request({ action: 'authorise', code: 'TEST-CODE' }, undefined, 'https://other.test'))).status, 403);
  assert.equal((await post(request({ action: 'authorise', code: 'TEST-CODE' }))).status, 200);
  const [, session, cookieOptions] = context.cookie;
  assert.equal(cookieOptions.httpOnly, true); assert.equal(cookieOptions.secure, true); assert.equal(cookieOptions.sameSite, 'strict');
  assert.equal((await post(request({ action: 'rehearse' }, session))).status, 200);
  assert.equal(started, 0);
  assert.equal((await post(request({ action: 'launch' }, session))).status, 400);
  assert.equal(started, 0);
  assert.equal((await post(request({ action: 'launch', confirm: true }, session))).status, 200);
  assert.equal(started, 1);
});
