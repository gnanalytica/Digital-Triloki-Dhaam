import assert from 'node:assert/strict';
import { test } from 'node:test';
import { LAUNCH_SECONDS, launchSecondsRemaining } from '../src/lib/launch.ts';
import { createHash } from 'node:crypto';
import { launchSession, validLaunchCode, validLaunchSession } from '../src/lib/launch-auth.ts';
import { parseLaunchState } from '../src/lib/launch-store.ts';

test('launch waits ten seconds and only finishes at the deadline', () => {
  const start = 1_000_000;
  const deadline = start + LAUNCH_SECONDS * 1000;
  assert.equal(launchSecondsRemaining(deadline, start), 10);
  assert.equal(launchSecondsRemaining(deadline, start + 999), 10);
  assert.equal(launchSecondsRemaining(deadline, start + 1000), 9);
  assert.equal(launchSecondsRemaining(deadline, deadline - 1), 1);
  assert.equal(launchSecondsRemaining(deadline, deadline), 0);
});

test('sleeping tabs and clock changes cannot produce negative or excessive counts', () => {
  assert.equal(launchSecondsRemaining(10_000, 30_000), 0);
  assert.equal(launchSecondsRemaining(10_000, -1000), 10);
});

test('only the private launch code and unexpired authentic sessions authorise controls', () => {
  const hash = createHash('sha256').update('TEST-CODE').digest('hex');
  assert.equal(validLaunchCode(' test-code ', hash), true);
  assert.equal(validLaunchCode('wrong', hash), false);
  assert.equal(validLaunchCode(null, hash), false);
  assert.equal(validLaunchCode('TEST-CODE', undefined), false);
  const now = 1_800_000_000_000;
  const session = launchSession('test-secret', now);
  assert.equal(validLaunchSession(session, 'test-secret', now), true);
  assert.equal(validLaunchSession(session, 'wrong-secret', now), false);
  assert.equal(validLaunchSession(session, 'test-secret', now + 7_200_000), false);
  assert.equal(validLaunchSession(session.replace(/.$/, session.endsWith('0') ? '1' : '0'), 'test-secret', now), false);
});

test('invalid shared launch data cannot silently open the website', () => {
  assert.deepEqual(parseLaunchState({ enabled: true, opensAt: null }), { enabled: true, opensAt: null });
  assert.deepEqual(parseLaunchState({ enabled: true, opensAt: 1_800_000_000_000 }), { enabled: true, opensAt: 1_800_000_000_000 });
  for (const invalid of [null, {}, { enabled: 'true', opensAt: null }, { enabled: true, opensAt: 'tomorrow' }, { enabled: true, opensAt: -1 }]) assert.throws(() => parseLaunchState(invalid));
});
