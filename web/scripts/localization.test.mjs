import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { stripTypeScriptTypes } from 'node:module';
import { galleryPhotoLabel, mediaLabel } from '../src/lib/media-labels.ts';
import { SANATAN_PROGRAMMES } from '../src/lib/sanatan-programmes.ts';

const strings = JSON.parse(readFileSync(new URL('../src/data/strings.json', import.meta.url), 'utf8'));
const source = readFileSync(new URL('../src/lib/i18n.ts', import.meta.url), 'utf8');
const executable = stripTypeScriptTypes(source.replace("import strings from '@/data/strings.json';", 'const strings = __strings;').replaceAll('export ', ''));
const context = { __strings: strings, exports: {}, Intl, Date };
vm.runInNewContext(executable + '\nexports.tr = tr; exports.keys = Object.keys(S); exports.dictionary = S;', context);
const { tr, keys, dictionary } = context.exports;

test('festival hours follow Hindi word order and preserve other locales and open-ended times', () => {
  assert.equal(tr('hi').hours({ time: '18:00' }), '18:00 बजे से');
  assert.equal(tr('hi').hours({ time: '18:00', until: '21:30' }), '18:00 – 21:30 बजे');
  assert.equal(tr('nl').hours({ time: '18:00' }), 'vanaf 18:00');
  assert.equal(tr('en').hours({ time: '18:00' }), 'from 18:00');
  assert.equal(tr('nl').hours({ time: '18:00', until: '21:30' }), '18:00 – 21:30');
});
test('language dictionaries preserve substitution tokens and protected programme names', () => {
  for (const key of keys) {
    for (const lang of ['nl', 'en', 'hi']) assert.ok(typeof dictionary[key][lang] === 'string' && dictionary[key][lang].length, `${lang}: missing ${key}`);
    const english = tr('en').t(key);
    const tokens = value => (value.match(/\{[a-zA-Z_]+\}/g) ?? []).sort();
    for (const lang of ['nl', 'hi']) {
      const translated = tr(lang).t(key);
      assert.notEqual(translated, key, `${lang}: missing ${key}`);
      assert.deepEqual(tokens(translated), tokens(english), `${lang}: tokens in ${key}`);
    }
  }
  for (const lang of ['nl', 'en']) assert.equal(tr(lang).t('sangam_title'), 'Sangam');
  assert.equal(tr('hi').t('sangam_title'), 'संगम');
  for (const lang of ['nl', 'hi']) assert.equal(tr(lang).t('moon_names').split('|').length, 8);
});
test('known gallery and document labels are localized without changing unknown filenames', () => {
  assert.equal(mediaLabel('hindi_alphabets', 'hi'), 'हिंदी वर्णमाला');
  assert.equal(mediaLabel('Teaching Gita Lessons to Kids', 'nl'), 'Gitales voor kinderen');
  assert.equal(mediaLabel('Cursusdag 3', 'hi'), 'Hindu Basics — पाठ 3');
  assert.equal(mediaLabel('Cursus Hindoe-basics', 'nl'), 'Hindu Basics — maart 2024');
  assert.equal(mediaLabel('New_Document', 'nl'), 'New Document');
  assert.equal(galleryPhotoLabel('holi-2027-03-22--Teaching Gita Lessons to Kids', 'nl'), 'Gitales voor kinderen');
  assert.equal(galleryPhotoLabel('New_Document', 'nl'), 'New Document');
});

test('proposed programmes have complete content in all three languages', () => {
  assert.equal(SANATAN_PROGRAMMES.length, 3);
  assert.equal(new Set(SANATAN_PROGRAMMES.map(programme => programme.id)).size, 3);
  for (const programme of SANATAN_PROGRAMMES) {
    assert.ok(programme.topics.length > 0);
    for (const text of [programme.name, programme.age, programme.description, ...programme.topics]) {
      for (const lang of ['nl', 'en', 'hi']) assert.ok(text[lang]?.trim(), `${programme.id}: missing ${lang} translation`);
    }
  }
});
