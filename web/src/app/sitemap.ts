import type { MetadataRoute } from 'next';
import { LANGS } from '@/lib/types';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.SITE_URL ?? '';
  return LANGS.flatMap((lang) => ['', 'visit', 'festivals', 'learning', 'community', 'store', 'contact', 'donate'].map((slug) => ({ url: `${base}/${lang}${slug ? `/${slug}` : ''}` })));
}
