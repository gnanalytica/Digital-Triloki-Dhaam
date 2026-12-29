import assert from 'node:assert/strict';
import { test } from 'node:test';
import { HINDI_SESSIONS_2027, hindiCurriculumFor, hindiCurriculumHref, isSampleCurriculum } from '../src/lib/hindi-sessions.ts';

test('the 2027 Hindi sessions include all supplied dates and translated proposed topics', () => {
  assert.deepEqual(HINDI_SESSIONS_2027.map((session) => session.date), [
    '2027-01-10', '2027-02-14', '2027-03-14', '2027-04-18', '2027-05-23',
    '2027-06-27', '2027-07-18', '2027-09-19', '2027-10-17', '2027-11-21', '2027-12-19',
  ]);
  for (const session of HINDI_SESSIONS_2027) {
    assert.equal(new Date(`${session.date}T00:00:00Z`).getUTCDay(), 0);
    for (const lang of ['nl', 'en', 'hi']) assert.ok(session.topic[lang]);
  }
});

test('lesson curricula match the exact date and identify unreplaced samples', () => {
  const date = '2027-01-10';
  const sample = {
    title: 'Hindi_Lesson_2027-01-10',
    href: hindiCurriculumHref(date),
    contentHash: 'fd14f51471fa77256fcd1efbe1997201f7208d8a568b9aab49670c8f19b5d7cc',
  };
  assert.equal(hindiCurriculumFor(date, [sample]), sample);
  assert.equal(hindiCurriculumFor('2027-02-14', [sample]), undefined);
  assert.equal(isSampleCurriculum(sample), true);
  assert.equal(isSampleCurriculum({ ...sample, contentHash: 'replaced' }), false);
});

test('each available curriculum gets its date-specific link', () => {
  const files = HINDI_SESSIONS_2027.map(({ date }) => ({
    title: `Hindi_Lesson_${date}`,
    href: hindiCurriculumHref(date),
    contentHash: 'fd14f51471fa77256fcd1efbe1997201f7208d8a568b9aab49670c8f19b5d7cc',
  }));
  for (const { date } of HINDI_SESSIONS_2027) {
    assert.equal(hindiCurriculumFor(date, files)?.href, hindiCurriculumHref(date));
  }

  const date = '2027-01-10';
  const replacement = { title: `Hindi_Lesson_${date}`, href: hindiCurriculumHref(date), contentHash: 'replaced' };
  assert.equal(hindiCurriculumFor(date, [replacement]), replacement);
  assert.equal(hindiCurriculumFor('2027-02-14', [replacement]), undefined);
});
