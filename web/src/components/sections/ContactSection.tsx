import { tr } from '@/lib/i18n';
import type { Lang, Site } from '@/lib/types';
import { Connect } from './Connect';
import { RouteTabs } from './RouteTabs';
import { Corrections } from './Together';

export function ContactSection({ lang, site, today }: { lang: Lang; site: Site; today: string }) {
  const T = tr(lang), temple = site.temple;
  return <section className="contact-section" id="contact" aria-labelledby="contact-title">
    <div className="wrap contact-intro">
      <div className="contact-heading"><h2 id="contact-title">{T.t('contact_us')}</h2><p className="lead">{T.t('contact_intro')}</p></div>
      <address className="contact-details">
        <a href={`mailto:${temple.email}`}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 6 9 7 9-7" /></svg><span>{temple.email}</span></a>
        <a href={temple.maps} target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 0 1 14 0Z" /><circle cx="12" cy="10" r="2" /></svg><span>{temple.street}<br />{temple.postal}</span></a>
      </address>
      <nav className="community-paths" aria-label={T.t('contact_us')}><a href={`/${lang}/visit#getting-there`}>{T.t('prac_h')}</a><a href={`/${lang}/store#route-services`}>{T.t('store_services')}</a></nav>
    </div>
    <Connect mode="contact" lang={lang} site={site} />
    <RouteTabs embedded lang={lang} site={site} today={today} group="conversation" />
    <Corrections lang={lang} site={site} />
  </section>;
}
