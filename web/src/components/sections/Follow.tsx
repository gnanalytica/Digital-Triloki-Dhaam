'use client';
import Link from 'next/link';
import { useState } from 'react';
import knowledge from '@/data/knowledge.json';
import { festivalsAt } from '@/lib/dates';
import { tr } from '@/lib/i18n';
import { useNow } from '@/lib/useNow';
import type { KnowledgeItem, Lang, Reel, Site, Video as SiteVideo } from '@/lib/types';
import type { T as Tx } from '@/lib/i18n';
import { Feathers } from '../Ornament';
import { YouTubePlayer } from '../YouTubePlayer';
import { WhatsAppIcon } from './Small';

const VERSES = (knowledge.items as KnowledgeItem[]).filter((k) => k.verse);
const KINDS = ['fest', 'verse', 'video', 'ig'] as const;
type Kind = (typeof KINDS)[number];
const BATCH = 6;

/** Embeds are loaded only after the visitor selects play. */
function MediaCarousel({ items, platform, T, lang }: { items: { id: string; label: string }[]; platform: 'youtube' | 'instagram'; T: Tx; lang: Lang }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  if (platform === 'youtube') return <article className="card card-media youtube-feed">
    <small>YouTube</small>
    <YouTubePlayer lang={lang} title={T.t('feed_video')} videos={items.map((item) => ({ ...item, thumbnail: `/assets/yt-${item.id}.jpg` }))} />
  </article>;
  const item = items[index];
  const url = `https://www.instagram.com/reel/${item.id}/`;
  const embed = `${url}embed/`;
  return (
    <article className="card card-media instagram-feed">
      {playing
        ? <iframe key={item.id} src={embed} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen title={item.label} />
        : <button type="button" className="video" aria-label={`${T.t('s_play')}: ${item.label}`} onClick={() => setPlaying(true)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img loading="lazy" alt="" src={`/assets/ig-${item.id}.jpg`} />
          </button>}
      <small>Instagram</small><h3>{item.label}</h3>
      <p className="media-link"><a href={url} target="_blank" rel="noopener">{T.t('s_ig_open')}</a></p>
      {items.length > 1 && <div className="media-controls">
        <button type="button" onClick={() => setIndex((n) => (n + items.length - 1) % items.length)}>{T.t('video_previous')}</button>
        <span aria-live="polite">{index + 1} / {items.length}</span>
        <button type="button" onClick={() => setIndex((n) => (n + 1) % items.length)}>{T.t('video_next')}</button>
      </div>}
    </article>
  );
}

/** Everything the mandir publishes, in one feed: festivals (what is coming first), mantras, videos and Instagram posts. */
export function Follow({ lang, site, today, mediaOnly = false, children }: { lang: Lang; site: Site; today: string; mediaOnly?: boolean; children?: React.ReactNode }) {
  const T = tr(lang), now = useNow(today), x = site.temple;
  const [filter, setFilter] = useState<Kind | null>(null), [shown, setShown] = useState(BATCH);
  const kinds: readonly Kind[] = mediaOnly ? ['video', 'ig'] : KINDS;
  const all = festivalsAt(site.festivals, now);
  const fests = all.filter((f) => !f.past).concat(all.filter((f) => f.past).reverse());

  const groups: Record<Kind, React.ReactNode[]> = {
    fest: fests.map((f) => (
      <article key={f.id} className={'card card-fest' + (f.past ? ' past' : '')}>
        <small>{T.t('feed_fest')}</small><span className="when">{T.range(f)}</span><h3>{T.L(f.name)}</h3>
        <p className="muted">{f.past ? T.t('past') : `${T.hours(f)}${f.note ? ', ' + T.L(f.note).toLowerCase() : ''}`}</p>
        {f.pending && <p><span className="flag" style={{ margin: 0 }}>{T.t('to_confirm')}</span></p>}
      </article>
    )),
    verse: VERSES.map((k) => (
      <article key={k.title.nl} className="card card-verse">
        <small>{T.t('feed_verse')}</small><h3>{T.L(k.title)}</h3>
        <div className={'verse' + (k.verse!.length < 3 ? ' one' : '')} lang="sa">{k.verse}</div><div className="roman" lang="sa-Latn">{k.roman}</div>
      </article>
    )),
    video: site.videos.length ? [<MediaCarousel key="youtube" platform="youtube" T={T} lang={lang} items={site.videos.map((v: SiteVideo) => ({ id: v.id, label: T.L(v.title) }))} />] : [],
    ig: site.reels.length ? [<MediaCarousel key="instagram" platform="instagram" T={T} lang={lang} items={site.reels.map((g: Reel) => ({ id: g.id, label: T.fmt(g.date, { day: 'numeric', month: 'long', year: 'numeric' }) }))} />] : [],
  };
  // Mixed: one of each kind in turn until every kind runs out. It never repeats or pads itself to look endless.
  let items: React.ReactNode[] = [];
  if (filter) items = groups[filter];
  else for (let i = 0, more = true; more; i++) { more = false; for (const k of kinds) if (groups[k][i]) { items.push(groups[k][i]); more = true; } }
  const visible = items.slice(0, shown), done = shown >= items.length;

  return (
    <section className="band social" id="volg">
      <Feathers />
      <div className="wrap">
        <h2>{T.t('s_h')}</h2>
        <p className="muted" style={{ marginTop: 12, fontSize: '1.15rem' }}>{T.t('s_p')}</p>
        {!mediaOnly && <><div className="accounts">
          <a href={x.youtube}><svg aria-hidden="true"><use href="#ic-yt-red" /></svg><span><b>YouTube</b>@{x.youtube.split('@')[1]}</span></a>
          <a href={x.instagram}><svg aria-hidden="true"><use href="#ic-ig-color" /></svg><span><b>Instagram</b>@{x.instagram.replace(/\/$/, '').split('/').pop()}</span></a>
          <a href={x.facebook}><svg aria-hidden="true"><use href="#ic-fb-color" /></svg><span><b>{T.t('s_fb_name')}</b><span>{T.t('feed_private')}</span></span></a>
          {x.tiktok && <a href={x.tiktok}><svg aria-hidden="true"><use href="#ic-tt" /></svg><span><b>TikTok</b>@{x.tiktok.replace(/\/$/, '').split('@')[1]}</span></a>}
          {x.whatsappGroup && <a href={x.whatsappGroup}><svg aria-hidden="true"><use href="#ic-wa-color" /></svg><span><b>{T.t('con_group')}</b><span>{T.t('con_group_p')}</span></span></a>}
        </div>
        <p className="shop-actions" style={{ marginTop: 22 }}>
          {x.whatsappGroup && <a className="btn btn-wa" target="_blank" rel="noopener" href={x.whatsappGroup}><WhatsAppIcon />{T.t('con_group_btn')}</a>}
          <Link className="btn btn-line" href={`/${lang}#verbinden`}>{T.t('con_more')}</Link>
        </p></>}
        {!mediaOnly && <div className="feed-chips" role="group">
          {kinds.map((k) => <button key={k} className="feed-chip" aria-pressed={filter === k} onClick={() => { setFilter(filter === k ? null : k); setShown(BATCH); }}>{T.t('feed_' + k)}</button>)}
        </div>}
        <div className="feed feed-grid">{visible}</div>
        {!done && <div className="feed-more"><button type="button" className="btn btn-line" onClick={() => setShown(shown + BATCH)}>{T.t('feed_loading')}</button></div>}
      </div>
      {children}
    </section>
  );
}
