'use client';
import { useState } from 'react';
import { tr } from '@/lib/i18n';
import { SANGAM_VIDEOS } from '@/lib/sangam-videos';
import type { Lang, Site } from '@/lib/types';
import { ContactForm } from '../ContactForm';
import { YouTubePlayer } from '../YouTubePlayer';

const VIDEOS = SANGAM_VIDEOS.map((id) => ({ id }));

export function Sangam({ lang, site }: { lang: Lang; site: Site }) {
  const T = tr(lang);
  const [voice, setVoice] = useState(false);
  return <section className="band" id="sangam">
    <div className="wrap voices">
      <h2>{T.t('sangam_title')} — {T.t('voices_h')}</h2>
      <div className="sangam-layout">
        <div>
          <YouTubePlayer lang={lang} videos={VIDEOS} title={T.t('sangam_playlist')} />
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
