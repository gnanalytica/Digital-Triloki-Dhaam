'use client';
import { useEffect, useRef, useState } from 'react';
import { tr } from '@/lib/i18n';
import { flyerDetails } from '@/lib/flyer-details';
import { movePhotoOffset, photoGalleryCopies, wrapPhotoOffset } from '@/lib/photo-gallery';
import type { Lang } from '@/lib/types';
import type { WebsiteFile, WebsiteFiles, WebsiteFolder } from '@/lib/website-files';
import { FrameCarousel } from '../FrameCarousel';

export function PhotoGallery({ files, lang }: { files: WebsiteFile[]; lang: Lang }) {
  const T = tr(lang);
  const [playing, setPlaying] = useState(false);
  const [viewing, setViewing] = useState(false);
  const [selected, setSelected] = useState<WebsiteFile | null>(null);
  const [copies, setCopies] = useState(files.length > 1 ? 2 : 1);
  const dialog = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const step = useRef(0);
  const position = useRef(0);

  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(true);
  }, []);
  useEffect(() => {
    const element = track.current;
    if (!element || files.length < 2) return;
    const measure = () => {
      const first = element.children[0], second = element.children[1];
      if (!first || !second) return;
      const distance = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
      if (distance <= 0) return;
      step.current = distance;
      setCopies(photoGalleryCopies(element.clientWidth, distance * files.length));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    measure();
    return () => observer.disconnect();
  }, [files.length]);

  useEffect(() => {
    const element = track.current;
    if (!element || !playing || viewing || files.length < 2) return;
    position.current = element.scrollLeft;
    let previous: number | undefined;
    let frame: number;
    const animate = (time: number) => {
      if (previous !== undefined && step.current > 0) {
        position.current = wrapPhotoOffset(position.current + Math.min(time - previous, 100) * 0.03, step.current * files.length);
        element.scrollLeft = position.current;
      }
      previous = time;
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [files.length, playing, viewing]);

  function move(direction: -1 | 1) {
    const element = track.current;
    if (!element || step.current <= 0) return;
    position.current = movePhotoOffset(element.scrollLeft, step.current, files.length, direction);
    element.scrollLeft = position.current;
  }

  return (
    <div className="gallery website-gallery" id="photos-gallery">
      <h3>{T.t('photos_gallery')}</h3>
      <FrameCarousel previous={T.t('photo_previous')} next={T.t('photo_next')} onMove={files.length > 1 ? move : undefined} wide>
        <div ref={track} className="photo-flow" role="region" aria-label={T.t('photos_gallery')} onWheel={() => setPlaying(false)} onTouchMove={() => setPlaying(false)} onFocusCapture={(event) => {
          if (event.target.matches(':focus-visible')) setPlaying(false);
        }}>
          {Array.from({ length: copies }, (_, copy) => files.map((file, index) => <figure className="photo-flow-item" key={`${copy}-${file.href}`} aria-hidden={copy > 0 || undefined}>
            <button type="button" className="website-gallery-frame" aria-label={`${T.t('photo_enlarge')}: ${file.title}`} tabIndex={copy > 0 ? -1 : undefined} data-photo-original={copy === 0 ? index : undefined} onClick={() => {
              if (!dialog.current) throw new Error('Photo dialog is unavailable');
              if (copy > 0) {
                const original = track.current?.querySelector<HTMLButtonElement>(`[data-photo-original="${index}"]`);
                if (!track.current || !original || step.current <= 0) throw new Error('Original photo is unavailable');
                position.current = index * step.current;
                track.current.scrollLeft = position.current;
                original.focus({ preventScroll: true });
              }
              setSelected(file);
              dialog.current.showModal();
              setViewing(true);
            }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={file.href} alt="" loading="lazy" />
            </button>
            <figcaption>{file.title}</figcaption>
          </figure>))}
        </div>
      </FrameCarousel>
      {files.length > 1 && <div className="gallery-carousel-controls">
        <button type="button" aria-label={T.t(playing ? 'photo_pause' : 'photo_play')} title={T.t(playing ? 'photo_pause' : 'photo_play')} onClick={() => setPlaying((value) => !value)}><span aria-hidden="true">{playing ? 'Ⅱ' : '▶'}</span></button>
      </div>}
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
