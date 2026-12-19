'use client';
import { useEffect, useState } from 'react';
import { LOCALE, tr } from '@/lib/i18n';
import { useNow } from '@/lib/useNow';
import { PANCHANG_LOCATION, PANCHANG_SOURCE, panchangBounds, panchangDateInRange, panchangNames, panchangTime, shiftPanchangDate, type Panchang as PanchangData } from '@/lib/panchang';
import type { Lang } from '@/lib/types';

type Result = { date: string; data?: PanchangData; error?: boolean };
export function Panchang({ lang, today }: { lang: Lang; today: string }) {
  const T = tr(lang), now = useNow(today);
  const currentDay = new Intl.DateTimeFormat('en-CA', { timeZone: PANCHANG_LOCATION.timezone }).format(now);
  // null means follow Today, including when a visitor leaves the page open overnight.
  const [picked, setPicked] = useState<string | null>(null);
  const date = picked ?? currentDay;
  const [result, setResult] = useState<Result | null>(null), [retry, setRetry] = useState(0);
  const { min, max } = panchangBounds(currentDay);
  const data = result?.date === date ? result.data : undefined;
  const failed = result?.date === date && result.error;
  const loading = !data && !failed;
  useEffect(() => {
    const controller = new AbortController();
    setResult(null);
    void fetch(`/api/panchang?date=${encodeURIComponent(date)}`, { signal: controller.signal })
      .then(async response => {
        if (!response.ok) throw new Error('unavailable');
        const value = await response.json() as PanchangData;
        if (value.date !== date) throw new Error('date_mismatch');
        if (!controller.signal.aborted) setResult({ date, data: value });
      })
      .catch(() => { if (!controller.signal.aborted) setResult({ date, error: true }); });
    return () => controller.abort();
  }, [date, retry]);
  const dateLabel = new Intl.DateTimeFormat(LOCALE[lang], { timeZone: PANCHANG_LOCATION.timezone, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${date}T12:00:00Z`));
  const until = (value: string) => {
    const day = new Intl.DateTimeFormat('en-CA', { timeZone: PANCHANG_LOCATION.timezone }).format(new Date(value));
    const time = panchangTime(value, lang);
    return day === date ? time : `${time} · ${new Intl.DateTimeFormat(LOCALE[lang], { timeZone: PANCHANG_LOCATION.timezone, day: 'numeric', month: 'short' }).format(new Date(value))}`;
  };
  const names = data ? panchangNames(data, lang) : null;
  return <section className="panchang-card" id="panchang" aria-labelledby="panchang-title">
    <div className="panchang-header">
    <div className="panchang-heading"><div><h2 id="panchang-title">{T.t('panchang_h')}</h2><p>{T.t('pan_location')}</p><p className="panchang-date"><time dateTime={date}>{dateLabel}</time></p></div><svg className="panchang-sun" viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="8" /><circle cx="24" cy="24" r="17" strokeDasharray="1 6" /><path d="M24 2v5m0 34v5M2 24h5m34 0h5" /></svg></div>
    <div className="panchang-navigation" role="group" aria-label={T.t('pan_nav')}>
      <button type="button" aria-label={T.t('pan_previous')} disabled={date <= min} onClick={() => setPicked(shiftPanchangDate(date, -1))}>‹</button>
      <button type="button" className="panchang-today" onClick={() => setPicked(null)}>{T.t('today')}</button>
      <label className="panchang-picker"><span className="panchang-picker-label">{T.t('pan_choose')}</span><input type="date" aria-label={T.t('pan_choose')} value={date} min={min} max={max} onChange={event => { if (panchangDateInRange(event.target.value, currentDay)) setPicked(event.target.value); }} /></label>
      <button type="button" aria-label={T.t('pan_next')} disabled={date >= max} onClick={() => setPicked(shiftPanchangDate(date, 1))}>›</button>
    </div>
    </div>
    <div className="panchang-results" aria-busy={loading}>
      {loading && <p role="status" className="panchang-message">{T.t('pan_loading')}</p>}
      {failed && <div role="status" className="panchang-message"><p>{T.t('pan_error')}</p><button type="button" onClick={() => setRetry(value => value + 1)}>{T.t('pan_retry')}</button></div>}
      {data && names && <dl className="panchang-values" key={date}>
        <div className="panchang-primary"><dt>{T.t('pan_tithi')}</dt><dd><strong translate="no">{names.tithi}</strong><small>{T.t('pan_until')} <time dateTime={data.tithi.endsAt}>{until(data.tithi.endsAt)}</time></small></dd></div>
        <div className="panchang-primary"><dt>{T.t('pan_nakshatra')}</dt><dd><strong translate="no">{names.nakshatra}</strong><small>{T.t('pan_until')} <time dateTime={data.nakshatra.endsAt}>{until(data.nakshatra.endsAt)}</time></small></dd></div>
        <div className="panchang-solar"><dt>{T.t('pan_sunrise')}</dt><dd><time dateTime={data.sunrise}>{panchangTime(data.sunrise, lang)}</time></dd></div><div className="panchang-solar"><dt>{T.t('pan_sunset')}</dt><dd><time dateTime={data.sunset}>{panchangTime(data.sunset, lang)}</time></dd></div>
        <div className="panchang-rahu"><dt>{T.t('pan_rahu')}</dt><dd><time dateTime={data.rahu.start}>{panchangTime(data.rahu.start, lang)}</time> – <time dateTime={data.rahu.end}>{panchangTime(data.rahu.end, lang)}</time></dd></div>
      </dl>}
    </div>
    <div className="panchang-footnote"><p>{T.t('pan_local_note')}</p><p>{T.t('pan_method')}</p><a href={PANCHANG_SOURCE} target="_blank" rel="noopener noreferrer">{T.t('pan_source')} KaalSetu ↗</a></div>
  </section>;
}
