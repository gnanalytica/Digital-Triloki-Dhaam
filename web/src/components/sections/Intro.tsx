'use client';
import { cancelledAhead, isCancelled, upcoming } from '@/lib/dates';
import { LOCALE, tr } from '@/lib/i18n';
import { useNow } from '@/lib/useNow';
import type { Lang, Site } from '@/lib/types';
import { LampRow } from './Lamps';

/** Only live status and exceptions here; the hero and VisitGuide own the schedules. */
export function Intro({ lang, site, today }: { lang: Lang; site: Site; today: string }) {
  const T = tr(lang), now = useNow(today);
  const festival = upcoming(site.festivals, now, 1)[0];
  const [hours, minutes] = site.service.start.split(':').map(Number);
  const elapsed = now.getHours() * 60 + now.getMinutes() - (hours * 60 + minutes);
  const total = site.programme.reduce((sum, part) => sum + part.mins, 0);
  const live = now.getDay() === 0 && elapsed >= 0 && elapsed < total && !isCancelled(now, site.service);
  let end = 0;
  const current = live ? site.programme.find((part) => { end += part.mins; return elapsed < end; }) : undefined;
  const cancelled = cancelledAhead(now, site.service).map((date) => T.fmt(date, { day: 'numeric', month: 'long' }));
  const cancelledList = new Intl.ListFormat(LOCALE[lang], { type: 'conjunction' }).format(cancelled);

  return <>
    {(cancelled.length > 0 || current) && <div className="wrap service-notices">
      {cancelled.length > 0 && <p className="sb-note">{T.t('no_service').replace('{dates}', cancelledList)}</p>}
      {current && <p className="live">{T.t('now_on')}: {T.L(current.title)}</p>}
    </div>}
    {festival?.nights && <div className="wrap"><div className="lamp-box">
      <div><h3>{T.t('lamps_h')}</h3><p>{T.range(festival)}. {T.t('lamps_p')}</p></div>
      <LampRow festival={festival} now={now} T={T} />
    </div></div>}
  </>;
}
