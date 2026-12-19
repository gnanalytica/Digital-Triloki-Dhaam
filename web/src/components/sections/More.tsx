'use client';
import { useState } from 'react';
import extras from '@/data/extras.json';
import { tr } from '@/lib/i18n';
import type { Lang, Site, Tr } from '@/lib/types';
import { WhatsApp, WhatsAppIcon } from './Small';

const WORDS = extras.words as { hi: string; ro: string; m: Tr }[];

export function KidsCorner({ lang }: { lang: Lang }) {
  const T = tr(lang);
  const [shown, setShown] = useState<Record<number, boolean>>({});
  return <section className="band band-wish" id="kids-corner">
    <div className="wrap">
      <h2>{T.t('ft_kids_h')}</h2>
      <p>{T.t('ft_kids_p')}</p>
      <div className="feat-words">
        {WORDS.map((w, n) => <button key={w.ro} type="button" className="feat-word" aria-pressed={!!shown[n]} onClick={() => setShown({ ...shown, [n]: !shown[n] })}>
          <b lang="hi">{w.hi}</b>{shown[n] && <><i lang="hi-Latn">{w.ro}</i><span>{T.L(w.m)}</span></>}
        </button>)}
      </div>
    </div>
  </section>;
}

/** Ways to stay close to the mandir between visits. */
export function More({ lang, site }: { lang: Lang; site: Site; today: string }) {
  const T = tr(lang);
  const Head = ({ k }: { k: string }) => <><h4>{T.t(`ft_${k}_h`)}</h4><p>{T.t(`ft_${k}_p`)}</p></>;
  return (
    <section className="band band-wish" id="wensen">
      <div className="wrap">
        <h2>{T.t('wish_h')}</h2>
        <p className="lead" style={{ marginTop: 12 }}>{T.t('more_between_visits')}</p>
        <div className="wishes feats">
          <article className="wish feat">
            <Head k="live" />
            <a className="btn btn-line" target="_blank" rel="noopener" href={site.temple.youtube}>{T.t('ft_live_btn')}</a>
          </article>

          <article className="wish feat">
            <Head k="wa" />
            {site.temple.whatsappGroup
              ? <p className="shop-actions"><a className="btn btn-wa" target="_blank" rel="noopener" href={site.temple.whatsappGroup}><WhatsAppIcon />{T.t('con_group_btn')}</a></p>
              : <WhatsApp site={site} T={T} text={T.t('ft_wa_msg')} label={T.t('ft_wa_btn')} />}
          </article>

        </div>
      </div>
    </section>
  );
}
