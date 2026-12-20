'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { tr } from '@/lib/i18n';
import { MAIN_NAV_ITEMS, sectionHref } from '@/lib/pages';
import { LANGS, type Lang } from '@/lib/types';

const NAMES: Record<Lang, string> = { nl: 'Nederlands', en: 'English', hi: 'हिंदी' };
const motion = (): ScrollBehavior => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';

export function Header({ lang }: { lang: Lang }) {
  const T = tr(lang), pathname = usePathname() ?? `/${lang}`, router = useRouter();
  const rest = pathname.replace(/^\/(nl|en|hi)(?=\/|$)/, '');
  const [languageOpen, setLanguageOpen] = useState(false);
  const languagePicker = useRef<HTMLDivElement>(null), languageButton = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false), [read, setRead] = useState(0), [far, setFar] = useState(false);
  const header = useRef<HTMLElement>(null), menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => { setMenuOpen(false); setLanguageOpen(false); }, [pathname]);
  useEffect(() => {
    if (!languageOpen) return;
    const dismiss = (event: PointerEvent) => { if (event.target instanceof Node && !languagePicker.current?.contains(event.target)) setLanguageOpen(false); };
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, [languageOpen]);
  useEffect(() => {
    if (!header.current) return;
    const observer = new ResizeObserver(() => document.documentElement.style.setProperty('--header-height', `${header.current?.getBoundingClientRect().height ?? 80}px`));
    observer.observe(header.current);
    return () => { observer.disconnect(); document.documentElement.style.removeProperty('--header-height'); };
  }, []);
  useEffect(() => {
    const update = () => { const max = document.documentElement.scrollHeight - innerHeight; setRead(max > 0 ? Math.min(1, scrollY / max) : 0); setFar(scrollY > innerHeight); };
    let frame = 0;
    const scroll = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update); };
    update(); window.addEventListener('scroll', scroll, { passive: true }); window.addEventListener('resize', scroll);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', scroll); window.removeEventListener('resize', scroll); };
  }, [pathname]);
  useEffect(() => {
    if (!menuOpen) return;
    const dismiss = (event: PointerEvent) => { if (event.target instanceof Node && !header.current?.contains(event.target)) setMenuOpen(false); };
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, [menuOpen]);
  useEffect(() => {
    const aliases: Record<string, string> = { 'route-help': 'samen', 'route-learn': 'lessen', 'route-visit': 'wegwijs', 'volunteer-form': 'samen', 'les-form': 'lessen', wensen: 'verbinden', 'route-contact': 'route-services' };
    const routeIds: Record<string, string> = { first: 'wegwijs', date: 'jaar', help: 'samen', learn: 'lessen', ritual: 'route-services', talk: 'route-conversation' };
    const go = () => {
      let id: string;
      try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
      if (!id) id = routeIds[new URLSearchParams(location.search).get('route') ?? ''] ?? '';
      id = aliases[id] ?? id;
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) {
        const href = sectionHref(lang, id), url = new URL(href, location.origin);
        if (url.pathname !== pathname) router.replace(`${url.pathname}${location.search}${url.hash}`);
        return;
      }
      for (let parent: HTMLElement | null = target; parent; parent = parent.parentElement) if (parent instanceof HTMLDetailsElement) parent.open = true;
      target.scrollIntoView({ behavior: motion(), block: 'start' });
    };
    let frame = 0;
    const click = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const a = event.target instanceof Element ? event.target.closest('a[href]') : null;
      if (!(a instanceof HTMLAnchorElement) || a.download || (a.target && a.target !== '_self') || a.classList.contains('skip')) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname !== pathname || url.search !== location.search || !url.hash) return;
      event.preventDefault(); setMenuOpen(false);
      if (url.hash !== location.hash) history.pushState(null, '', url.href);
      cancelAnimationFrame(frame); frame = requestAnimationFrame(() => { frame = requestAnimationFrame(go); });
    };
    const timer = setTimeout(go, 80);
    document.addEventListener('click', click, true); window.addEventListener('hashchange', go);
    return () => { clearTimeout(timer); cancelAnimationFrame(frame); document.removeEventListener('click', click, true); window.removeEventListener('hashchange', go); };
  }, [pathname, lang, router]);
  const active = (slug: string) => slug ? rest === `/${slug}` || rest.startsWith(`/${slug}/`) : !rest;
  return <>
    <header ref={header} className={`top small refined-header page-header${menuOpen ? ' header-menu-open' : ''}`} id="top" onKeyDown={(event) => { if (event.key === 'Escape' && menuOpen) { setMenuOpen(false); menuButton.current?.focus(); } }}>
      <div className="progress" aria-hidden="true" style={{ transform: `scaleX(${read})` }} />
      <div className="wrap top-row">
        <Link className="brand" href={`/${lang}`} onClick={() => setMenuOpen(false)}>
          <span className="logo">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/assets/logo-refined.png" alt="" width={1024} height={1024} /></span>
          <span className="brand-copy"><strong translate="no">Mandir Triloki Dhaam</strong><span className="brand-slogan">{T.t('brand_identity')}</span><span className="brand-since">{T.t('brand_since')}</span></span>
        </Link>
        <nav id="main-nav" className={`nav${menuOpen ? ' nav-open' : ''}`} aria-label={T.t('nav_main')}>
          {MAIN_NAV_ITEMS.map(([slug, label]) => <Link key={label} prefetch={true} onMouseEnter={() => router.prefetch(`/${lang}${slug ? `/${slug}` : ''}`)} onFocus={() => router.prefetch(`/${lang}${slug ? `/${slug}` : ''}`)} href={`/${lang}${slug ? `/${slug}` : ''}`} aria-current={active(slug) ? 'page' : undefined} onClick={(event) => { setMenuOpen(false); if (active(slug)) { event.preventDefault(); window.scrollTo({ top: 0, behavior: motion() }); } }}>{T.t(label)}<span className="nav-direction" aria-hidden="true">↗</span></Link>)}

        </nav>
        <div className="language-picker" ref={languagePicker} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setLanguageOpen(false); }} onKeyDown={(event) => {
          if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); setLanguageOpen(false); languageButton.current?.focus(); }
        }}>
          <button ref={languageButton} className="language-toggle" type="button" aria-label={`${T.t('language_choose')}: ${NAMES[lang]}`} aria-expanded={languageOpen} aria-controls="language-options" onClick={() => { setLanguageOpen(value => !value); setMenuOpen(false); }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18" /></svg><span>{lang === 'hi' ? NAMES[lang] : lang.toUpperCase()}</span><span className="language-chevron" aria-hidden="true">⌄</span>
          </button>
          <div className="language-options" id="language-options" hidden={!languageOpen}>
            {LANGS.map(l => <Link key={l} href={`/${l}`} hrefLang={l} lang={l} aria-current={l === lang ? 'true' : undefined} onClick={() => { setLanguageOpen(false); setMenuOpen(false); }}><span>{NAMES[l]}</span>{l === lang && <span aria-hidden="true">✓</span>}</Link>)}
          </div>
        </div>
        <Link className="header-donate" href={`/${lang}/donate`} onClick={() => setMenuOpen(false)} aria-current={active('donate') ? 'page' : undefined}>{T.t('nav_donate')}</Link>
        <button ref={menuButton} type="button" className="menu-toggle" aria-controls="main-nav" aria-expanded={menuOpen} onClick={() => { setLanguageOpen(false); setMenuOpen(value => !value); }}><span className="menu-lines" aria-hidden="true"><span /><span /></span><span>{T.t(menuOpen ? 'menu_close' : 'menu_open')}</span></button>
      </div>
    </header>
    <button className="to-top" type="button" hidden={!far} aria-label={T.t('to_top')} onClick={() => window.scrollTo({ top: 0, behavior: motion() })} />
  </>;
}
