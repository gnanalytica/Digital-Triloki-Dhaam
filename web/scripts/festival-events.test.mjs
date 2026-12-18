import assert from 'node:assert/strict';
import { test } from 'node:test';
import { festivalEventData, festivalMonths, festivalOccurrences } from '../src/lib/festival-events.ts';

test('monthly programme retains every occurrence and confirmed structured event', () => {
  const festivals = [
    { id: 'later', date: '2027-03-10', time: '10:00', name: { nl: 'Later' }, pending: true },
    { id: 'nights', date: '2027-01-31', time: '18:00', until: '21:00', nights: 2, name: { nl: 'Evening' } },
    { id: 'earlier', date: '2027-01-05', time: '09:00', name: { nl: 'Earlier' } },
  ];
  const occurrences = festivalOccurrences(festivals);
  const months = festivalMonths(occurrences);
  assert.deepEqual(months.map(({ month, events }) => [month, events.map((event) => event.date)]), [
    ['2027-01', ['2027-01-05', '2027-01-31']],
    ['2027-02', ['2027-02-01']],
    ['2027-03', ['2027-03-10']],
  ]);
  const site = { temple: { name: 'Mandir', street: 'Street', postal: '1234 AB Eindhoven' } };
  const structured = festivalEventData(occurrences, site, { L: (name) => name.nl });
  assert.deepEqual(structured.map((event) => event.startDate), [
    '2027-01-05T09:00:00+01:00',
    '2027-01-31T18:00:00+01:00',
    '2027-02-01T18:00:00+01:00',
  ]);
  assert.deepEqual(festivalMonths([]), []);
});
