'use client';
import { flyerHref, matchingFlyer } from '@/lib/annual-programme';
import { upcoming } from '@/lib/dates';
import { flyerDetails } from '@/lib/flyer-details';
import { tr } from '@/lib/i18n';
import { useNow } from '@/lib/useNow';
import type { Lang, Site } from '@/lib/types';
import type { WebsiteFile } from '@/lib/website-files';

/** The next calendar event, with its flyer from `website/flyers/` (`<event-id>-<YYYY-MM-DD>.jpg`) when one exists. */
export function Upcoming({ lang, site, today, flyers }: { lang: Lang; site: Site; today: string; flyers: WebsiteFile[] }) {
  const T = tr(lang), now = useNow(today);
  const event = upcoming(site.festivals, now, 1)[0];
  if (!event) return null;
  const flyer = matchingFlyer(event, flyers);
  const details = flyer && flyerDetails(flyer);
  const title = details ? T.L(details.title) : T.L(event.name);

  return <section className="band upcoming-events" id="upcoming">
    <div className="wrap">
      <h2>{T.t('upcoming_home_h')}</h2>
      <div className={'upcoming-layout' + (!flyer ? ' upcoming-no-flyer' : '')}>
        <article className={'upcoming-feature' + (!flyer ? ' upcoming-calendar-feature' : '')}>
          {flyer && <a className="upcoming-poster" href={flyerHref(flyer)} target="_blank" rel="noopener noreferrer" aria-label={`${T.t('flyer_open')}: ${title}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={flyerHref(flyer)} alt={title} loading="lazy" />
          </a>}
          <div>
            <p className="upcoming-label">{T.t('upcoming_feature')}</p>
            <h3>{title}</h3>
            {details ? <>
              <p className="upcoming-when"><time dateTime={details.date}>{T.fmt(details.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</time><span>{details.hours}</span></p>
              <details className="upcoming-programme">
                <summary>{T.t('upcoming_programme')}</summary>
                <ol>{details.programme.map((item) => <li key={item.time}><time>{item.time}</time><span>{T.L(item.description)}</span></li>)}</ol>
                <p>{details.location}</p>
              </details>
            </> : <>
              <p className="upcoming-when"><time dateTime={event.date}>{T.range(event)}</time><span>{T.hours(event)}</span></p>
              {event.pending && <p className="muted">{T.t('to_confirm')}</p>}
            </>}
            {flyer && <a className="upcoming-flyer-link" href={flyerHref(flyer)} target="_blank" rel="noopener noreferrer">{T.t('flyer_open')}</a>}
          </div>
        </article>
      </div>
      <a className="upcoming-all" href={`/${lang}/festivals#jaar`}>{T.t('all_festivals')}</a>
    </div>
  </section>;
}
