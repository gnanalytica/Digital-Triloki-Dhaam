import type { MetadataRoute } from 'next';
import { isIndexable, siteOrigin } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  return isIndexable()
    ? { rules: { userAgent: '*', allow: '/', disallow: '/api/' }, sitemap: `${siteOrigin()}/sitemap.xml` }
    : { rules: { userAgent: '*', disallow: '/' } };
}
