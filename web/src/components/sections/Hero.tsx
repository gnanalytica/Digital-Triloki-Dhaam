'use client';
import { useEffect, useRef, useState } from 'react';
import { tr } from '@/lib/i18n';
import { nextService } from '@/lib/dates';
import { useNow } from '@/lib/useNow';
import { Rangoli } from '../Ornament';
import type { Lang, Site } from '@/lib/types';

export function Hero({ lang, site, today }: { lang: Lang; site: Site; today: string }) {
  const T = tr(lang);
  const film = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(true);
  useEffect(() => {
    const video = film.current;
    if (!video) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const preference = () => { if (motion.matches) video.pause(); };
    if (!motion.matches) void video.play().catch(() => setPaused(true));
    motion.addEventListener('change', preference);
    return () => { motion.removeEventListener('change', preference); video.pause(); };
  }, []);
  const service = nextService(useNow(today), site.service);
  const channels = [
    { name: 'YouTube', icon: 'ic-yt-red', href: site.temple.youtube },
    { name: 'Instagram', icon: 'ic-ig-color', href: site.temple.instagram },
    { name: 'Facebook', icon: 'ic-fb-color', href: site.temple.facebook },
    { name: 'TikTok', icon: 'ic-tt', href: site.temple.tiktok },
    { name: 'WhatsApp', icon: 'ic-wa-color', href: site.temple.whatsappGroup },
  ].filter((channel) => channel.href);
  return (
    <div className="welcome-hero">
        <div className="film opening-film">
          <video ref={film} src="/assets/hero-film.mp4" poster="/assets/hero-film-first.jpg" muted loop playsInline preload="metadata"
            aria-label={T.t('film_label')} onPlay={() => setPaused(false)} onPause={() => setPaused(true)} />
          <button className="film-toggle" type="button" onClick={() => {
            const video = film.current;
            if (!video) return;
            if (video.paused) void video.play().catch(() => setPaused(true)); else video.pause();
          }}>{T.t(paused ? 'film_play' : 'film_pause')}</button>
        </div>
      <div className="hero-ornament" aria-hidden="true"><Rangoli variant="a" /></div>
      <div className="wrap welcome-layout">
        <div className="welcome-copy">
          <p className="greet">{T.t('greet')}</p>
          <h1>{T.t('hero_title')}</h1>
          <p className="welcome-description">{T.t('hero_description')}</p>
          <div className="welcome-actions">
            <a className="btn" href={`/${lang}/visit#wegwijs`} onClick={() => window.dispatchEvent(new CustomEvent('mtd:route', { detail: 'first' }))}>{T.t('hero_visit')}</a>
            <a className="welcome-festivals" href={`/${lang}/festivals#jaar`}>{T.t('hero_festivals')}</a>
          </div>
        </div>
        <div className="welcome-meta">
          <div className="welcome-service">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4m10-4v4M3 11h18m-13 5h3" /></svg>
            <div>
              <p className="service-label">{T.t('next_service')}</p>
              <p className="service-when"><strong>{service.today ? T.t('today') : T.fmt(service.date, { weekday: 'long', day: 'numeric', month: 'long' })}</strong><span>{site.service.start} – {site.service.end}</span></p>
              <p className="service-address">{site.temple.street}</p>
            </div>
          </div>
          <nav className="hero-socials" aria-label={T.t('s_h')}>
            <div>{channels.map((channel) => <a key={channel.name} href={channel.href} target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><use href={`#${channel.icon}`} /></svg><span>{channel.name}</span></a>)}</div>
          </nav>
        </div>

      </div>
    </div>
  );
}
