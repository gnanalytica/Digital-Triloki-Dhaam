import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { annualProgramme } from '../src/lib/annual-programme.ts';
import { HINDI_SESSIONS_2027 } from '../src/lib/hindi-sessions.ts';

const site = JSON.parse(readFileSync(new URL('../src/data/site.json', import.meta.url), 'utf8'));
const hindi = site.courses.find(course => course.id === 'hindi');

test('annual programme includes every Hindi date alongside festivals, without inventing Hindu Basics dates', () => {
  const festivals = [
    { id: 'new-year', date: '2027-01-01', time: '18:00', name: { nl: 'Nieuwjaar' }, past: false },
    { id: 'festival', date: '2027-09-10', time: '18:00', name: { nl: 'Viering' }, past: false },
  ];
  const entries = annualProgramme(festivals, HINDI_SESSIONS_2027, hindi, 2027);
  const lessons = entries.filter(entry => entry.kind === 'lesson');
  assert.deepEqual(lessons.map(entry => entry.date), HINDI_SESSIONS_2027.map(session => session.date));
  assert.equal(entries.filter(entry => entry.kind === 'festival').length, festivals.length);
  assert.equal(new Set(entries.map(entry => entry.id)).size, entries.length);
  assert.deepEqual(entries.map(entry => entry.date), entries.map(entry => entry.date).sort());
  assert.ok(lessons.every(entry => entry.name === hindi.name && entry.time === '12:00 – 13:00'));
  for (const month of ['2027-05', '2027-06', '2027-11']) {
    assert.ok(entries.some(entry => entry.date.startsWith(month)), `missing lesson month: ${month}`);
  }
});

test('programme excludes another year and handles a missing Hindi course', () => {
  assert.deepEqual(annualProgramme([], HINDI_SESSIONS_2027, hindi, 2028), []);
  assert.deepEqual(annualProgramme([], HINDI_SESSIONS_2027, undefined, 2027), []);
});
