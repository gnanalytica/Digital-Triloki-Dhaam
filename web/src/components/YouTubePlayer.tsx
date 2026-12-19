'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { tr } from '@/lib/i18n';
import { adjacentVideoIndex } from '@/lib/sangam-videos';
import type { Lang } from '@/lib/types';
import { FrameCarousel } from './FrameCarousel';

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

export function YouTubePlayer({ lang, videos, title, onIndexChange, portrait = false, hideCaption = false, layout = 'gallery' }: {
  lang: Lang; videos: readonly YouTubeVideo[]; title: string; onIndexChange?: (index: number) => void; portrait?: boolean; hideCaption?: boolean; layout?: 'gallery' | 'playlist';
}) {
  const T = tr(lang);
  const container = useRef<HTMLDivElement>(null);
  const player = useRef<Player | null>(null);
  const readyRef = useRef(false);
  const thumbnails = useRef<HTMLDivElement>(null);
  const indexRef = useRef(0);
  const videosRef = useRef(videos);
  const onIndexChangeRef = useRef(onIndexChange);
  videosRef.current = videos;
  onIndexChangeRef.current = onIndexChange;
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  const select = useCallback((next: number, target = player.current) => {
    const list = videosRef.current;
    indexRef.current = next;
    setIndex(next);
    onIndexChangeRef.current?.(next);
    setFailed(false);
    if (target && readyRef.current) {
      target.getIframe().title = list[next].label ?? title;
      target.loadVideoById({ videoId: list[next].id, startSeconds: list[next].start ?? 0 });
    }
  }, [title]);
  const move = useCallback((direction: -1 | 1, target = player.current) => {
    select(adjacentVideoIndex(indexRef.current, direction, videosRef.current.length), target);
  }, [select]);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    const host = container.current;
    const disclosure = host?.closest('details');
    const pauseWhenClosed = () => { if (disclosure && !disclosure.open && readyRef.current) player.current?.pauseVideo(); };
    disclosure?.addEventListener('toggle', pauseWhenClosed);
    setReady(false);
    readyRef.current = false;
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
            readyRef.current = true;
            const current = videosRef.current[indexRef.current];
            event.target.getIframe().title = current.label ?? title;
            setReady(true);
            if (current.id !== initial.id || current.start !== initial.start) event.target.loadVideoById({ videoId: current.id, startSeconds: current.start ?? 0 });
            else event.target.playVideo();
          },
          onStateChange: (event) => {
            if (cancelled) return;
            if (event.data === 1 || event.data === 2) setFailed(false);
            if (event.data === 0 && videosRef.current.length > 1) move(1, event.target);
          },
          onError: () => { if (!cancelled) { setFailed(true); } },
        },
      });
    }).catch((error: unknown) => {
      console.error('YouTube player:', error);
      if (!cancelled) setFailed(true);
    });
    return () => {
      cancelled = true;
      disclosure?.removeEventListener('toggle', pauseWhenClosed);
      readyRef.current = false;
      player.current?.destroy();
      player.current = null;
      host?.replaceChildren();
    };
  }, [open, move, title]);

  useEffect(() => {
    const strip = thumbnails.current;
    const selected = strip?.children[index] as HTMLElement | undefined;
    if (strip && selected) strip.scrollTo({ left: selected.offsetLeft - strip.offsetLeft - strip.clientWidth / 2 + selected.clientWidth / 2 });
  }, [index]);
  const video = videos[index];
  const label = video.label ?? (videos.length === 1 ? title : `${title} · ${index + 1}`);
  return <div className={`youtube-gallery inline-media${portrait ? ' inline-media-portrait' : ''}${layout === 'playlist' ? ' youtube-gallery-playlist' : ''}`}>
    <figure className="youtube-gallery-item">
      <FrameCarousel previous={T.t('video_previous')} next={T.t('video_next')} onMove={videos.length > 1 ? move : undefined} wide>
        <div className="inline-video-stage">
          {open ? <div className="sangam-video" ref={container} /> : <button type="button" className="video" aria-label={`${T.t('video_play')}: ${label}`} onClick={() => setOpen(true)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={video.thumbnail ?? `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" loading="lazy" />
            <span className="inline-play" aria-hidden="true">▶</span>
          </button>}
          {open && !ready && !failed && <span className="video-loading" role="status">YouTube…</span>}
        </div>
      </FrameCarousel>
      <figcaption className="media-caption">{!hideCaption && <span aria-live="polite">{label}</span>}{videos.length > 1 && <span>{index + 1} / {videos.length}</span>}</figcaption>
    </figure>
    {failed && <p role="status">{T.t('video_error')}</p>}
    {videos.length > 1 && <div ref={thumbnails} className="media-thumbnails" aria-label={title}>
      {videos.map((item, n) => <button key={`${item.id}-${n}`} type="button" aria-pressed={n === index} aria-label={item.label ?? `${title} · ${n + 1}`} onClick={() => select(n)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.thumbnail ?? `https://i.ytimg.com/vi/${item.id}/hqdefault.jpg`} alt="" loading="lazy" />
        <span className="media-thumbnail-number">{n + 1}</span>
        {layout === 'playlist' && <span className="media-thumbnail-label">{item.label ?? `${title} · ${n + 1}`}</span>}
      </button>)}
    </div>}
    <p className="media-external"><a href={`https://www.youtube.com/watch?v=${video.id}${video.start ? `&t=${video.start}s` : ''}`} target="_blank" rel="noopener noreferrer">{T.t('video_open')}</a></p>
  </div>;
}
