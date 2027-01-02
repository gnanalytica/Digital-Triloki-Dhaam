'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import heritage from '@/data/heritage.json';
import knowledge from '@/data/knowledge.json';
import { googleCalendarURL } from '@/lib/calendar';
import { festivalsAt } from '@/lib/dates';
import { festivalEventData, festivalOccurrences } from '@/lib/festival-events';
import { annualProgramme, programmeFlyer, programmePhotos, type ProgrammeEntry } from '@/lib/annual-programme';
import { HINDI_SESSIONS_2027 } from '@/lib/hindi-sessions';
import { flyerDetails } from '@/lib/flyer-details';
import { day, daysBetween, startOf, tr, type T as Tx } from '@/lib/i18n';
import { moonAt, moons } from '@/lib/moon';
import { SANATAN_PROGRAMMES } from '@/lib/sanatan-programmes';
import { useNow } from '@/lib/useNow';
import type { FestivalNow, KnowledgeItem, Lang, Site, Tr } from '@/lib/types';
import { G } from '../Gloss';
import { Panchang } from '../Panchang';
import { InlineSignup, useSignup } from '../Signup';
import { LampRow } from './Lamps';
import { PhotoGallery } from './WebsiteFiles';
import type { WebsiteFile } from '@/lib/website-files';

const ALIASES = heritage.aliases as Record<string, string[]>;
const ALIAS_NOTE = heritage.aliasNote as Record<string, Tr>;
// Which entry in the knowledge section explains which festival.
const EXPLAIN: Record<string, string> = { 'shardiya-navratri': 'Navratri', 'chaitra-navratri': 'Navratri', 'maha-shivratri': 'Maha Shivratri', 'hanuman-jayanti': 'Hanuman Jayanti' };
const ABOUT = new Map((knowledge.items as KnowledgeItem[]).filter((k) => k.cat === 'festival').map((k) => [k.title.en, k.body]));

const at = (r: number, a: number): [string, string] => { const t = (a * Math.PI) / 180; return [(r * Math.sin(t)).toFixed(1), (-r * Math.cos(t)).toFixed(1)]; };

/** The year as a ring: 1 January at the top, running clockwise, each festival a marker at its own date, moons round the outside. */
function Ring({ year, fests, next, chosen, now, T, onPick }: { year: number; fests: FestivalNow[]; next?: FestivalNow; chosen: FestivalNow; now: Date; T: Tx; onPick: (id: string) => void }) {
  const jan1 = new Date(year, 0, 1), length = daysBetween(jan1, new Date(year + 1, 0, 1));
  const deg = (d: Date) => (daysBetween(jan1, startOf(d)) / length) * 360;
  const thisYear = now.getFullYear() === year;
  const selectedAngle = deg(day(chosen.date));
  const [pointerAngle, setPointerAngle] = useState(selectedAngle);
  useEffect(() => {
    // Take the shortest path across December/January, without rotating the dates.
    setPointerAngle((previous) => previous + ((selectedAngle - previous + 180) % 360 + 360) % 360 - 180);
  }, [selectedAngle]);
  const sky = useMemo(() => moons(year), [year]);

  let last: number | null = null, inner = false;
  const marks = fests.map((f) => {
    const a0 = deg(day(f.date));
    // Markers within nine degrees of the one before step onto the inner track so they do not collide.
    inner = last !== null && a0 - last < 9 ? !inner : false;
    last = a0;
    return { f, a0, r: inner ? 124 : 150 };
  });

  return (
    <svg viewBox="-214 -214 428 428" role="group" aria-label={T.t('calendar_ring')}>
      <circle className="inner-track" r="124" /><circle className="track" r="150" />
      {Array.from({ length: 12 }, (_, m) => {
        const a = deg(new Date(year, m, 1)), p = at(158, a), q = at(168, a), lab = at(184, deg(new Date(year, m, 16)));
        return (
          <g key={m}>
            <line className="tick" x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} />
            <text className={'mlabel' + (thisYear && now.getMonth() === m ? ' now' : '')} x={lab[0]} y={lab[1]}>{T.fmt(new Date(year, m, 1), { month: 'short' })}</text>
          </g>
        );
      })}
      {thisYear && (() => { const a = at(112, deg(now)), b = at(160, deg(now)); return <line className="today" x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />; })()}
      {marks.map(({ f, a0, r }) => {
        if (!f.end) return null;
        const s = at(r, a0), e = at(r, deg(day(f.end)));
        return <path key={f.id} className="span" d={`M${s[0]},${s[1]}A${r},${r} 0 0 1 ${e[0]},${e[1]}`} />;
      })}
      {marks.map(({ f, a0, r }) => {
        const c = at(r, a0);
        return (
          <g key={f.id} className={'mk' + (f.past ? ' past' : '') + (next?.id === f.id ? ' next' : '')} role="button" tabIndex={0} aria-pressed={chosen.id === f.id}
            aria-label={`${T.L(f.name)}, ${T.range(f)}`} transform={`translate(${c[0]} ${c[1]})`} onClick={() => onPick(f.id)}
            onKeyDown={(ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); onPick(f.id); } }}>
            <circle r="15" fill="transparent" /><circle className="halo" r="13" /><circle className="dot" r="7.5" />
          </g>
        );
      })}
      <g className="selection-orbit" aria-hidden="true" style={{ transform: `rotate(${pointerAngle}deg)` }}>
        <path d="M-5 -172 L0 -163 L5 -172" />
      </g>
      {sky.map((m) => { const p = at(204, deg(m.date)); return <circle key={+m.date} className={m.type === 'new' ? 'moon-n' : 'moon-f'} cx={p[0]} cy={p[1]} r="4.2" />; })}
    </svg>
  );
}

