import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { annualProgramme, programmeFlyer, programmePhotos } from '../src/lib/annual-programme.ts';
import { HINDI_SESSIONS_2027 } from '../src/lib/hindi-sessions.ts';
import { galleryPhotoLabel } from '../src/lib/media-labels.ts';
import { getWebsiteFiles } from '../src/lib/website-files.ts';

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

test('programme matches the existing New Year flyer by event ID and date', () => {
  const flyers = getWebsiteFiles(fileURLToPath(new URL('../public/website', import.meta.url))).flyers;
  const festival = { kind: 'festival', id: 'new-year-hawan', date: '2027-01-01' };
  const file = flyers.find(file => file.title === 'new-year-hawan-2027-01-01');
  assert.ok(file);
  assert.deepEqual(programmeFlyer(festival, flyers), { href: `${file.href}?v=${file.contentHash}`, placeholder: false });
  assert.match(readFileSync(new URL('../public/assets/flyer-details-pending.svg', import.meta.url), 'utf8'), /Details will be<\/text>[\s\S]*available soon<\/text>/);
});

test('new and replaced uploads are matched automatically while unrelated dates and events use the placeholder', () => {
  const root = mkdtempSync(path.join(os.tmpdir(), 'programme-flyers-'));
  try {
    const folder = path.join(root, 'flyers');
    mkdirSync(folder);
    const festival = { kind: 'festival', id: 'holi', date: '2027-03-22' };
    const lesson = { kind: 'lesson', id: 'hindi-2027-03-22', date: '2027-03-22' };
    const placeholder = { href: '/assets/flyer-details-pending.svg', placeholder: true };
    assert.deepEqual(programmeFlyer(festival, getWebsiteFiles(root).flyers), placeholder);

    const image = path.join(folder, 'holi-2027-03-22.jpeg');
    writeFileSync(image, 'first image');
    writeFileSync(path.join(folder, 'hindi-2027-03-22.JPG'), 'lesson image');
    let flyers = getWebsiteFiles(root).flyers;
    const original = programmeFlyer(festival, flyers);
    assert.match(original.href, /^\/website\/flyers\/holi-2027-03-22\.jpeg\?v=[a-f0-9]{64}$/);
    assert.equal(original.placeholder, false);
    assert.match(programmeFlyer(lesson, flyers).href, /hindi-2027-03-22\.JPG\?v=/);
    assert.deepEqual(programmeFlyer({ ...festival, id: 'another-event' }, flyers), placeholder);
    assert.deepEqual(programmeFlyer({ ...festival, date: '2028-03-22' }, flyers), placeholder);

    writeFileSync(image, 'replacement image');
    flyers = getWebsiteFiles(root).flyers;
    assert.notEqual(programmeFlyer(festival, flyers).href, original.href);
    writeFileSync(path.join(folder, 'holi-2027-03-22.jpg'), 'preferred image');
    assert.match(programmeFlyer(festival, getWebsiteFiles(root).flyers).href, /holi-2027-03-22\.jpg\?v=/);
    writeFileSync(path.join(folder, 'shravan-somvaar-2027-07-26.jpg'), 'recurring event');
    assert.match(programmeFlyer({ kind: 'festival', id: 'shravan-somvaar-2027-07-26', date: '2027-07-26' }, getWebsiteFiles(root).flyers).href, /shravan-somvaar-2027-07-26\.jpg\?v=/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('event gallery photos are grouped by event and occurrence without mixing years or uncategorized photos', () => {
  const root = mkdtempSync(path.join(os.tmpdir(), 'programme-gallery-'));
  try {
    const folder = path.join(root, 'gallery');
    mkdirSync(folder);
    for (const name of [
      'holi-2027-03-22--Group photo.jpg', 'holi-2027-03-22--Puja.png',
      'holi-2026-03-22--Earlier.jpg', 'another-event-2027-03-22--Other.jpg',
      'holi-2027-03-22--.jpg', 'Holi photo.jpg', 'hindi-2027-03-22--Lesson.jpeg',
      'shravan-somvaar-2027-07-26--Shiv Puja.jpg',
    ]) writeFileSync(path.join(folder, name), '');
    const gallery = getWebsiteFiles(root).gallery;
    const festival = { kind: 'festival', id: 'holi', date: '2027-03-22' };
    assert.deepEqual(programmePhotos(festival, gallery).map(file => file.title), [
      'holi-2027-03-22--Group photo', 'holi-2027-03-22--Puja',
    ]);
    assert.equal(programmePhotos({ ...festival, date: '2028-03-22' }, gallery).length, 0);
    assert.deepEqual(programmePhotos({ kind: 'lesson', id: 'hindi-2027-03-22', date: '2027-03-22' }, gallery).map(file => file.title), ['hindi-2027-03-22--Lesson']);
    assert.deepEqual(programmePhotos({ kind: 'festival', id: 'shravan-somvaar-2027-07-26', date: '2027-07-26' }, gallery).map(file => file.title), ['shravan-somvaar-2027-07-26--Shiv Puja']);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('dated 2026 lesson and celebration photos retain captions without the event prefix', () => {
  const gallery = getWebsiteFiles(fileURLToPath(new URL('../public/website', import.meta.url))).gallery;
  const photos = programmePhotos({ kind: 'lesson', id: 'hindi-2026-12-13', date: '2026-12-13' }, gallery);
  for (const caption of ['Geeta Lesson Video', 'Kids Chanting Shlokas', 'Krishna Delivering Gita to Arjun', 'Reciting Shlokas Together', 'Teaching Gita Lessons to Kids']) {
    const file = photos.find(photo => photo.title === `hindi-2026-12-13--${caption}`);
    assert.ok(file, `missing ${caption}`);
    for (const lang of ['nl', 'en', 'hi']) {
      assert.equal(galleryPhotoLabel(file.title, lang), galleryPhotoLabel(caption, lang));
    }
  }
  const celebration = programmePhotos({ kind: 'festival', id: 'geeta-jayanti', date: '2026-12-20' }, gallery);
  for (const caption of ['Celebrating Geeta Jayanti', 'Gita Jayanti Nritya performance', 'New website launch - Ceremony']) {
    const file = celebration.find(photo => photo.title === `geeta-jayanti-2026-12-20--${caption}`);
    assert.ok(file, `missing ${caption}`);
    for (const lang of ['nl', 'en', 'hi']) {
      assert.equal(galleryPhotoLabel(file.title, lang), galleryPhotoLabel(caption, lang));
    }
  }
});
