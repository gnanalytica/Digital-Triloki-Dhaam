'use client';
import { useEffect, useState } from 'react';
import { tr } from '@/lib/i18n';
import type { Lang } from '@/lib/types';
import type { WebsiteFile } from '@/lib/website-files';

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
    <div className="gallery website-gallery">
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

export function FileLinks({ files, lang, heading }: { files: WebsiteFile[]; lang: Lang; heading: string }) {
  if (!files.length) return null;
  return <div className="website-resources">
    <h3>{tr(lang).t(heading)}</h3>
    <ul>{files.map((file) => <li key={file.href}><a href={file.href} target="_blank" rel="noopener noreferrer">{file.title}</a></li>)}</ul>
  </div>;
}