export function Year({ lang, site, today, flyers = [], gallery = [] }: { lang: Lang; site: Site; today: string; flyers?: WebsiteFile[]; gallery?: WebsiteFile[] }) {
  const { open } = useSignup();
  const T = tr(lang), now = useNow(today);
  const fests = festivalsAt(site.festivals, now);
  const next = fests.find(f => !f.past);
  const [picked, setPicked] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [selectedMonth, setSelectedMonth] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [poster, setPoster] = useState<{ href: string; title: string; alt: string } | null>(null);
  const galleryDialog = useRef<HTMLDialogElement>(null);
  const [eventGallery, setEventGallery] = useState<{ title: string; date: string; photos: WebsiteFile[] } | null>(null);
  const chosen = fests.find(f => f.id === picked) ?? next ?? fests[fests.length - 1];
  const moon = moonAt(now);
  const datedFlyers = flyers.map(file => ({ file, details: flyerDetails(file) }))
    .filter(item => item.details && item.details.date >= today)
    .sort((a, b) => a.details!.date.localeCompare(b.details!.date));
  const featuredFlyer = datedFlyers.find(item => !next || item.details!.date <= next.date);
  const occurrences = festivalOccurrences(site.festivals);
  const programme = annualProgramme(fests, HINDI_SESSIONS_2027, site.courses.find(course => course.id === 'hindi'), site.year);
  const filtered = programme.filter(entry => [entry.name.nl, entry.name.en ?? '', entry.name.hi ?? '',
    ...(entry.kind === 'festival' ? ALIASES[entry.id] ?? [] : Object.values(entry.topic)),
  ].some(name => name.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())));
  const groups = new Map<string, ProgrammeEntry[]>();
  for (const f of filtered) {
    const month = f.date.slice(0, 7);
    groups.set(month, [...(groups.get(month) ?? []), f]);
  }
  const months = [...groups];
  const defaultMonth = (programme.find(entry => entry.kind === 'festival' ? !entry.festival.past : entry.date >= today) ?? programme[programme.length - 1])?.date.slice(0, 7);
  const activeMonth = months.some(([month]) => month === selectedMonth) ? selectedMonth
    : months.some(([month]) => month === defaultMonth) ? defaultMonth : months[0]?.[0];
  const monthTabs = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const strip = monthTabs.current;
    const active = strip?.querySelector<HTMLButtonElement>('[aria-selected="true"]');
    if (!strip || !active) return;
    strip.scrollTo({ left: active.offsetLeft - strip.offsetLeft - (strip.clientWidth - active.clientWidth) / 2,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }, [activeMonth]);
  function pick(id: string, scroll = false) {
    const festival = fests.find(f => f.id === id);
    if (!festival) return;
    setPicked(id); setExpanded(id); setSelectedMonth(festival.date.slice(0, 7));
    setQuery('');
    if (scroll) requestAnimationFrame(() => requestAnimationFrame(() => {
      document.getElementById(`agenda-${id}`)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'nearest' });
    }));
  }
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('festival');
    if (id) pick(id);
    const receive = (event: Event) => pick((event as CustomEvent<string>).detail, true);
    window.addEventListener('mtd:festival', receive);
    return () => window.removeEventListener('mtd:festival', receive);
    // Initial bookmarks and explicit festival events, not clock updates, change selection.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [site.festivals]);
  function showFlyer(href: string, title: string, placeholder = false) {
    setPoster({ href, title, alt: placeholder ? T.t('flyer_coming_soon') : title }); dialog.current?.showModal();
  }
  function showGallery(entry: ProgrammeEntry, photos: WebsiteFile[]) {
    setEventGallery({ title: T.L(entry.name), date: entry.date, photos }); galleryDialog.current?.showModal();
  }
  const actions = (festival: FestivalNow) => !festival.past && !festival.pending && <div className="agenda-actions">
    <a target="_blank" rel="noopener noreferrer" href={googleCalendarURL(festival, site, T)}>{T.t('gcal')} <span aria-hidden="true">↗</span></a>
    <button className="btn btn-line" type="button" onClick={() => open('registration', 'festival', { event: `${festival.id} ${festival.date}` })}>{T.t('reg_h')}</button>
  </div>;

  return <section className="band band-year festival-page" id="jaar"><div className="wrap">
    <header className="festival-page-heading"><h2>{T.t('year_h')}</h2><p>{T.t('agenda_intro')}</p><a className="panchang-shortcut" href="#panchang">{T.t('panchang_h')} <span aria-hidden="true">↓</span></a></header>
    <aside className="sanatan-calendar" aria-labelledby="sanatan-calendar-title">
      <h3 id="sanatan-calendar-title">{T.t('sanatan_programmes')}</h3>
      <p>{T.t('sanatan_calendar')}</p>
      <p>{T.t('sanatan_schedule')}</p>
      <ul>{SANATAN_PROGRAMMES.map(programme => <li key={programme.id}><Link href={`/${lang}/learning#${programme.id}`}>{T.L(programme.name)} · {T.L(programme.age)} <span aria-hidden="true">↗</span></Link></li>)}</ul>
    </aside>
    {(featuredFlyer || next) && <article className={'festival-featured' + (!featuredFlyer ? ' festival-featured-date' : '')}>
      {featuredFlyer ? <button className="festival-poster" type="button" aria-label={`${T.t('flyer_open')}: ${T.L(featuredFlyer.details!.title)}`} onClick={() => showFlyer(featuredFlyer.file.href, T.L(featuredFlyer.details!.title))}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={featuredFlyer.file.href} alt={T.L(featuredFlyer.details!.title)} />
        <span>{T.t('photo_enlarge')} <span aria-hidden="true">↗</span></span>
      </button> : next && <div className="festival-feature-date" aria-hidden="true"><span>{T.fmt(next.date, { month: 'long' })}</span><b>{day(next.date).getDate()}</b><span>{T.fmt(next.date, { weekday: 'long' })}</span></div>}
      <div className="festival-feature-copy"><p className="upcoming-label">{T.t('upcoming_feature')}</p>
        <h3 translate="no">{featuredFlyer ? T.L(featuredFlyer.details!.title) : T.L(next!.name)}</h3>
        <p className="festival-feature-time">{featuredFlyer ? T.fmt(featuredFlyer.details!.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : T.range(next!)}<br />{featuredFlyer ? featuredFlyer.details!.hours : T.hours(next!)}</p>
        {featuredFlyer ? <ol className="featured-programme">{featuredFlyer.details!.programme.map(item => <li key={item.time}><time>{item.time}</time><span>{T.L(item.description)}</span></li>)}</ol> : next && <>
          {next.pending && <p className="flag">{T.t('to_confirm')}</p>}
          {next.note && <p>{T.L(next.note)}</p>}
          <button type="button" className="btn" onClick={() => pick(next.id, true)}>{T.t('upcoming_programme')}</button>
        </>}
      </div>
    </article>}
    <div className="festival-agenda-layout">
      <div className="festival-agenda" id="festival-list">
        <div className="agenda-toolbar" id="festival-details"><h3>{T.t('agenda_h')} · {site.year}</h3></div>
        <label className="agenda-search"><span>{T.t('find_label')}</span><input type="search" value={query} placeholder={T.t('find_ph')} onChange={event => setQuery(event.target.value)} /></label>
        {months.length > 0 && <div ref={monthTabs} className="agenda-months agenda-month-tabs" role="tablist" aria-label={T.t('agenda_months')}>
          {months.map(([month, events], index) => <button key={month} type="button" role="tab" id={`tab-${month}`} aria-selected={month === activeMonth} aria-controls={`month-${month}`} tabIndex={month === activeMonth ? 0 : -1} onClick={() => { setSelectedMonth(month); setExpanded(null); }} onKeyDown={event => {
            let target = index;
            if (event.key === 'ArrowRight') target = (index + 1) % months.length;
            else if (event.key === 'ArrowLeft') target = (index - 1 + months.length) % months.length;
            else if (event.key === 'Home') target = 0;
            else if (event.key === 'End') target = months.length - 1;
            else return;
            event.preventDefault(); setSelectedMonth(months[target][0]); setExpanded(null);
            monthTabs.current?.querySelectorAll<HTMLButtonElement>('button')[target]?.focus({ preventScroll: true });
          }}>{T.fmt(events[0].date, { month: 'short' })}<span>{events.length}</span></button>)}
        </div>}
        {!months.length && <p role="status" className="agenda-empty">{T.t(query.trim() ? 'find_none' : 'agenda_empty')}</p>}
        {months.map(([month, events]) => <section key={month} className="agenda-month" id={`month-${month}`} role="tabpanel" aria-labelledby={`tab-${month}`} tabIndex={0} hidden={month !== activeMonth}>
          <h3 id={`month-title-${month}`}>{T.fmt(events[0].date, { month: 'long' })}</h3>
          {events.map(entry => {
            const photos = programmePhotos(entry, gallery);
            if (entry.kind === 'lesson') return <article id={`agenda-${entry.id}`} key={entry.id} className="agenda-event agenda-lesson">
              <Link className="agenda-event-summary" href={`/${lang}/learning#hindi-schedule`}>
                <time dateTime={entry.date}><b>{day(entry.date).getDate()}</b><span>{T.fmt(entry.date, { weekday: 'short' })}</span></time>
                <span className="agenda-event-name"><strong>{T.L(entry.name)}</strong><small>{entry.time}</small><small>{T.t('hindi_schedule_link')}</small></span>
                <span className="agenda-expand" aria-hidden="true">↗</span>
              </Link>
              {photos.length > 0 && <div className="agenda-event-detail agenda-media-actions">
                <button className="agenda-flyer" type="button" onClick={() => showGallery(entry, photos)}>{T.t('event_gallery_open')} ↗</button>
              </div>}
            </article>;
            const flyer = programmeFlyer(entry, flyers);
            const festival = entry.festival;
            const isOpen = expanded === festival.id;
            const about = ABOUT.get(EXPLAIN[festival.id] ?? '');
            return <article id={`agenda-${festival.id}`} key={festival.id} className={'agenda-event' + (chosen?.id === festival.id ? ' agenda-selected' : '')}>
              <button type="button" className="agenda-event-summary" aria-expanded={isOpen} aria-controls={`event-${festival.id}`} onClick={() => { setPicked(festival.id); setExpanded(isOpen ? null : festival.id); }}>
                <time dateTime={festival.date}><b>{day(festival.date).getDate()}</b><span>{T.fmt(festival.date, { weekday: 'short' })}</span></time>
                <span className="agenda-event-name"><strong translate="no">{T.L(festival.name)}</strong><small>{T.hours(festival)}{festival.end ? ` · ${T.range(festival)}` : ''}{festival.pending ? ` · ${T.t('to_confirm')}` : ''}</small></span>
                <span className="agenda-expand" aria-hidden="true">{isOpen ? '−' : '+'}</span>
              </button>
              <div id={`event-${festival.id}`} className="agenda-event-detail" hidden={!isOpen}>
                <p className="agenda-event-date">{T.range(festival)} · {T.hours(festival)}</p>
                {festival.pending && <p className="flag">{T.t('to_confirm')}</p>}
                {ALIASES[festival.id] && <p className="alias">{T.t('also')}: {ALIASES[festival.id].join(', ')}{ALIAS_NOTE[festival.id] ? ` — ${T.L(ALIAS_NOTE[festival.id])}` : ''}</p>}
                {festival.note && <p>{T.L(festival.note)}</p>}
                {about && <p><G lang={lang}>{T.L(about)}</G></p>}
                {festival.nights && <LampRow festival={festival} now={now} T={T} />}
                <p className="muted">{site.temple.name} · {site.temple.street}</p>
                <button className="agenda-flyer agenda-flyer-preview" type="button" onClick={() => showFlyer(flyer.href, T.L(festival.name), flyer.placeholder)}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={flyer.href} alt={flyer.placeholder ? T.t('flyer_coming_soon') : T.L(festival.name)} loading="lazy" />
                  <span>{T.t('flyer_open')} ↗</span>
                </button>
                {photos.length > 0 && <button className="agenda-flyer" type="button" onClick={() => showGallery(entry, photos)}>{T.t('event_gallery_open')} ↗</button>}
                {actions(festival)}
              </div>
            </article>;
          })}
        </section>)}
      </div>
      {chosen && <aside className="festival-ring-panel" aria-labelledby="ring-heading"><h3 id="ring-heading">{T.t('calendar_ring')}</h3><p>{T.t('calendar_hint')}</p>
        <div className="ring" id="festival-ring"><Ring year={site.year} fests={fests} next={next} chosen={chosen} now={now} T={T} onPick={id => pick(id, true)} />
          <div className="ring-centre" key={chosen.id}><span>{T.fmt(chosen.date, { month: 'long' })}</span><b>{day(chosen.date).getDate()}</b><i translate="no">{T.L(chosen.name)}</i></div>
        </div>
        <div className="moon-line"><span><i className="moon-new" />{T.t('moon_new')}</span><span><i className="moon-full" />{T.t('moon_full')}</span><span><b>{T.t('moon_today')}:</b> {T.t('moon_names').split('|')[moon.index]}, {moon.lit}% {T.t('moon_lit')}</span><span>{T.t('moon_note')}</span></div>
        <a className="agenda-year-download" href={`/${lang}/calendar.ics`} download={`mandir-triloki-dhaam-${site.year}.ics`}>{T.t('ics')} ↓</a>
      </aside>}
    </div>
    <InlineSignup location="festival" lang={lang} site={site} today={today} />
    <p className="festival-calendar-note">{T.t('festival_time_note')} {T.t('calendar_why')}</p>
    <Panchang lang={lang} today={today} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': festivalEventData(occurrences, site, T) }).replace(/</g, '\u003c') }} />
    <dialog ref={dialog} className="festival-flyer-dialog" aria-label={T.t('flyer_open')} onClose={() => setPoster(null)} onClick={event => { if (event.target !== event.currentTarget) return; const b = event.currentTarget.getBoundingClientRect(); if (event.clientX < b.left || event.clientX > b.right || event.clientY < b.top || event.clientY > b.bottom) event.currentTarget.close(); }}>
      <form method="dialog"><button className="photo-dialog-close" aria-label={T.t('photo_close')}><span aria-hidden="true">×</span></button></form>
      {poster && <figure>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={poster.href} alt={poster.alt} /><figcaption>{poster.title}</figcaption></figure>}
    </dialog>
    <dialog ref={galleryDialog} className="festival-gallery-dialog" aria-label={T.t('event_gallery_open')} onClose={event => { if (event.target === event.currentTarget) setEventGallery(null); }}>
      <form method="dialog"><button className="photo-dialog-close" aria-label={T.t('photo_close')}><span aria-hidden="true">×</span></button></form>
      {eventGallery && <><h2>{eventGallery.title}</h2><p>{T.fmt(eventGallery.date, { day: 'numeric', month: 'long', year: 'numeric' })}</p><PhotoGallery lang={lang} files={eventGallery.photos} /></>}
    </dialog>
  </div></section>;
}
