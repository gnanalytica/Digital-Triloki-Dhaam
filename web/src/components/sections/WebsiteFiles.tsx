'use client';
import { useEffect, useRef, useState } from 'react';
import { galleryPhotoLabel, mediaLabel } from '@/lib/media-labels';
import { uniqueResources } from '@/lib/resource-files';
import { tr } from '@/lib/i18n';
import { flyerDetails } from '@/lib/flyer-details';
import type { Lang } from '@/lib/types';
import type { WebsiteFile, WebsiteFiles, WebsiteFolder } from '@/lib/website-files';
import { FrameCarousel } from '../FrameCarousel';

export function PhotoGallery({ files, lang }: { files: WebsiteFile[]; lang: Lang }) {
  const T = tr(lang);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [viewing, setViewing] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const thumbnails = useRef<HTMLDivElement>(null);
  const file = files[index];
  const caption = (item: WebsiteFile) => galleryPhotoLabel(item.title, lang);
  function move(direction: -1 | 1) {
    setPlaying(false);
    setIndex((n) => (n + direction + files.length) % files.length);
  }
  useEffect(() => {
    if (!playing || viewing || files.length < 2) return;
    const timer = window.setInterval(() => setIndex((n) => (n + 1) % files.length), 6000);
    return () => window.clearInterval(timer);
  }, [files.length, playing, viewing]);
  useEffect(() => {
    const button = thumbnails.current?.children[index] as HTMLElement | undefined;
    const strip = thumbnails.current;
    if (button && strip) strip.scrollTo({ left: button.offsetLeft - strip.offsetLeft - strip.clientWidth / 2 + button.clientWidth / 2, behavior: 'auto' });
  }, [index]);
  const swipe = {
    onTouchStart: (event: React.TouchEvent) => {
      touch.current = event.touches.length === 1 ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : null;
      setPlaying(false);
    },
    onTouchEnd: (event: React.TouchEvent) => {
      const start = touch.current;
      touch.current = null;
      if (!start || !event.changedTouches[0]) return;
      const dx = event.changedTouches[0].clientX - start.x, dy = event.changedTouches[0].clientY - start.y;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) { event.preventDefault(); move(dx < 0 ? 1 : -1); }
    },
  };
  if (!file) return null;
  return <div className="gallery website-gallery photo-gallery-stage" id="photos-gallery">
    <h3>{T.t('photos_gallery')}</h3>
    <FrameCarousel previous={T.t('photo_previous')} next={T.t('photo_next')} onMove={files.length > 1 ? move : undefined} wide>
      <button type="button" className="photo-stage" {...swipe} aria-label={`${T.t('photo_enlarge')}: ${caption(file)}`} onClick={() => { setPlaying(false); setViewing(true); dialog.current?.showModal(); }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={file.href} src={file.href} alt={caption(file)} loading="lazy" />
        <span className="photo-enlarge" aria-hidden="true">⤢</span>
      </button>
    </FrameCarousel>
    <div className="media-caption"><span aria-live="polite">{caption(file)}</span><span>{index + 1} / {files.length}</span></div>
    {files.length > 1 && <div ref={thumbnails} className="media-thumbnails" aria-label={T.t('photos_gallery')}>
      {files.map((item, n) => <button key={item.href} type="button" aria-pressed={n === index} aria-label={caption(item)} onClick={() => { setPlaying(false); setIndex(n); }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.href} alt="" loading="lazy" />
      </button>)}
    </div>}
    {files.length > 1 && <div className="gallery-carousel-controls"><button type="button" aria-label={T.t(playing ? 'photo_pause' : 'photo_play')} title={T.t(playing ? 'photo_pause' : 'photo_play')} onClick={() => setPlaying((value) => !value)}><span aria-hidden="true">{playing ? 'Ⅱ' : '▶'}</span></button></div>}
    <dialog ref={dialog} className="photo-dialog photo-lightbox" aria-label={T.t('photos_gallery')} onClose={() => setViewing(false)} onKeyDown={(event) => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); move(event.key === 'ArrowLeft' ? -1 : 1); }
    }}>
      <div className="photo-dialog-toolbar"><p aria-live="polite">{index + 1} / {files.length}</p><form method="dialog"><button className="photo-dialog-close" aria-label={T.t('photo_close')}><span aria-hidden="true">×</span></button></form></div>
      <div {...swipe}><FrameCarousel previous={T.t('photo_previous')} next={T.t('photo_next')} onMove={files.length > 1 ? move : undefined} wide>
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={file.href} src={file.href} alt={caption(file)} />
          <figcaption aria-live="polite">{caption(file)}</figcaption>
        </figure>
      </FrameCarousel></div>
    </dialog>
  </div>;
}

