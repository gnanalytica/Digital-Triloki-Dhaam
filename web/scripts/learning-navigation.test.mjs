import test from 'node:test';
import assert from 'node:assert/strict';
import { isLearningAnchor, sectionHref } from '../src/lib/pages.ts';

test('learning bookmarks resolve into the centre in every language', () => {
  for (const lang of ['nl', 'en', 'hi']) {
    for (const anchor of ['kennis', 'knowledge-corner', 'kids-corner', 'student-corner', 'hindi-schedule', 'blog-diwali', 'sanatan-programmes', 'hindu-youth-connect', 'young-adults-sanatan-connect', 'sanatan-dharma-adults']) {
      assert.equal(isLearningAnchor(anchor), true);
      assert.equal(sectionHref(lang, anchor), `/${lang}/learning#${anchor}`);
    }
  }
});
test('temple bookmarks resolve to the homepage sections or dedicated pages in every language', () => {
  const destinations = { wegwijs: '', 'getting-there': '', binnen: '', jaar: 'festivals', samen: 'community', people: '', 'core-team': 'community', volg: 'community', lessen: 'learning', puja: 'store', 'route-services': 'store', 'route-contact': 'store', contact: 'contact', doneren: 'donate' };
  for (const lang of ['nl', 'en', 'hi']) for (const [anchor, page] of Object.entries(destinations)) {
    assert.equal(sectionHref(lang, anchor), `/${lang}${page ? `/${page}` : ''}#${anchor}`);
  }
  assert.equal(sectionHref('en', 'main'), '/en#main');
});
