'use client';
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import extras from '@/data/extras.json';
import { tr } from '@/lib/i18n';
import { MURTI_OUTLINES } from '@/lib/murti-outlines';
import { murtiSwipeStep } from '@/lib/murti-navigation';
import type { Lang, Tr } from '@/lib/types';
import { G } from './Gloss';

const MURTIS = extras.murtis as { name: Tr; body: Tr }[];
const imageSource = (index: number) => index === 0 ? '/assets/altar.jpg' : `/assets/murtis/${PORTRAITS[index - 1]}.webp`;
const PORTRAITS = ['krishna', 'radha', 'ram', 'sita', 'hanuman', 'vishnu', 'lakshmi', 'durga', 'shiva', 'parvati', 'ganesh', 'saraswati', 'kali'];

/** Temple-photo portraits, shared by the welcome and visit pages. */
export function MurtiViewer({ lang, compact = false }: { lang: Lang; compact?: boolean }) {
  const T = tr(lang);
  const [spot, setSpot] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [direction, setDirection] = useState(1);
  const viewer = useRef<HTMLDivElement>(null);
  const gesture = useRef<{ x: number; y: number; id: number } | null>(null);
  const request = useRef(0);
  const selected = useRef(0);
  const portraitStrip = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = viewer.current;
    if (!el) return;
    const resize = new ResizeObserver(([entry]) => el.style.setProperty('--altar-width', `${entry.contentRect.width}px`));
    resize.observe(el);
    return () => { resize.disconnect(); request.current++; };
  }, []);
  useEffect(() => {
    if (previous === null) return;
    const timer = window.setTimeout(() => setPrevious(null), 360);
    return () => window.clearTimeout(timer);
  }, [spot, previous]);
  useEffect(() => {
    // Warm only neighbouring images so a swipe does not reveal an empty frame.
    for (const index of [spot - 1, spot + 1]) {
      if (index < 0 || index > MURTIS.length) continue;
      const image = new Image();
      image.src = imageSource(index);
      void image.decode().catch(() => undefined);
    }
  }, [spot]);

  const choose = async (index: number) => {
    const from = selected.current;
    const next = Math.max(0, Math.min(MURTIS.length, index));
    if (next === from) return;
    const token = ++request.current;
    const image = new Image();
    image.src = imageSource(next);
    try { await image.decode(); } catch { return; }
    if (token !== request.current) return;
    setPrevious(window.matchMedia('(prefers-reduced-motion: reduce)').matches ? null : from);
    setDirection(next > from ? 1 : -1);
    selected.current = next;
    setSpot(next);
  };
  const move = (delta: number) => choose(selected.current + delta);
  useEffect(() => {
    const strip = portraitStrip.current;
    const active = strip?.querySelector<HTMLButtonElement>('[aria-pressed="true"]');
    if (!strip || !active) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
    strip.scrollTo({ left: active.offsetLeft - strip.offsetLeft - (strip.clientWidth - active.clientWidth) / 2, behavior: motion });
  }, [spot]);
  const finishSwipe = (event: PointerEvent<HTMLDivElement>) => {
    const start = gesture.current;
    gesture.current = null;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x, dy = event.clientY - start.y;
    const step = murtiSwipeStep(dx, dy);
    if (step) void move(step);
  };
  const murti = spot > 0 ? MURTIS[spot - 1] : null;
  const name = murti ? T.L(murti.name) : T.t('altar_overview_title');
  const description = murti ? T.L(murti.body) : T.t('altar_overview_description');
  const source = imageSource(spot);

  return <div ref={viewer} style={{ '--slide-direction': direction } as CSSProperties} className={'altar-viewer altar-portraits' + (compact ? ' altar-compact' : '') + (spot === 0 ? ' altar-overview' : '')}>
    <div className={'murti-stage' + (spot === 0 ? ' altar-panorama' : '')} tabIndex={0} role="group" aria-label={T.t('murti_browse')} onKeyDown={event => { if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); void move(event.key === 'ArrowRight' ? 1 : -1); } }}
      onPointerDown={(event) => {
        if (event.pointerType === 'mouse' || !event.isPrimary || (event.target instanceof Element && event.target.closest('button, [role="button"]'))) return;
        gesture.current = { x: event.clientX, y: event.clientY, id: event.pointerId };
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerUp={finishSwipe}
      onPointerCancel={() => { gesture.current = null; }}
    >
      <div className="murti-gold" aria-hidden="true"><i /><i /></div>
      {previous !== null && <div key={`old-${spot}`} className={'murti-slide murti-slide-out' + (previous === 0 ? ' murti-slide-panorama' : '')} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={previous === 0 ? 'altar-full-photo' : 'murti-cutout'} src={imageSource(previous)} alt="" draggable={false} />
      </div>}
      <div key={source} className={'murti-slide' + (spot === 0 ? ' murti-slide-panorama' : '') + (previous !== null ? ' murti-slide-in' : '')}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {spot === 0 ? <div className="altar-interactive-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="altar-full-photo" src={source} alt={T.t('altar_alt')} loading={compact ? 'eager' : 'lazy'} decoding="async" draggable={false} />
          <svg className="altar-hotspots altar-figure-map" viewBox="0 0 1000 427.083" role="group" aria-label={T.t('murti_browse')}>
            {MURTI_OUTLINES.map((outline, index) => {
              const label = T.L(MURTIS[index].name);
              const x = Math.max(75, Math.min(925, extras.spots[index][0] * 10));
              return <g key={index} className="altar-figure" role="button" tabIndex={0} aria-label={label} onClick={() => { void choose(index + 1); }} onKeyDown={event => {
                if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); void choose(index + 1); }
              }}>
                <path className="altar-figure-contour" d={outline} vectorEffect="non-scaling-stroke" />
                <g className="altar-figure-name" aria-hidden="true" transform={`translate(${x} 122)`}>
                  <rect x={-70} y={-20} width={140} height={30} rx={5} />
                  <text textAnchor="middle" dominantBaseline="middle" y={-4} className="notranslate">{label}</text>
                </g>
              </g>;
            })}
          </svg>
        </div> : <img className="murti-cutout" src={source} alt={name} loading={compact ? 'eager' : 'lazy'} decoding="async" draggable={false} />}
      </div>
    </div>
    <div ref={portraitStrip} className="murti-portrait-strip" role="group" aria-label={T.t('murti_browse')}>
      {Array.from({ length: MURTIS.length + 1 }, (_, index) => {
        const label = index === 0 ? T.t('altar_overview_title') : T.L(MURTIS[index - 1].name);
        return <button key={index} type="button" aria-pressed={spot === index} onClick={() => { void choose(index); }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <span className={'murti-thumb' + (index === 0 ? ' murti-thumb-temple' : '')}><img src={imageSource(index)} alt="" loading="lazy" draggable={false} /></span>
          <span translate="no">{label}</span>
        </button>;
      })}
    </div>
    <div className="altar-caption">
      {spot > 0 && <button type="button" className="altar-back" onClick={() => { void choose(0); }}><span aria-hidden="true">←</span>{T.t('murti_back')}</button>}
      <div className="altar-meta">
        <div className="altar-name" aria-live="polite" translate="no" key={spot}><h3>{name}</h3></div>
        <div className="altar-controls" role="group" aria-label={T.t('murti_browse')}>
          <span className="altar-count">{spot + 1} / {MURTIS.length + 1}</span>
          <button type="button" disabled={spot === 0} aria-label={T.t('murti_previous')} onClick={() => { void move(-1); }}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" /></svg></button>
          <button type="button" disabled={spot === MURTIS.length} aria-label={T.t('murti_next')} onClick={() => { void move(1); }}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10 6 6 6-6 6" /></svg></button>
        </div>
      </div>
      <p className="altar-description" aria-live="polite" translate="no" key={spot}><G lang={lang}>{description}</G></p>
    </div>
  </div>;
}
