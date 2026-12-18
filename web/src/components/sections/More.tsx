'use client';
import { useState } from 'react';
import extras from '@/data/extras.json';
import { tr } from '@/lib/i18n';
import type { Lang, Site, Tr } from '@/lib/types';
import { ContactForm } from '../ContactForm';
import { WhatsApp, WhatsAppIcon } from './Small';

const WORDS = extras.words as { hi: string; ro: string; m: Tr }[];

/** Ways to stay close to the mandir between visits. */
export function More({ lang, site }: { lang: Lang; site: Site; today: string }) {
  const T = tr(lang);
  const [shown, setShown] = useState<Record<number, boolean>>({});
  const Head = ({ k }: { k: string }) => <><h4>{T.t(`ft_${k}_h`)}</h4><p>{T.t(`ft_${k}_p`)}</p></>;
  return (
    <section className="band band-wish" id="wensen">
      <div className="wrap">
        <h2>{T.t('wish_h')}</h2>
        <p className="lead" style={{ marginTop: 12 }}>{T.t('wish_p')}</p>
        <div className="wishes feats">
          <article className="wish feat">
            <Head k="live" />
            <a className="btn btn-line" target="_blank" rel="noopener" href={site.temple.youtube}>{T.t('ft_live_btn')}</a>
          </article>

          <article className="wish feat">
            <Head k="ask" />
            <ContactForm lang={lang} kind="question" phone={site.temple.phone} email={site.temple.email}>
              <label><span>{T.t('ft_ask_q')}</span><textarea name="question" required /></label>
              <label><span>{T.t('ft_ask_c')}</span><input type="text" name="contact" /></label>
              <button className="btn">{T.t('ft_ask_btn')}</button>
            </ContactForm>
            {/* No questions or answers are invented. */}
            <p className="feat-empty">{T.t('ft_ask_none')}</p>
          </article>

          <article className="wish feat">
            <Head k="kids" />
            <div className="feat-words">
              {WORDS.map((w, n) => (
                <button key={w.ro} type="button" className="feat-word" aria-pressed={!!shown[n]} onClick={() => setShown({ ...shown, [n]: !shown[n] })}>
                  <b lang="hi">{w.hi}</b>{shown[n] && <><i lang="hi-Latn">{w.ro}</i><span>{T.L(w.m)}</span></>}
                </button>
              ))}
            </div>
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
