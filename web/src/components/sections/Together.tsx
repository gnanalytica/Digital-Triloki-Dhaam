'use client';
import { useEffect, useState } from 'react';
import { tr } from '@/lib/i18n';
import type { Lang, Site } from '@/lib/types';
import type { WebsiteVolunteer } from '@/lib/website-community';
import { ContactForm } from '../ContactForm';
import { G } from '../Gloss';
import { LampSVG, Rangoli } from '../Ornament';
import { InlineSignup, useSignup } from '../Signup';

const DIYAS = 21;

/** Kept on this device only until the mandir has somewhere shared to keep it. */
function useStored<V>(key: string, initial: V): [V, (v: V) => void] {
  const [value, setValue] = useState(initial);
  useEffect(() => {
    try { const raw = localStorage.getItem('mtd-' + key); if (raw) setValue(JSON.parse(raw)); } catch { /* private mode */ }
  }, [key]);
  return [value, (v) => { setValue(v); try { localStorage.setItem('mtd-' + key, JSON.stringify(v)); } catch { /* private mode */ } }];
}

/** Year-round volunteering stays separate from community stories and profiles. */
export function Together({ lang, site, today, embedded = false }: { lang: Lang; site: Site; today: string; embedded?: boolean }) {
  const T = tr(lang);
  const { open } = useSignup();
  const Heading = embedded ? 'h3' : 'h2';
  const Subheading = embedded ? 'h4' : 'h3';
  return <section className="band volunteer-section" id="samen" aria-labelledby="volunteer-title">
    <Rangoli variant="c" />
    <div className="wrap">
      <Heading id="volunteer-title">{T.t('volunteer_h')}</Heading>
      <p className="lead"><G lang={lang}>{T.t('join_p')}</G></p>
      <div className="volunteer-ways">
        <div><Subheading>{T.t('join_seva_h')}</Subheading><p><G lang={lang}>{T.t('join_seva_p')}</G></p></div>
        <div><Subheading>{T.t('join_translate_h')}</Subheading><p>{T.t('join_translate_p')}</p></div>
      </div>
      <button type="button" className="btn" onClick={() => open('volunteer', 'volunteer')}>{T.t('join_reg_btn')}</button>
      <InlineSignup location="volunteer" lang={lang} site={site} today={today} />
    </div>
  </section>;
}

export function CommunityPeople({ lang, volunteers }: { lang: Lang; volunteers: WebsiteVolunteer[] }) {
  const T = tr(lang);
  const [diyas, setDiyas] = useStored('diyas', 0);
  return <div className="wrap community-people">
    {volunteers.length > 0 && <><h3>{T.t('volunteers_h')}</h3><div className="volunteer-cards">
      {volunteers.map((volunteer) => <article className="volunteer-card" key={`${volunteer.name}-${volunteer.photo}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={volunteer.photo} alt={volunteer.name} loading="lazy" />
        <h4 translate="no">{volunteer.name}</h4><p>{T.L(volunteer.description)}</p>
      </article>)}
    </div></>}
    <div className="community-diya" id="diya">
      <h3>{T.t('diya_h')}</h3><p>{T.t('diya_p')}</p>
      <ul className="diya-row">{Array.from({ length: DIYAS }, (_, n) => <li key={n} className={n < diyas ? 'lit' : ''}><LampSVG n={n} /></li>)}</ul>
      <p><button type="button" className="btn" disabled={diyas >= DIYAS} onClick={() => setDiyas(Math.min(DIYAS, diyas + 1))}>{T.t('diya_btn')}</button>{' '}<span className="diya-count">{diyas >= DIYAS ? T.t('diya_full') : `${T.t('diya_count')}: ${diyas}`}</span></p>
    </div>
  </div>;
}

export function Corrections({ lang, site }: { lang: Lang; site: Site }) {
  const T = tr(lang);
  return <div className="wrap contact-corrections"><details>
    <summary>{T.t('join_fix_h')}</summary><p>{T.t('join_fix_p')}</p>
    <ContactForm lang={lang} kind="correction" phone={site.temple.phone} email={site.temple.email}>
      <label><span>{T.t('f_message')}</span><textarea name="message" required /></label>
      <label><span>{T.t('f_contact')}</span><input type="text" name="contact" /></label>
      <button className="btn">{T.t('join_fix_cta')}</button>
    </ContactForm>
  </details></div>;
}
