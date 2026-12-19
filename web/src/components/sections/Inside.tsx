'use client';
import { useState } from 'react';
import extras from '@/data/extras.json';
import { tr } from '@/lib/i18n';
import type { Lang, Site, Tr } from '@/lib/types';
import { G } from '../Gloss';
import { YouTubePlayer } from '../YouTubePlayer';

// The murtis are listed in the order supplied for the altar photograph. The general descriptions need the pandit's
// check, and the pandit will add a video for each.
const MURTIS = extras.murtis as { name: Tr; body: Tr }[];
const PARKING_VIDEO = [{ id: 'kGwoHtNhrU0' }];
const ROUTE_VIDEO = [{ id: 'kYCeOv0Q8Jw' }];

/** Inside the mandir: the altar with numbered murtis and the people. */
export function Inside({ lang, site }: { lang: Lang; site: Site }) {
  const T = tr(lang);
  const [spot, setSpot] = useState(0);
  return (
    <section className="band band-in" id="binnen">
      <div className="wrap">
        <h2>{T.t('in_h')}</h2>
        <p className="lead" style={{ marginTop: 12 }}>{T.t('in_p')}</p>
        <div className="murtis">
          <div className="murti-photo" role="region" aria-label={T.t('altar_alt')} tabIndex={0}>
            <div className="murti-map">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/altar.jpg" alt={T.t('altar_alt')} width={3840} height={1640} loading="lazy" />
              <div>
                {(extras.spots as number[][]).map((s, n) => (
                  <button key={n} type="button" className="spot" aria-pressed={n === spot} aria-label={T.L(MURTIS[n].name)} style={{ left: s[0] + '%', top: s[1] + '%' }} onClick={() => setSpot(n)}>{n + 1}</button>
                ))}
              </div>
            </div>
          </div>
          <div id="murti-info" aria-live="polite">
            {/* The key remounts the card for each murti, so its text is always fresh even when a browser's
                translate feature or an extension has replaced the text on the page. */}
            <div className="murti-card" key={spot} translate="no">
              <small>{T.t('spot_t')} {spot + 1} / {MURTIS.length}</small>
              <h3>{T.L(MURTIS[spot].name)}</h3>
              <p><G lang={lang}>{T.L(MURTIS[spot].body)}</G></p>
              <div className="murti-pick" role="group">
                {MURTIS.map((m, n) => <button key={m.name.nl} type="button" className="chip-m" aria-pressed={n === spot} onClick={() => setSpot(n)}>{T.L(m.name)}</button>)}
              </div>
            </div>
          </div>
        </div>

        <h3 className="sub">{T.t('ppl_h')}</h3>
        <div className="people">
          <article className="person pandit">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/pandit-vinay.jpg" alt="Pandit Vinay Narain" width={800} height={1000} loading="lazy" />
            <div><h4>Pandit Vinay Narain</h4><small>{T.t('ppl_role')}</small><p>{T.t('ppl_bio')}</p>
            {site.pandit && (<>
              <p>{T.t('ppl_follow')}</p>
              <ul className="pandit-links">
                {([['instagram', 'ic-ig-color', 'Instagram', 'ppl_short'], ['tiktok', 'ic-tt', 'TikTok', 'ppl_short'], ['youtube', 'ic-yt-red', 'YouTube', 'ppl_long'], ['facebook', 'ic-fb-color', 'Facebook', 'ppl_talk']] as const).map(([key, icon, label, about]) => {
                  const href = site.pandit?.[key];
                  return href && <li key={key}><a target="_blank" rel="noopener" href={href}><svg aria-hidden="true"><use href={'#' + icon} /></svg><span><b>{label}</b><span>{T.t(about)}</span></span></a></li>;
                })}
              </ul>
              <p>{T.t('ppl_share')}</p>
            </>)}
            </div>
          </article>
          <article className="person profile">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/krishna-didiji.jpg" alt="Pandita Krishna Didi Ji" width={1200} height={1600} loading="lazy" />
            <div><h4>Pandita Krishna Didi Ji</h4><p>{T.t('ppl_krishna_bio')}</p>
              {site.pandita?.facebook && <ul className="pandit-links"><li><a target="_blank" rel="noopener" href={site.pandita.facebook}><svg aria-hidden="true"><use href="#ic-fb-color" /></svg><span><b>Facebook</b><span>{T.t('ppl_talk')}</span></span></a></li></ul>}
            </div>
          </article>
          <article className="person profile">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/raghav-panditji.jpg" alt="Pandit Raghav Narain" width={1200} height={1600} loading="lazy" />
            <div><h4>Pandit Raghav Narain</h4><p>{T.t('ppl_raghav_bio')}</p></div>
          </article>
        </div>

      </div>
    </section>
  );
}

export function GettingThere({ lang, site }: { lang: Lang; site: Site }) {
  const T = tr(lang), x = site.temple;
  return (
    <section className="band" id="getting-there">
      <div className="wrap">
        <h2>{T.t('prac_h')}</h2>
        <div className="practical">
          <div>
            <h4>{T.t('prac_park')}</h4><p>{T.t('prac_park_p')}</p>
            <a target="_blank" rel="noopener" href="https://maps.app.goo.gl/SR1n7n2FVQM8eQgu9?g_st=ac">{T.t('park_map')}</a>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="parking-image" src="/assets/parking.jpg" alt={T.t('park_image')} width={1600} height={1273} loading="lazy" />
            <YouTubePlayer lang={lang} videos={PARKING_VIDEO} title={T.t('park_video')} />
            <a target="_blank" rel="noopener" href="https://www.youtube.com/shorts/kGwoHtNhrU0">{T.t('park_video')} (YouTube)</a>
          </div>
          <div><h4>{T.t('prac_ov')}</h4><p>{T.t('prac_ov_p')} <b>{x.street}, {x.postal}</b>.</p><p style={{ marginTop: 10 }}><a target="_blank" rel="noopener" href="https://9292.nl/">9292.nl</a></p></div>
          <div className="map">
            <p><b>{x.street}, {x.postal}</b></p>
            <iframe className="practical-map" title={T.t('map_title')} src={`https://maps.google.com/maps?q=${encodeURIComponent(`${x.street}, ${x.postal}`)}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <a className="btn btn-line" target="_blank" rel="noopener" href={x.maps}>{T.t('route')}</a>
            <YouTubePlayer lang={lang} videos={ROUTE_VIDEO} title={T.t('route_video')} />
            <a target="_blank" rel="noopener" href="https://www.youtube.com/shorts/kYCeOv0Q8Jw">{T.t('route_video')} (YouTube)</a>
          </div>
        </div>
      </div>
    </section>
  );
}
