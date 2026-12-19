import type { MetadataRoute } from 'next';
import { LANGS } from '@/lib/types';
import { SEO_PAGES, siteOrigin, isIndexable } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isIndexable()) return [];
  return LANGS.flatMap(lang => SEO_PAGES.map(slug => ({ url: `${siteOrigin()}/${lang}${slug ? `/${slug}` : ''}` })));
}
