'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { tr } from '@/lib/i18n';
import { adjacentVideoIndex } from '@/lib/sangam-videos';
import { useHorizontalCarousel } from '@/lib/useHorizontalCarousel';
import type { Lang } from '@/lib/types';

export type YouTubeVideo = { id: string; start?: number; label?: string; thumbnail?: string };
type Player = {
  playVideo(): void;
  pauseVideo(): void;
  loadVideoById(video: { videoId: string; startSeconds: number }): void;
  getIframe(): HTMLIFrameElement;
  destroy(): void;
};
type PlayerEvent = { target: Player; data: number };
type YouTube = {
  Player: new (element: HTMLElement, options: {
    host: string;
    videoId: string;
    playerVars: { playsinline: number; start: number };
    events: { onReady: (event: PlayerEvent) => void; onStateChange: (event: PlayerEvent) => void; onError: () => void };
  }) => Player;
};
declare global {
  interface Window {
    YT?: YouTube;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let youtubeAPI: Promise<YouTube> | undefined;
function loadYouTube(): Promise<YouTube> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (!youtubeAPI) {
    youtubeAPI = new Promise<YouTube>((resolve, reject) => {
      const previous = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        previous?.();
        if (window.YT?.Player) resolve(window.YT);
        else reject(new Error('YouTube player is unavailable'));
      };
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.onerror = () => reject(new Error('Could not load YouTube player'));
      document.head.appendChild(script);
    }).catch((error: unknown) => {
      youtubeAPI = undefined;
      throw error;
    });
  }
  return youtubeAPI;
}

export function YouTubePlayer({ lang, videos, title, onIndexChange }: {
  lang: Lang; videos: readonly YouTubeVideo[]; title: string; onIndexChange?: (index: number) => void;
}) {
  const T = tr(lang);
  const dialog = useRef<HTMLDialogElement>(null);
  const container = useRef<HTMLDivElement>(null);
  const player = useRef<Player | null>(null);
  const indexRef = useRef(0);
  const videosRef = useRef(videos);
  const onIndexChangeRef = useRef(onIndexChange);
  videosRef.current = videos;
  onIndexChangeRef.current = onIndexChange;
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const { track, hasOverflow, scroll } = useHorizontalCarousel(videos.length);

  const move = useCallback((direction: -1 | 1, target = player.current) => {
    if (!target) return;
    const list = videosRef.current;
    const next = adjacentVideoIndex(indexRef.current, direction, list.length);
    indexRef.current = next;
    setIndex(next);
    onIndexChangeRef.current?.(next);
    setPlaying(false);
    setFailed(false);
    target.getIframe().title = list[next].label ?? title;
    target.loadVideoById({ videoId: list[next].id, startSeconds: list[next].start ?? 0 });
  }, [title]);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    const host = container.current;
    setReady(false);
    setPlaying(false);
    setFailed(false);
    loadYouTube().then((YT) => {
      if (cancelled || !host) return;
      const element = document.createElement('div');
      host.appendChild(element);
      const initial = videosRef.current[indexRef.current];
      player.current = new YT.Player(element, {
        host: 'https://www.youtube-nocookie.com',
        videoId: initial.id,
        playerVars: { playsinline: 1, start: initial.start ?? 0 },
        events: {
          onReady: (event) => {
            if (cancelled) return;
            event.target.getIframe().title = initial.label ?? title;
            setReady(true);
            event.target.playVideo();
          },
          onStateChange: (event) => {
            if (cancelled) return;
            setPlaying(event.data === 1);
            if (event.data === 1 || event.data === 2) setFailed(false);
            if (event.data === 0 && videosRef.current.length > 1) move(1, event.target);
          },
          onError: () => { if (!cancelled) { setPlaying(false); setFailed(true); } },
        },
      });
    }).catch((error: unknown) => {
      console.error('YouTube player:', error);
      if (!cancelled) setFailed(true);
    });
    return () => {
      cancelled = true;
      player.current?.destroy();
      player.current = null;
      host?.replaceChildren();
    };
  }, [open, move, title]);

  const video = videos[index];
  return <div className="youtube-gallery">
    {hasOverflow && <div className="gallery-carousel-controls youtube-gallery-controls">
      <button type="button" aria-label={T.t('video_previous')} title={T.t('video_previous')} onClick={() => scroll(-1)}><span aria-hidden="true">‹</span></button>
      <button type="button" aria-label={T.t('video_next')} title={T.t('video_next')} onClick={() => scroll(1)}><span aria-hidden="true">›</span></button>
    </div>}
    <div ref={track} className="website-gallery-track" role="region" aria-label={title} tabIndex={0}>
      {videos.map((item, n) => {
        const label = item.label ?? (videos.length === 1 ? title : `${title} · ${n + 1}`);
        return <figure className="youtube-gallery-item" key={`${item.id}-${n}`}>
          <button type="button" className="video" aria-label={`${T.t('video_play')}: ${label}`} onClick={() => {
            if (!dialog.current) throw new Error('Video dialog is unavailable');
            indexRef.current = n;
            setIndex(n);
            onIndexChangeRef.current?.(n);
            dialog.current.showModal();
            setOpen(true);
          }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.thumbnail ?? `https://i.ytimg.com/vi/${item.id}/hqdefault.jpg`} alt="" loading="lazy" />
          </button>
          <figcaption>{label}</figcaption>
        </figure>;
      })}
    </div>
    <dialog ref={dialog} className="photo-dialog youtube-dialog" aria-label={video.label ?? title} onClose={() => setOpen(false)}>
      <form method="dialog"><button className="photo-dialog-close" aria-label={T.t('video_close')} title={T.t('video_close')}><span aria-hidden="true">×</span></button></form>
      {open && <div className="sangam-video" ref={container} />}
      {failed && <p role="status">{T.t('video_error')}</p>}
      <div className="gallery-carousel-controls">
        {videos.length > 1 && <button type="button" disabled={!ready} aria-label={T.t('video_previous')} title={T.t('video_previous')} onClick={() => move(-1)}><span aria-hidden="true">‹</span></button>}
        <button type="button" disabled={!ready} aria-label={T.t(playing ? 'video_pause' : 'video_play')} title={T.t(playing ? 'video_pause' : 'video_play')} onClick={() => playing ? player.current?.pauseVideo() : player.current?.playVideo()}><span aria-hidden="true">{playing ? 'Ⅱ' : '▶'}</span></button>
        {videos.length > 1 && <button type="button" disabled={!ready} aria-label={T.t('video_next')} title={T.t('video_next')} onClick={() => move(1)}><span aria-hidden="true">›</span></button>}
        {videos.length > 1 && <span aria-live="polite">{index + 1} / {videos.length}</span>}
      </div>
      <p><a href={`https://www.youtube.com/watch?v=${video.id}${video.start ? `&t=${video.start}s` : ''}`} target="_blank" rel="noopener noreferrer">{T.t('video_open')}</a></p>
    </dialog>
  </div>;
}
