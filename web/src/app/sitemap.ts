import type { MetadataRoute } from 'next';
import { PAGES } from '@/lib/pages';
import { LESSON_BLOGS } from '@/lib/lesson-blogs';
import { LANGS } from '@/lib/types';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.SITE_URL ?? '';
  return LANGS.flatMap((lang) => ['', ...PAGES.map((p) => '/' + p.slug), ...LESSON_BLOGS.map((blog) => `/lessons/blog/${blog.slug}`)].map((path) => ({ url: `${base}/${lang}${path}` })));
}
