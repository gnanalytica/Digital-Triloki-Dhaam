'use client';
import { MurtiViewer } from '../MurtiViewer';
import { tr } from '@/lib/i18n';
import type { Lang, Site } from '@/lib/types';
import { YouTubePlayer } from '../YouTubePlayer';
import type { WebsiteVolunteer } from '@/lib/website-community';
import { VisitIcon } from '../VisitIcon';

const PARKING_VIDEO = [{ id: 'kGwoHtNhrU0' }];
const ROUTE_VIDEO = [{ id: 'kYCeOv0Q8Jw' }];

/** Inside the mandir: the murti portraits and the people. */
export function Inside({ lang, site, showViewer = true }: { lang: Lang; site: Site; showViewer?: boolean }) {
  const T = tr(lang);
  return (
    <section className="band band-in" id="binnen">
      <div className="wrap">
        <h2>{T.t('in_h')}</h2>
        <p className="temple-history-note">{T.t('brand_slogan')}</p>
        {showViewer && <>
          <MurtiViewer lang={lang} />
        </>}



      </div>
    </section>
  );
}

export function TemplePeople({ lang, site, people }: { lang: Lang; site: Site; people: WebsiteVolunteer[] }) {
  const T = tr(lang);
  return <div className="wrap temple-community-people">
        <h2 className="sub" id="people">{T.t('ppl_h')}</h2>
        <div className="people">
          {people.map((person) => {
            const portraits: Record<string, string> = {
              'Pandit Vinay Narain': '/assets/people/pandit-vinay-cutout.webp',
              'Pandita Krishna Didi Ji': '/assets/people/krishna-didiji-cutout.webp',
              'Pandit Raghav Narain': '/assets/people/raghav-panditji-cutout.webp',
              'Harry Narain': '/assets/people/harry-narain-cutout.webp',
            };
            const social = person.name === 'Pandit Vinay Narain' ? site.pandit : person.name === 'Pandita Krishna Didi Ji' ? site.pandita : undefined;
            return <article className="person profile" key={person.name}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <div className={`people-portrait${portraits[person.name] ? '' : ' people-photo'}`}><img src={portraits[person.name] ?? person.photo} alt={person.name} width={800} height={1000} loading="lazy" /></div>
              <div><h4 translate="no">{person.name}</h4><p>{T.L(person.description)}</p>
                {person.name === 'Pandit Vinay Narain' && <dl className="profile-channel-descriptions">
                  {[['Instagram & TikTok', 'vinay_channels_short'], ['YouTube', 'vinay_channels_youtube'], ['Facebook', 'vinay_channels_facebook']].map(([label, key]) => <div key={key}><dt translate="no">{label}</dt><dd>{T.t(key)}</dd></div>)}
                </dl>}
                {social && <nav className="profile-socials" aria-label={`${person.name} — ${T.t('social_directory_h')}`}>
                  {([['instagram', 'ic-ig-color', 'Instagram'], ['tiktok', 'ic-tt', 'TikTok'], ['youtube', 'ic-yt-red', 'YouTube'], ['facebook', 'ic-fb-color', 'Facebook']] as const).map(([key, icon, label]) => social[key] && <a key={key} href={social[key]} target="_blank" rel="noopener noreferrer"><svg aria-hidden="true"><use href={'#' + icon} /></svg><span>{label}</span></a>)}
                </nav>}
              </div>
            </article>;
          })}
        </div>
  </div>;
}

export function GettingThere({ lang, site }: { lang: Lang; site: Site }) {
  const T = tr(lang), x = site.temple;
  return <section className="wrap visit-stage visit-arrival" id="getting-there" aria-labelledby="arrival-title">
    <div className="visit-stage-heading"><span aria-hidden="true">01</span><div><h3 id="arrival-title">{T.t('visit_arrive')}</h3><p>{x.street}, {x.postal}</p></div></div>
    <div className="arrival-layout">
      <div className="arrival-map">
        <iframe title={T.t('map_title')} src={`https://maps.google.com/maps?q=${encodeURIComponent(`${x.street}, ${x.postal}`)}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        <a className="arrival-directions" target="_blank" rel="noopener noreferrer" href={x.maps}><VisitIcon name="pin" />{T.t('route')}<span aria-hidden="true">↗</span></a>
      </div>
      <div className="arrival-options">
        <div className="arrival-parking">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <a target="_blank" rel="noopener noreferrer" href="https://maps.app.goo.gl/SR1n7n2FVQM8eQgu9?g_st=ac" aria-label={T.t('park_map')}><img src="/assets/parking.jpg" alt={T.t('park_image')} width={1600} height={1273} loading="lazy" /></a>
          <div><h4>{T.t('prac_park')}</h4><p>{T.t('prac_park_p')}</p><a target="_blank" rel="noopener noreferrer" href="https://maps.app.goo.gl/SR1n7n2FVQM8eQgu9?g_st=ac">{T.t('park_map')}</a></div>
        </div>
        <div className="arrival-transit"><h4>{T.t('prac_ov')}</h4><p>{T.t('prac_ov_p')} <b>{x.street}, {x.postal}</b>.</p><a target="_blank" rel="noopener noreferrer" href="https://9292.nl/">9292.nl ↗</a></div>
      </div>
    </div>
    <details className="arrival-videos"><summary>{T.t('visit_route_videos')}</summary>
      <YouTubePlayer lang={lang} portrait videos={[{ ...PARKING_VIDEO[0], label: T.t('park_video') }, { ...ROUTE_VIDEO[0], label: T.t('route_video') }]} title={T.t('visit_route_videos')} />
    </details>
  </section>;
}
