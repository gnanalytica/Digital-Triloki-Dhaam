import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parsePanchang, loadPanchang, validPanchangDate, panchangDateInRange, shiftPanchangDate, panchangTime, panchangNames } from '../src/lib/panchang.ts';
const fixture = () => JSON.parse(readFileSync(new URL('./fixtures/panchang-eindhoven.json', import.meta.url), 'utf8'));
const date = '2026-12-19';

test('validates real calendar dates and navigation across leap days, year boundaries and DST', () => {
  assert.equal(validPanchangDate('2026-02-30'), false);
  assert.equal(validPanchangDate('2026-13-01'), false);
  assert.equal(validPanchangDate('2026-1-01'), false);
  assert.equal(validPanchangDate('2028-02-29'), true);
  assert.equal(shiftPanchangDate('2026-12-31', 1), '2027-01-01');
  assert.equal(shiftPanchangDate('2028-03-01', -1), '2028-02-29');
  assert.equal(shiftPanchangDate('2027-03-28', 1), '2027-03-29');
  assert.equal(shiftPanchangDate('2027-10-31', -1), '2027-10-30');
  assert.equal(panchangDateInRange('2027-12-20', date), true);
  assert.equal(panchangDateInRange('2027-12-21', date), false);
});
test('normalizes the Eindhoven source response and preserves original names', () => {
  const data = parsePanchang(fixture(), date);
  assert.equal(data.tithi.name, 'Shukla Dashami');
  assert.equal(data.nakshatra.name, 'Revati');
  assert.equal(panchangTime(data.sunrise, 'en'), '08:39');
  assert.equal(panchangTime(data.sunset, 'nl'), '16:30');
  assert.deepEqual(panchangNames(data, 'hi'), { tithi: 'शुक्ल दशमी', nakshatra: 'रेवती' });
});
test('Amsterdam formatting handles DST and transitions after local midnight', () => {
  assert.equal(panchangTime('2027-03-28T00:30:00Z', 'en'), '01:30');
  assert.equal(panchangTime('2027-03-28T01:30:00Z', 'en'), '03:30');
  assert.equal(panchangTime('2027-10-31T00:30:00Z', 'en'), '02:30');
  assert.equal(panchangTime('2027-10-31T01:30:00Z', 'en'), '02:30');
  assert.equal(panchangTime('2026-12-20T02:38:00Z', 'en'), '03:38');
});
test('rejects stale dates, wrong coordinates, missing fields and inconsistent times', () => {
  const changes = [
    v => { v.meta.date = '2026-12-18'; },
    v => { v.meta.location.timezone = 'Asia/Kolkata'; },
    v => { v.panchang.location.lat = 28.6; },
    v => { delete v.panchang.sunrise; },
    v => { v.panchang.nakshatra.index = 0; },
    v => { v.panchang.tithi.ends_at = '17:39'; },
    v => { v.panchang.sunset = '2026-12-19T07:00:00+01:00'; },
    v => { v.panchang.rahu_kaal.start = '2026-12-19T01:00:00+01:00'; },
  ];
  for (const change of changes) { const value = fixture(); change(value); assert.throws(() => parsePanchang(value, date)); }
});
test('uses fixed city parameters and shared caching; provider failures do not produce invented data', async () => {
  const data = await loadPanchang(date, async (url, options) => {
    const query = new URL(url).searchParams;
    assert.equal(query.get('lat'), '51.4416'); assert.equal(query.get('lng'), '5.4697');
    assert.equal(query.get('tz'), 'Europe/Amsterdam'); assert.equal(query.get('date'), date);
    assert.equal(options.next.revalidate, 1800);
    return Response.json(fixture());
  });
  assert.equal(data.date, date);
  await assert.rejects(loadPanchang(date, async () => new Response('', { status: 503 })));
  await assert.rejects(loadPanchang(date, async () => { throw new Error('timeout'); }));
});