export function Flyers({ files, lang }: { files: WebsiteFile[]; lang: Lang }) {
  const T = tr(lang);
  return (
    <div className="website-resources">
      <h3>{T.t('event_flyers')}</h3>
      <div className="website-flyers">
        {files.map((file) => {
          const details = flyerDetails(file);
          return <article className="website-flyer" key={file.href}>
            <a href={file.href} target="_blank" rel="noopener noreferrer" aria-label={`${T.t('flyer_open')}: ${details ? T.L(details.title) : file.title}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={file.href} alt="" loading="lazy" />
            </a>
            <div className="flyer-description">
              <h4>{details ? T.L(details.title) : file.title}</h4>
              {details ? <>
                <p><time dateTime={details.date}>{T.fmt(details.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</time> · {details.hours}</p>
                <p>{details.location}</p>
                <ul>{details.programme.map((item) => <li key={item.time}><b>{item.time}</b> {T.L(item.description)}</li>)}</ul>
              </> : <p>{T.t('flyer_details_pending')}</p>}
              <a href={file.href} target="_blank" rel="noopener noreferrer">{T.t('flyer_open')}</a>
            </div>
          </article>;
        })}
      </div>
    </div>
  );
}

const STUDENT_CATEGORIES: { folder: WebsiteFolder; heading: string }[] = [
  { folder: 'hindi-lessons', heading: 'hindi_materials' },
  { folder: 'hindu-basics', heading: 'hindu_materials' },
];
const KNOWLEDGE_CATEGORIES: { folder: WebsiteFolder; heading: string }[] = [
  { folder: 'hindi-basics-books', heading: 'hindi_books' },
  { folder: 'hindu-dharma-books', heading: 'hindu_books' },
];

function ResourceCards({ files, lang, categories, excludedHashes = [] }: { files: WebsiteFiles; lang: Lang; categories: typeof STUDENT_CATEGORIES; excludedHashes?: string[] }) {
  const T = tr(lang);
  const items = uniqueResources(categories.flatMap(({ folder, heading }) =>
    files[folder].map((file) => ({ ...file, heading }))), excludedHashes);
  if (!items.length) return null;
  return <div className="lessons">
    {items.map((file) => <article className="lesson" key={file.href}>
      <small>{T.t(file.heading)}</small>
      <h3>{mediaLabel(file.title, lang)}</h3>
      <a className="btn btn-line" href={file.href} target="_blank" rel="noopener noreferrer">{T.t('resource_open')}</a>
    </article>)}
  </div>;
}

export function StudentResources({ files, lang }: { files: WebsiteFiles; lang: Lang }) {
  return <ResourceCards files={files} lang={lang} categories={STUDENT_CATEGORIES} />;
}

export function ResourceCorner({ files, lang }: { files: WebsiteFiles; lang: Lang }) {
  const excludedHashes = STUDENT_CATEGORIES.flatMap(({ folder }) => files[folder]).flatMap((file) => file.contentHash ? [file.contentHash] : []);
  if (!uniqueResources(KNOWLEDGE_CATEGORIES.flatMap(({ folder }) => files[folder]), excludedHashes).length) return null;
  const T = tr(lang);
  return <section className="band band-les" id="knowledge-corner">
    <div className="wrap">
      <h2>{T.t('knowledge_corner')}</h2>
      <ResourceCards files={files} lang={lang} categories={KNOWLEDGE_CATEGORIES} excludedHashes={excludedHashes} />
    </div>
  </section>;
}
