'use client';
import { tr } from '@/lib/i18n';
import type { Lang } from '@/lib/types';

/** Direct section links, rather than a second layer of pages or form tabs. */
export function HomeActions({ lang }: { lang: Lang }) {
  const T = tr(lang);
  const actions = [
    { label: 'd_first', anchor: 'wegwijs' },
    { label: 'd_ritual', anchor: 'route-contact', route: 'ritual' },
    { label: 'd_help', anchor: 'samen' },
    { label: 'd_learn', anchor: 'lessen' },
    { label: 'd_talk', anchor: 'route-contact', route: 'talk' },
  ];
  return <nav className="wrap home-actions" aria-label={T.t('d_ask')}>
    {actions.map((action) => <a key={action.label} href={`/${lang}${action.route ? `?route=${action.route}` : ''}#${action.anchor}`} onClick={(event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (action.route) {
        event.preventDefault();
        window.history.pushState(null, '', `/${lang}?route=${action.route}#${action.anchor}`);
        window.dispatchEvent(new CustomEvent('mtd:route', { detail: action.route }));
      }
    }}>{T.t(action.label)}</a>)}
  </nav>;
}
