'use client';
import { useEffect, useRef, useState } from 'react';
import { tr } from '@/lib/i18n';
import { flyerDetails } from '@/lib/flyer-details';
import { useHorizontalCarousel } from '@/lib/useHorizontalCarousel';
import type { Lang } from '@/lib/types';
import type { WebsiteFile, WebsiteFiles, WebsiteFolder } from '@/lib/website-files';

export function PhotoGallery({ files, lang }: { files: WebsiteFile[]; lang: Lang }) {
  const T = tr(lang);
  const [playing, setPlaying] = useState(false);
  const [viewing, setViewing] = useState(false);
  const [selected, setSelected] = useState<WebsiteFile | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const { track, hasOverflow, scroll: scrollGallery } = useHorizontalCarousel(files.length);

  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(true);
  }, []);
  useEffect(() => {
    if (!playing || viewing || !hasOverflow) return;
    const timer = window.setInterval(() => scrollGallery(1), 5000);
    return () => window.clearInterval(timer);
  }, [hasOverflow, playing, scrollGallery, viewing]);

  return (
    <div className="gallery website-gallery" id="photos-gallery">
      <div className="gallery-heading">
        <h3>{T.t('photos_gallery')}</h3>
        {hasOverflow && <div className="gallery-carousel-controls">
          <button type="button" aria-label={T.t('photo_previous')} title={T.t('photo_previous')} onClick={() => scrollGallery(-1)}><span aria-hidden="true">‹</span></button>
          <button type="button" aria-label={T.t(playing ? 'photo_pause' : 'photo_play')} title={T.t(playing ? 'photo_pause' : 'photo_play')} onClick={() => setPlaying((value) => !value)}><span aria-hidden="true">{playing ? 'Ⅱ' : '▶'}</span></button>
          <button type="button" aria-label={T.t('photo_next')} title={T.t('photo_next')} onClick={() => scrollGallery(1)}><span aria-hidden="true">›</span></button>
        </div>}
      </div>
      <div ref={track} className="website-gallery-track" role="region" aria-label={T.t('photos_gallery')} tabIndex={0} onWheel={() => setPlaying(false)} onTouchMove={() => setPlaying(false)} onKeyDown={() => setPlaying(false)}>
        {files.map((file) => <figure className="website-gallery-item" key={file.href}>
          <button type="button" className="website-gallery-frame" aria-label={`${T.t('photo_enlarge')}: ${file.title}`} onClick={() => {
            if (!dialog.current) throw new Error('Photo dialog is unavailable');
            setSelected(file);
            dialog.current.showModal();
            setViewing(true);
          }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={file.href} alt="" loading="lazy" />
          </button>
          <figcaption>{file.title}</figcaption>
        </figure>)}
      </div>
      <dialog ref={dialog} className="photo-dialog" aria-label={selected ? `${T.t('photo_enlarge')}: ${selected.title}` : T.t('photo_enlarge')} onClose={() => setViewing(false)} onKeyDown={(event) => {
        if (event.key === 'Escape') { event.preventDefault(); event.currentTarget.close(); }
      }}>
        <form method="dialog"><button className="photo-dialog-close" aria-label={T.t('photo_close')} title={T.t('photo_close')}><span aria-hidden="true">×</span></button></form>
        {selected && <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={selected.href} alt={selected.title} />
          <figcaption>{selected.title}</figcaption>
        </figure>}
      </dialog>
    </div>
  );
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

function ResourceCards({ files, lang, categories }: { files: WebsiteFiles; lang: Lang; categories: typeof STUDENT_CATEGORIES }) {
  const T = tr(lang);
  const items = categories.flatMap(({ folder, heading }) =>
    files[folder].map((file) => ({ ...file, heading })));
  if (!items.length) return null;
  return <div className="lessons">
    {items.map((file) => <article className="lesson" key={file.href}>
      <small>{T.t(file.heading)}</small>
      <h3>{file.title.replace(/_/g, ' ')}</h3>
      <a className="btn btn-line" href={file.href} target="_blank" rel="noopener noreferrer">{T.t('resource_open')}</a>
    </article>)}
  </div>;
}

export function StudentResources({ files, lang }: { files: WebsiteFiles; lang: Lang }) {
  return <ResourceCards files={files} lang={lang} categories={STUDENT_CATEGORIES} />;
}

export function ResourceCorner({ files, lang }: { files: WebsiteFiles; lang: Lang }) {
  if (!KNOWLEDGE_CATEGORIES.some(({ folder }) => files[folder].length)) return null;
  const T = tr(lang);
  return <section className="band band-les" id="knowledge-corner">
    <div className="wrap">
      <h2>{T.t('knowledge_corner')}</h2>
      <ResourceCards files={files} lang={lang} categories={KNOWLEDGE_CATEGORIES} />
    </div>
  </section>;
}
