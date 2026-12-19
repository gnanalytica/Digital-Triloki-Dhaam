'use client';
import { upcoming } from '@/lib/dates';
import { flyerDetails } from '@/lib/flyer-details';
import { tr } from '@/lib/i18n';
import { useNow } from '@/lib/useNow';
import type { Lang, Site } from '@/lib/types';
import type { WebsiteFile } from '@/lib/website-files';

/** Verified flyer dates take priority; undated announcements never get invented dates. */
export function Upcoming({ lang, site, today, flyers }: { lang: Lang; site: Site; today: string; flyers: WebsiteFile[] }) {
  const T = tr(lang), now = useNow(today);
  const events = upcoming(site.festivals, now, 1);
  const dated = flyers.map((file) => ({ file, details: flyerDetails(file) }));
  const future = dated.filter((item) => item.details && item.details.date >= today).sort((a, b) => a.details!.date.localeCompare(b.details!.date));
  const featured = future[0] ?? (!events.length ? dated.find((item) => !item.details) : undefined);
  const others = dated.filter((item) => item.file.href !== featured?.file.href);
  if (!featured && !events.length) return null;

  return <section className="band upcoming-events" id="upcoming">
    <div className="wrap">
      <h2>{T.t('upcoming_home_h')}</h2>
      <div className={'upcoming-layout' + (!featured ? ' upcoming-no-flyer' : '')}>
        {featured && <article className="upcoming-feature">
          <a className="upcoming-poster" href={featured.file.href} target="_blank" rel="noopener noreferrer" aria-label={`${T.t('flyer_open')}: ${featured.details ? T.L(featured.details.title) : featured.file.title}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={featured.file.href} alt={featured.details ? T.L(featured.details.title) : featured.file.title} loading="lazy" />
          </a>
          <div>
            <p className="upcoming-label">{T.t(featured.details ? featured.details.date >= today ? 'upcoming_feature' : 'upcoming_recent' : 'upcoming_announcement')}</p>
            <h3>{featured.details ? T.L(featured.details.title) : featured.file.title}</h3>
            {featured.details ? <>
              <p className="upcoming-when"><time dateTime={featured.details.date}>{T.fmt(featured.details.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</time><span>{featured.details.hours}</span></p>
              <details className="upcoming-programme">
                <summary>{T.t('upcoming_programme')}</summary>
                <ol>{featured.details.programme.map((item) => <li key={item.time}><time>{item.time}</time><span>{T.L(item.description)}</span></li>)}</ol>
                <p>{featured.details.location}</p>
              </details>
            </> : <p>{T.t('flyer_details_pending')}</p>}
            <a className="upcoming-flyer-link" href={featured.file.href} target="_blank" rel="noopener noreferrer">{T.t('flyer_open')}</a>
          </div>
        </article>}
        {!featured && events[0] && <article className="upcoming-feature upcoming-calendar-feature"><div>
          <p className="upcoming-label">{T.t('upcoming_feature')}</p>
          <h3>{T.L(events[0].name)}</h3>
          <p className="upcoming-when"><time dateTime={events[0].date}>{T.range(events[0])}</time><span>{T.hours(events[0])}</span></p>
          {events[0].pending && <p className="muted">{T.t('to_confirm')}</p>}
        </div></article>}

      </div>
      <a className="upcoming-all" href={`/${lang}/festivals#jaar`}>{T.t('all_festivals')}</a>
      {others.length > 0 && <details className="upcoming-other"><summary>{T.t('upcoming_other')}</summary><ul>{others.map(({ file, details }) => <li key={file.href}><a href={file.href} target="_blank" rel="noopener noreferrer">{details ? T.L(details.title) : file.title}</a>{details && <time dateTime={details.date}> {T.fmt(details.date, { day: 'numeric', month: 'long', year: 'numeric' })}</time>}</li>)}</ul></details>}
    </div>
  </section>;
}
