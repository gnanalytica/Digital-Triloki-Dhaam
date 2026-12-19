'use client';
import Link from 'next/link';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { sectionHref } from '@/lib/pages';
import { tr } from '@/lib/i18n';
import type { Lang } from '@/lib/types';

/** Preserve old bookmarks, query parameters and specific section fragments. */
export function SectionRedirect({ lang, anchor, learning = false }: { lang: Lang; anchor: string; learning?: boolean }) {
  const router = useRouter();
  useEffect(() => {
    const aliases: Record<string, string> = { 'route-help': 'samen', 'route-learn': 'lessen', 'route-visit': 'wegwijs' };
    const requested = window.location.hash.slice(1);
    const target = aliases[requested] ?? (requested || anchor);
    const href = learning ? `/${lang}/learning#${target}` : sectionHref(lang, target);
    const [path, fragment] = href.split('#');
    router.replace(`${path}${window.location.search}#${fragment}`);
  }, [lang, anchor, learning, router]);
  return <main id="main" className="wrap section-redirect"><Link href={learning ? `/${lang}/learning#${anchor}` : sectionHref(lang, anchor)}>{tr(lang).t(learning ? 'learning_title' : 'nav_home')}</Link></main>;
}
