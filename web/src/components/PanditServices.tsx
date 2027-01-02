'use client';
import { useRef, useState } from 'react';
import { tr } from '@/lib/i18n';
import type { Lang, Site } from '@/lib/types';
import { ContactForm, WhoFields } from './ContactForm';
import { G } from './Gloss';

/** Published ceremony names and approved descriptions only; no invented fees or availability. */
export function PanditServices({ lang, site }: { lang: Lang; site: Site }) {
  const T = tr(lang), x = site.temple;
  const services = site.ceremonies.filter(service => !service.urgent);
  const [picked, setPicked] = useState(services[0]?.id ?? '');
  const [location, setLocation] = useState('');
  const other = picked === 'other';
  const selected = services.find(service => service.id === picked) ?? services[0];
  const formHeading = useRef<HTMLHeadingElement>(null);
  const choose = (id: string) => {
    setPicked(id);
    if (matchMedia('(max-width: 760px)').matches) {
      formHeading.current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
      formHeading.current?.focus({ preventScroll: true });
    }
  };
  return <section className="store-services" id="route-services" aria-labelledby="services-title">
    <div className="wrap">
      <div className="store-section-heading"><div><h2 id="services-title">{T.t('store_services')}</h2><p>{T.t('cer_p')}</p></div></div>
      <div className="store-services-layout">
        <div className="store-services-options">
          <h3>{T.t('store_choose_service')}</h3>
          <div className="service-options" role="group" aria-label={T.t('store_choose_service')}>
            {services.map(service => <button key={service.id} type="button" aria-pressed={!other && selected?.id === service.id} aria-controls="service-enquiry" onClick={() => choose(service.id)}><span translate="no">{T.L(service.name)}</span><span aria-hidden="true">↗</span></button>)}
            <button type="button" aria-pressed={other} aria-controls="service-enquiry" onClick={() => choose('other')}><span>{T.t('ceremony_other')}</span><span aria-hidden="true">↗</span></button>
          </div>
          <div className="service-urgent"><h3>{T.t('cer_urgent_h')}</h3><p>{T.t('cer_urgent_p')}</p><a href={`tel:${x.tel}`}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M6 3H3c-1 9 9 19 18 18v-3l-5-3-3 3a16 16 0 0 1-7-7l3-3-3-5Z" /></svg>{T.t('cta_call')} {x.phone}</a></div>
        </div>
        <div className="service-enquiry" id="service-enquiry">
          <h3 ref={formHeading} tabIndex={-1}>{T.t('cer_request')}</h3>
          <p className="service-enquiry-note">{T.t('store_service_note')}</p>
          {!other && selected?.desc && <p className="service-description" key={selected.id}><G lang={lang}>{T.L(selected.desc)}</G></p>}
          <ContactForm lang={lang} kind="ceremony" phone={x.phone} email={x.email} onSent={() => { setPicked(services[0]?.id ?? ''); setLocation(''); }}>
            <label><span>{T.t('f_which')}</span><select name="ceremony" value={other ? T.t('ceremony_other') : selected ? T.L(selected.name) : ''} onChange={event => setPicked(event.target.value === T.t('ceremony_other') ? 'other' : services.find(service => T.L(service.name) === event.target.value)?.id ?? '')}>{services.map(service => <option key={service.id} value={T.L(service.name)}>{T.L(service.name)}</option>)}<option value={T.t('ceremony_other')}>{T.t('ceremony_other')}</option></select></label>
            {other && <label><span>{T.t('ceremony_other_details')}</span><input name="ceremony_details" type="text" required /></label>}
            <label><span>{T.t('ceremony_location')}</span><select name="ceremony_location" value={location} required onChange={event => setLocation(event.target.value)}>
              <option value="" disabled>{T.t('ceremony_location_choose')}</option>
              <option value="mandir">{T.t('ceremony_location_mandir')}</option>
              <option value="home">{T.t('ceremony_location_home')}</option>
            </select></label>
            {location === 'home' && <label><span>{T.t('ceremony_address')}</span><textarea name="address" autoComplete="street-address" required /></label>}
            <WhoFields lang={lang} />
            <button type="submit" className="btn">{T.t('cer_request')} <span aria-hidden="true">↗</span></button>
          </ContactForm>
        </div>
      </div>
    </div>
  </section>;
}
