'use client';
import { useEffect, useRef, useState } from 'react';
import { tr } from '@/lib/i18n';
import type { Lang, Site } from '@/lib/types';
import { ContactForm } from '../ContactForm';

type Player = {
  playVideo(): void;
  pauseVideo(): void;
  nextVideo(): void;
  previousVideo(): void;
  getPlaylist(): string[] | null;
  getPlaylistIndex(): number;
  getIframe(): HTMLIFrameElement;
  destroy(): void;
};
type PlayerEvent = { target: Player; data: number };
type YouTube = {
  Player: new (element: HTMLElement, options: {
    host: string;
    playerVars: { listType: string; list: string; playsinline: number };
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
    youtubeAPI = new Promise((resolve, reject) => {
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
    });
  }
  return youtubeAPI;
}

export function Sangam({ lang, site }: { lang: Lang; site: Site }) {
  const T = tr(lang);
  const container = useRef<HTMLDivElement>(null);
  const player = useRef<Player | null>(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState<{ index: number; total: number } | null>(null);
  const [failed, setFailed] = useState(false);
  const [voice, setVoice] = useState(false);

  useEffect(() => {
    let cancelled = false;
    function update(target: Player) {
      const list = target.getPlaylist();
      const index = target.getPlaylistIndex();
      if (list?.length && index >= 0) setPosition({ index: index + 1, total: list.length });
    }
    loadYouTube().then((YT) => {
      if (cancelled || !container.current) return;
      const element = document.createElement('div');
      container.current.appendChild(element);
      player.current = new YT.Player(element, {
        host: 'https://www.youtube-nocookie.com',
        playerVars: { listType: 'playlist', list: 'PLYeHI8BWQAeo', playsinline: 1 },
        events: {
          onReady: (event) => {
            event.target.getIframe().title = T.t('sangam_playlist');
            setReady(true);
            update(event.target);
          },
          onStateChange: (event) => {
            setPlaying(event.data === 1);
            if (event.data === 1 || event.data === 2) setFailed(false);
            update(event.target);
          },
          onError: () => setFailed(true),
        },
      });
    }).catch((error: unknown) => {
      console.error('Sangam YouTube player:', error);
      if (!cancelled) setFailed(true);
    });
    return () => {
      cancelled = true;
      player.current?.destroy();
      player.current = null;
    };
  }, [lang]);

  return <section className="band" id="sangam">
    <div className="wrap voices">
      <h2>Sangam — {T.t('voices_h')}</h2>
      <div className="sangam-layout">
        <div>
          <div className="sangam-video" ref={container} />
          {failed && <p role="status">{T.t('sangam_error')}</p>}
          <div className="website-gallery-controls">
            <button type="button" disabled={!ready} onClick={() => player.current?.previousVideo()}>{T.t('video_previous')}</button>
            <button type="button" disabled={!ready} onClick={() => playing ? player.current?.pauseVideo() : player.current?.playVideo()}>{T.t(playing ? 'video_pause' : 'video_play')}</button>
            <button type="button" disabled={!ready} onClick={() => player.current?.nextVideo()}>{T.t('video_next')}</button>
            {position && <span>{position.index} / {position.total}</span>}
          </div>
          <p><a href="https://www.youtube.com/playlist?list=PLYeHI8BWQAeo" target="_blank" rel="noopener noreferrer">{T.t('sangam_playlist')}</a></p>
        </div>
        <div className="sangam-story">
          <h3>{T.t('sangam_story_h')}</h3>
          <p>{T.t('sangam_desc')}</p>
          <p>{T.t('sangam_story_p')}</p>
          <p><button type="button" className="btn" aria-expanded={voice} aria-controls="voice-form" onClick={() => setVoice(!voice)}>{T.t('voices_cta')}</button></p>
          <ContactForm lang={lang} kind="story" phone={site.temple.phone} email={site.temple.email} id="voice-form" hidden={!voice}>
            <label><span>{T.t('f_name')}</span><input type="text" name="name" required autoComplete="name" /></label>
            <label><span>{T.t('f_contact')}</span><input type="text" name="contact" required /></label>
            <label><span>{T.t('f_message')}</span><textarea name="message" required /></label>
            <div className="checks"><label><input type="checkbox" name="consent" value="yes" required /><span>{T.t('voices_consent')}</span></label></div>
            <button className="btn">{T.t('f_send')}</button>
          </ContactForm>
        </div>
      </div>
    </div>
  </section>;
}
