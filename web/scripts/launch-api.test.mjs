import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { createHash } from 'node:crypto';
import vm from 'node:vm';
import { validLaunchCode } from '../src/lib/launch-auth.ts';

test('one valid bell press starts the shared countdown; legacy controls and cookies cannot bypass the code', async () => {
  let started = 0;
  let opensAt = null;
  let unavailable = false;
  const context = {
    exports: {}, Date, Map, Number,
    process: { env: { LAUNCH_CODE_HASH: createHash('sha256').update('TEST-CODE').digest('hex') } },
    validLaunchCode,
    getLaunchState: async () => ({ enabled: true, opensAt }),
    startSharedLaunch: async () => {
      if (unavailable) throw new Error('Storage unavailable');
      started++; opensAt ??= Date.now() + 10_000;
      return { enabled: true, opensAt };
    },
    NextResponse: { json: (body, options) => ({ body, status: options?.status ?? 200 }) },
  };
  const source = readFileSync(new URL('../src/app/api/launch/route.ts', import.meta.url), 'utf8');
  vm.runInNewContext(stripTypeScriptTypes(source.replace(/^import .*;$/gm, '').replaceAll('export ', '')) + '\nexports.POST = POST; exports.GET = GET;', context);
  const request = (body, origin = 'https://temple.test') => ({
    headers: new Headers({ origin }), nextUrl: new URL('https://temple.test/api/launch'),
    cookies: { get: () => ({ value: 'old-organiser-session' }) }, json: async () => body,
  });
  const post = context.exports.POST;
  assert.equal((await post(request({ action: 'launch' }))).status, 401);
  assert.equal((await post(request({ action: 'launch', code: 'wrong' }))).status, 401);
  assert.equal((await post(request({ action: 'authorise', code: 'TEST-CODE' }))).status, 400);
  assert.equal((await post(request({ action: 'rehearse' }))).status, 400);
  assert.equal((await post(request(null))).status, 400);
  assert.equal((await post(request({ action: 'launch', code: 'TEST-CODE' }, 'https://other.test'))).status, 403);
  assert.equal(started, 0);
  const before = Date.now();
  const result = await post(request({ action: 'launch', code: ' test-code ' }));
  assert.equal(result.status, 200);
  assert.equal(started, 1);
  assert.ok(result.body.opensAt >= before + 10_000);
  assert.equal((await context.exports.GET()).body.opensAt, result.body.opensAt);
  const repeated = await post(request({ action: 'launch', code: 'TEST-CODE' }));
  assert.equal(repeated.body.opensAt, result.body.opensAt);
  unavailable = true;
  assert.equal((await post(request({ action: 'launch', code: 'TEST-CODE' }))).status, 503);
  for (let i = 0; i < 8; i++) assert.equal((await post(request({ action: 'launch', code: 'wrong' }))).status, 401);
  assert.equal((await post(request({ action: 'launch', code: 'wrong' }))).status, 429);
});
