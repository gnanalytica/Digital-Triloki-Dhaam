'use client';
import { useEffect, useState } from 'react';
import { tr } from '@/lib/i18n';
import type { Lang } from '@/lib/types';
import type { WebsiteFile, WebsiteFiles, WebsiteFolder } from '@/lib/website-files';

export function PhotoGallery({ files, lang }: { files: WebsiteFile[]; lang: Lang }) {
  const T = tr(lang);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(true);
  }, []);
  useEffect(() => {
    if (!playing || files.length < 2) return;
    const timer = window.setInterval(() => setIndex((n) => (n + 1) % files.length), 5000);
    return () => window.clearInterval(timer);
  }, [files.length, playing]);

  const current = index % files.length;
  const file = files[current];
  return (
    <div className="gallery website-gallery" id="photos-gallery">
      <h3>{T.t('photos_gallery')}</h3>
      <figure>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={file.href} alt={file.title} />
        <figcaption>{file.title}</figcaption>
      </figure>
      {files.length > 1 && <div className="website-gallery-controls">
        <button type="button" onClick={() => setIndex((n) => (n + files.length - 1) % files.length)}>{T.t('photo_previous')}</button>
        <button type="button" onClick={() => setPlaying((value) => !value)}>{T.t(playing ? 'photo_pause' : 'photo_play')}</button>
        <button type="button" onClick={() => setIndex((n) => (n + 1) % files.length)}>{T.t('photo_next')}</button>
        <span>{current + 1} / {files.length}</span>
      </div>}
    </div>
  );
}

export function Flyers({ files, lang }: { files: WebsiteFile[]; lang: Lang }) {
  const T = tr(lang);
  return (
    <div className="website-resources">
      <h3>{T.t('event_flyers')}</h3>
      <div className="website-flyers">
        {files.map((file) => <figure key={file.href}>
          <a href={file.href} target="_blank" rel="noopener noreferrer">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={file.href} alt={file.title} loading="lazy" />
          </a>
          <figcaption>{file.title}</figcaption>
        </figure>)}
      </div>
    </div>
  );
}

const RESOURCE_CATEGORIES: { folder: WebsiteFolder; heading: string }[] = [
  { folder: 'hindi-lessons', heading: 'hindi_materials' },
  { folder: 'hindu-basics', heading: 'hindu_materials' },
  { folder: 'hindi-curriculum', heading: 'hindi_curriculum' },
  { folder: 'hindi-basics-books', heading: 'hindi_books' },
  { folder: 'hindu-dharma-books', heading: 'hindu_books' },
];

export function ResourceCorner({ files, lang }: { files: WebsiteFiles; lang: Lang }) {
  const T = tr(lang);
  const items = RESOURCE_CATEGORIES.flatMap(({ folder, heading }) =>
    files[folder].map((file) => ({ ...file, heading })));
  if (!items.length) return null;
  return <section className="band band-les" id="knowledge-corner">
    <div className="wrap">
      <h2>{T.t('knowledge_corner')}</h2>
      <div className="lessons">
        {items.map((file) => <article className="lesson" key={file.href}>
          <small>{T.t(file.heading)}</small>
          <h3>{file.title.replace(/_/g, ' ')}</h3>
          <a className="btn btn-line" href={file.href} target="_blank" rel="noopener noreferrer">{T.t('resource_open')}</a>
        </article>)}
      </div>
    </div>
  </section>;
}
