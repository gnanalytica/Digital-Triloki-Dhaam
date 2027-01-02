'use client';
import { useRef, useState } from 'react';
import { tr } from '@/lib/i18n';
import { SANATAN_PROGRAMMES } from '@/lib/sanatan-programmes';
import type { Lang, Site } from '@/lib/types';
import { ContactForm } from '../ContactForm';

export function SanatanProgrammes({ lang, site }: { lang: Lang; site: Site }) {
  const T = tr(lang), temple = site.temple;
  const [selected, setSelected] = useState(SANATAN_PROGRAMMES[0].name.en);
  const heading = useRef<HTMLHeadingElement>(null);
  const formProps = { lang, phone: temple.phone, email: temple.email };

  function choose(name: string) {
    setSelected(name);
    heading.current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
    heading.current?.focus({ preventScroll: true });
  }

  return <section className="band sanatan-programmes" id="sanatan-programmes" aria-labelledby="sanatan-programmes-title">
    <div className="wrap">
      <h2 id="sanatan-programmes-title">{T.t('sanatan_programmes')}</h2>
      <p>{T.t('sanatan_intro')}</p>
      <p className="sanatan-schedule">{T.t('sanatan_schedule')}</p>
      <div className="sanatan-programme-grid">
        {SANATAN_PROGRAMMES.map(programme => <article id={programme.id} key={programme.id} className="sanatan-programme-card">
          <p className="sanatan-age">{T.L(programme.age)}</p>
          <h3>{T.L(programme.name)}</h3>
          <p>{T.L(programme.description)}</p>
          <ul>{programme.topics.map(topic => <li key={topic.nl}>{T.L(topic)}</li>)}</ul>
          <button type="button" className="btn btn-line" onClick={() => choose(programme.name.en)}>{T.t('sanatan_interest')} <span aria-hidden="true">↗</span></button>
        </article>)}
      </div>
      <div className="inline-signup sanatan-interest-form">
        <h3 ref={heading} tabIndex={-1}>{T.t('sanatan_form_title')}</h3>
        <p>{T.t('sanatan_form_note')}</p>
        <ContactForm {...formProps} kind="sanatan_interest" onSent={() => setSelected(SANATAN_PROGRAMMES[0].name.en)}>
          <label><span>{T.t('sanatan_choose')}</span><select name="lessons" value={selected} onChange={event => setSelected(event.target.value)} required>{SANATAN_PROGRAMMES.map(programme => <option key={programme.id} value={programme.name.en}>{T.L(programme.name)} — {T.L(programme.age)}</option>)}</select></label>
          <label><span>{T.t('sanatan_name')}</span><input type="text" name="name" required autoComplete="name" /></label>
          <label><span>{T.t('f_contact')}</span><input type="text" name="contact" required /></label>
          <label><span>{T.t('sanatan_age')}</span><input type="number" name="age" min="1" step="1" required inputMode="numeric" /></label>
          <label><span>{T.t('sanatan_topics')}</span><textarea name="topics" maxLength={2000} /></label>
          <label><span>{T.t('sanatan_question_optional')}</span><textarea name="question" maxLength={2000} /></label>
          <button type="submit" className="btn">{T.t('sanatan_interest')} <span aria-hidden="true">↗</span></button>
        </ContactForm>
      </div>
      <details className="sanatan-question">
        <summary>{T.t('sanatan_ask')}</summary>
        <p>{T.t('sanatan_ask_intro')}</p>
        <ContactForm {...formProps} kind="question">
          <label><span>{T.t('sanatan_ask_programme')}</span><select name="programme" defaultValue="">
            <option value="">{T.t('sanatan_any_programme')}</option>
            {SANATAN_PROGRAMMES.map(programme => <option key={programme.id} value={programme.name.en}>{T.L(programme.name)}</option>)}
          </select></label>
          <label><span>{T.t('sanatan_question')}</span><textarea name="question" required maxLength={4000} /></label>
          <label><span>{T.t('f_contact')}</span><input type="text" name="contact" required /></label>
          <button type="submit" className="btn">{T.t('sanatan_send_question')} <span aria-hidden="true">↗</span></button>
        </ContactForm>
      </details>
    </div>
  </section>;
}
