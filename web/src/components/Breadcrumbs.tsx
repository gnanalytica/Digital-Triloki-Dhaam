'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { tr } from '@/lib/i18n';
import { LESSON_BLOGS } from '@/lib/lesson-blogs';
import { PAGES } from '@/lib/pages';
import type { Lang } from '@/lib/types';

export function Breadcrumbs({ lang }: { lang: Lang }) {
  const path = usePathname() ?? `/${lang}`;
  const parts = path.split('/').filter(Boolean).slice(1);
  const page = parts[0] === 'learning' ? { slug: 'learning', anchor: 'learning', label: 'learning_title' } : PAGES.find((p) => p.slug === parts[0]);
  if (!page) return null;
  const T = tr(lang);
  const blog = parts[0] === 'lessons' && parts[1] === 'blog' ? LESSON_BLOGS.find((b) => b.slug === parts[2]) : undefined;
  return <nav className="wrap breadcrumbs" aria-label={T.t('breadcrumbs')}>
    <ol>
      <li><Link href={`/${lang}`}>{T.t('nav_home')}</Link></li>
      {blog ? <>
        <li><Link href={`/${lang}/learning`}>{T.t(page.label)}</Link></li>
        <li aria-current="page">{T.L(blog.title)}</li>
      </> : <li aria-current="page">{T.t(page.label)}</li>}
    </ol>
  </nav>;
}
