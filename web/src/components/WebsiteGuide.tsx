'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { tr } from '@/lib/i18n';
import type { Lang } from '@/lib/types';

const SESSION_KEY = 'mandir-website-guide-v1';
let seenInMemory = false;

export function WebsiteGuide({ lang }: { lang: Lang }) {
  const T = tr(lang), pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);

  const open = () => {
    if (!dialog.current || dialog.current.open) return;
    dialog.current.showModal();
    title.current?.focus();
  };

  useEffect(() => {
    if (pathname === `/${lang}/launch` || new URLSearchParams(window.location.search).has('screen') || seenInMemory) return;
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
    } catch (error) {
      console.warn('Website guide session storage is unavailable', error);
    }
    open();
    seenInMemory = true;
    try {
      sessionStorage.setItem(SESSION_KEY, 'shown');
    } catch (error) {
      console.warn('Website guide session storage is unavailable', error);
    }
  }, [lang, pathname]);

  const features = [
    { href: `/${lang}#wegwijs`, title: 'guide_visit', desc: 'guide_visit_desc' },
    { href: `/${lang}/festivals#jaar`, title: 'guide_events', desc: 'guide_events_desc' },
    { href: `/${lang}/learning`, title: 'guide_learning', desc: 'guide_learning_desc' },
    { href: `/${lang}/store#route-services`, title: 'guide_services', desc: 'guide_services_desc' },
    { href: `/${lang}/community#photos-gallery`, title: 'guide_gallery', desc: 'guide_gallery_desc' },
    { href: `/${lang}/community#verbinden`, title: 'guide_connect', desc: 'guide_connect_desc' },
    { href: `/${lang}/contact`, title: 'guide_contact', desc: 'guide_contact_desc' },
    { href: `/${lang}/donate`, title: 'guide_donate', desc: 'guide_donate_desc' },
  ];

  return <>
    <button className="website-guide-trigger" type="button" onClick={open}>{T.t('guide_open')}</button>
    <dialog ref={dialog} className="website-guide" aria-labelledby="website-guide-title" aria-describedby="website-guide-intro" onKeyDown={event => {
      if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); event.currentTarget.close(); }
    }}>
      <div className="website-guide-heading">
        <div><h2 id="website-guide-title" ref={title} tabIndex={-1}>{T.t('guide_title')}</h2><p id="website-guide-intro">{T.t('guide_intro')}</p></div>
        <button type="button" className="website-guide-close" onClick={() => dialog.current?.close()}>{T.t('guide_close')} <span aria-hidden="true">×</span></button>
      </div>
      <nav className="website-guide-grid" aria-label={T.t('guide_open')}>
        {features.map(feature => <Link key={feature.title} href={feature.href} onClick={() => dialog.current?.close()}>
          <strong>{T.t(feature.title)}</strong><span>{T.t(feature.desc)}</span><span className="website-guide-arrow" aria-hidden="true">↗</span>
        </Link>)}
      </nav>
      <p className="website-guide-hint">{T.t('guide_hint')}</p>
    </dialog>
  </>;
}
