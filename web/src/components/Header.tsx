'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { tr } from '@/lib/i18n';
import { PAGES } from '@/lib/pages';
import { LANGS, type Lang, type Site } from '@/lib/types';

const NAMES: Record<Lang, string> = { nl: 'Nederlands', en: 'English', hi: 'हिंदी' };
const NAV_ITEMS: { anchor: string; label: string; slug?: string }[] = [
  PAGES[0], { anchor: 'sangam', label: 'sangam_title' }, { anchor: 'binnen', label: 'nav_inside' }, PAGES[1], { anchor: 'photos-gallery', label: 'photos_gallery' }, PAGES[2], PAGES[3], PAGES[4],
  PAGES[5], { anchor: 'puja', label: 'nav_puja' },
  { anchor: 'faq', label: 'nav_faq' }, PAGES[6],
];

export function Header({ lang, site, hasGallery }: { lang: Lang; site: Site; hasGallery: boolean }) {
  const T = tr(lang), path = usePathname() || `/${lang}`;
  const rest = path.replace(/^\/(nl|en|hi)(?=\/|$)/, '');
  const home = rest === '';
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const [read, setRead] = useState(0), [far, setFar] = useState(false), [here, setHere] = useState<string | null>(null);

  useEffect(() => {
    if (!header.current) return;
    const observer = new ResizeObserver(([entry]) => {
      document.documentElement.style.setProperty('--header-height', `${entry.target.getBoundingClientRect().height}px`);
    });
    observer.observe(header.current);
    return () => { observer.disconnect(); document.documentElement.style.removeProperty('--header-height'); };
  }, []);

  // The gold line under the header tracks how far down the page the reader is.
  useEffect(() => {
    let ticking = false;
    const measure = () => {
      ticking = false;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setRead(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      setFar(window.scrollY > window.innerHeight);
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(measure); } };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [path]);

  // Arriving on the home page from another page with a section in the address (/nl#jaar): go to that section once
  // the page has been laid out.
  useEffect(() => {
    const id = home ? decodeURIComponent(window.location.hash.slice(1)) : '';
    if (!id) return;
    const route = new URLSearchParams(window.location.search).get('route');
    const routeAnchor = route === 'ritual' || route === 'talk' ? 'route-contact' : route === 'help' ? 'route-help' : route === 'learn' ? 'route-learn' : id;
    const go = () => document.getElementById(id === 'wegwijs' ? routeAnchor : id)?.scrollIntoView({ behavior: 'instant' });
    const timers = [setTimeout(go, 80), setTimeout(go, 600)];
    return () => timers.forEach(clearTimeout);
  }, [home, path]);

  // On the home page the menu marks the section the reader is in.
  useEffect(() => {
    setHere(null);
    if (!home) return;
    const spy = new IntersectionObserver((entries) => {
      for (const en of entries) if (en.isIntersecting) setHere(en.target.id);
    }, { rootMargin: '-45% 0px -50% 0px' });
    for (const p of NAV_ITEMS) { const el = document.getElementById(p.anchor); if (el) spy.observe(el); }
    return () => spy.disconnect();
  }, [home, path, hasGallery]);

  // On the home page the menu scrolls rather than navigates, whatever else is in the address (?route=…).
  function jump(ev: React.MouseEvent, anchor: string) {
    setMenuOpen(false);
    const el = home ? document.getElementById(anchor) : null;
    if (!el) return;
    ev.preventDefault();
    window.history.pushState(null, '', `/${lang}#${anchor}`);
    requestAnimationFrame(() => requestAnimationFrame(() => el.scrollIntoView()));
  }

  return (
    <>
      <header ref={header} className="top small" id="top" onKeyDown={(ev) => { if (ev.key === 'Escape' && menuOpen) { setMenuOpen(false); menuButton.current?.focus(); } }}>
        <div className="progress" aria-hidden="true" style={{ transform: `scaleX(${read})` }} />
        <div className="wrap top-row">
          <Link className="brand" href={`/${lang}`}>
            <span className="logo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/logo.png" alt={site.temple.name} width={1024} height={1024} />
              <span className="shine" aria-hidden="true" />
            </span>
            <span className="brand-slogan" lang={lang}>{T.t('brand_slogan')}</span>
          </Link>
          <button ref={menuButton} type="button" className="menu-toggle" aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen((open) => !open)}>{T.t(menuOpen ? 'menu_close' : 'menu_open')}</button>
          <nav id="main-nav" className={'nav' + (menuOpen ? ' nav-open' : '')} aria-label={T.t('nav_main')}>
            <Link href={`/${lang}`} aria-current={home && !here ? 'page' : undefined} onClick={(ev) => { setMenuOpen(false); if (!home) return; ev.preventDefault(); window.history.replaceState(null, '', `/${lang}`); window.scrollTo({ top: 0 }); }}>{T.t('nav_home')}</Link>
            {NAV_ITEMS.filter((p) => p.anchor !== 'photos-gallery' || hasGallery).map((p) => (
              <Link key={p.anchor} href={`/${lang}#${p.anchor}`} onClick={(ev) => jump(ev, p.anchor)} aria-current={(home ? here === p.anchor : p.slug && rest === `/${p.slug}`) ? 'page' : undefined}>{T.t(p.label)}</Link>
            ))}
          </nav>
          <div className="icons">
            <a href={site.temple.youtube} aria-label="YouTube"><svg><use href="#ic-yt-red" /></svg></a>
            <a href={site.temple.instagram} aria-label="Instagram"><svg><use href="#ic-ig-color" /></svg></a>
            <a href={site.temple.facebook} aria-label="Facebook"><svg><use href="#ic-fb-color" /></svg></a>
            {site.temple.tiktok && <a href={site.temple.tiktok} aria-label="TikTok"><svg><use href="#ic-tt" /></svg></a>}
            {site.temple.whatsappGroup && <a href={site.temple.whatsappGroup} aria-label="WhatsApp"><svg><use href="#ic-wa-color" /></svg></a>}
          </div>
          <div className="langs" role="group" aria-label="Taal / Language / भाषा">
            {LANGS.map((l) => <Link key={l} href={`/${l}${rest}`} lang={l} hrefLang={l} aria-current={l === lang ? 'true' : undefined}>{NAMES[l]}</Link>)}
          </div>
        </div>
      </header>
      <button className="to-top" type="button" hidden={!far} aria-label={T.t('to_top')} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
    </>
  );
}
