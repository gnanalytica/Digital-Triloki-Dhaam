'use client';
import { useEffect, useRef, useState } from 'react';
import { tr } from '@/lib/i18n';
import { adjacentVideoIndex } from '@/lib/sangam-videos';
import type { Lang } from '@/lib/types';

export type YouTubeVideo = { id: string; start?: number };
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
  const container = useRef<HTMLDivElement>(null);
  const player = useRef<Player | null>(null);
  const indexRef = useRef(0);
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  function move(direction: -1 | 1, target = player.current) {
    if (!target) return;
    const next = adjacentVideoIndex(indexRef.current, direction, videos.length);
    indexRef.current = next;
    setIndex(next);
    onIndexChange?.(next);
    setPlaying(false);
    setFailed(false);
    target.loadVideoById({ videoId: videos[next].id, startSeconds: videos[next].start ?? 0 });
  }

  useEffect(() => {
    let cancelled = false;
    setReady(false);
    setPlaying(false);
    setFailed(false);
    loadYouTube().then((YT) => {
      if (cancelled || !container.current) return;
      const element = document.createElement('div');
      container.current.appendChild(element);
      const initial = videos[indexRef.current];
      player.current = new YT.Player(element, {
        host: 'https://www.youtube-nocookie.com',
        videoId: initial.id,
        playerVars: { playsinline: 1, start: initial.start ?? 0 },
        events: {
          onReady: (event) => {
            if (cancelled) return;
            event.target.getIframe().title = title;
            setReady(true);
          },
          onStateChange: (event) => {
            if (cancelled) return;
            setPlaying(event.data === 1);
            if (event.data === 1 || event.data === 2) setFailed(false);
            if (event.data === 0) move(1, event.target);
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
    };
  }, [lang, videos, title, onIndexChange]);

  const video = videos[index];
  return <div>
    <div className="sangam-video" ref={container} />
    {failed && <p role="status">{T.t('sangam_error')}</p>}
    <div className="website-gallery-controls">
      <button type="button" disabled={!ready} onClick={() => move(-1)}>{T.t('video_previous')}</button>
      <button type="button" disabled={!ready} onClick={() => playing ? player.current?.pauseVideo() : player.current?.playVideo()}>{T.t(playing ? 'video_pause' : 'video_play')}</button>
      <button type="button" disabled={!ready} onClick={() => move(1)}>{T.t('video_next')}</button>
      <span aria-live="polite">{index + 1} / {videos.length}</span>
    </div>
    <p><a href={`https://www.youtube.com/watch?v=${video.id}${video.start ? `&t=${video.start}s` : ''}`} target="_blank" rel="noopener noreferrer">{T.t('video_open')}</a></p>
  </div>;
}
