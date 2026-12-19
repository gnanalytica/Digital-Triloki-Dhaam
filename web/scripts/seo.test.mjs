import test from 'node:test';
import assert from 'node:assert/strict';
import { pageSeo, siteOrigin, isIndexable, SEO_PAGES, templeSchema } from '../src/lib/seo.ts';

test('indexing requires explicit production approval and cannot leak into previews', () => {
  assert.equal(isIndexable({ SITE_INDEXABLE: '1', VERCEL_ENV: 'preview', NODE_ENV: 'production' }), false);
  assert.equal(isIndexable({ SITE_INDEXABLE: '1', VERCEL_ENV: 'development' }), false);
  assert.equal(isIndexable({ SITE_INDEXABLE: '0', VERCEL_ENV: 'production' }), false);
  assert.equal(isIndexable({ SITE_INDEXABLE: '1', VERCEL_ENV: 'production' }), true);
  assert.equal(isIndexable({ SITE_INDEXABLE: '1', NODE_ENV: 'production' }), true);
  assert.equal(isIndexable({ SITE_INDEXABLE: '1', NODE_ENV: 'development' }), false);
});
test('canonical language variants stay on their matching page and descriptions are distinct', () => {
  for (const lang of ['nl', 'en', 'hi']) {
    const descriptions = new Set();
    for (const slug of SEO_PAGES) {
      const metadata = pageSeo(lang, slug, 'Title');
      assert.equal(metadata.alternates.canonical, `/${lang}${slug ? `/${slug}` : ''}`);
      assert.equal(metadata.alternates.languages.nl, `/nl${slug ? `/${slug}` : ''}`);
      assert.equal(metadata.openGraph.url, metadata.alternates.canonical);
      assert.ok(metadata.description.length > 40);
      descriptions.add(metadata.description);
    }
    assert.equal(descriptions.size, SEO_PAGES.length);
  }
  assert.equal(siteOrigin({ SITE_URL: 'https://trilokidhaam.nl/' }), 'https://trilokidhaam.nl');
  assert.throws(() => siteOrigin({ SITE_URL: 'javascript:alert(1)' }));
});
test('temple structured data takes contact details and service hours from canonical site content', () => {
  const schema = templeSchema({ temple: { name: 'Temple', tel: '+3100', email: 'test@example.com', street: 'Example 1', postal: '5642 NC Eindhoven', youtube: 'https://youtube.com/@example' }, service: { start: '13:00', end: '15:30' } }, 'en');
  assert.equal(schema['@type'], 'HinduTemple');
  assert.equal(schema.address.postalCode, '5642 NC');
  assert.equal(schema.openingHoursSpecification[0].opens, '13:00');
  assert.equal(schema.telephone, '+3100');
  assert.equal(schema.geo, undefined);
});
