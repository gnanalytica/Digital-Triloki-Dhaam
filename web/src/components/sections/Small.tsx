import { Marketplace } from '../Marketplace';
import { SectionNav } from '../SectionNav';
import extras from '@/data/extras.json';
import { tr } from '@/lib/i18n';
import type { Lang, Site, Tr } from '@/lib/types';
import type { WebsitePujaItem, WebsitePujaPreview } from '@/lib/website-community';
import { G } from '../Gloss';

const WA_ICON = 'M12 3a9 9 0 0 0-7.7 13.600L3 21l4.500-1.200A9 9 0 1 0 12 3zm0 1.800a7.200 7.200 0 1 1-3.700 13.400l-.3-.2-2.400.6.7-2.300-.2-.3A7.200 7.200 0 0 1 12 4.800zm-3 3.400c-.2 0-.5.1-.7.3-.3.3-.9.9-.9 2.100s.9 2.500 1 2.600c.1.200 1.800 2.800 4.400 3.800 2.200.9 2.600.7 3.100.6.5 0 1.500-.6 1.700-1.200.2-.6.2-1.100.2-1.200-.1-.1-.2-.2-.5-.3l-1.700-.8c-.2-.1-.4-.1-.6.1l-.8 1c-.1.200-.3.200-.5.1-.3-.1-1.100-.4-2-1.300-.8-.7-1.300-1.500-1.400-1.800-.1-.2 0-.4.1-.5l.4-.5c.1-.1.2-.3.3-.5.1-.1 0-.3 0-.5l-.8-1.800c-.2-.4-.4-.4-.5-.4z';
import type { T as Tx } from '@/lib/i18n';

export const whatsappURL = (tel: string, text: string) => `https://wa.me/${tel.replace('+', '')}?text=${encodeURIComponent(text)}`;
export const WhatsAppIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d={WA_ICON} /></svg>;

/** A WhatsApp button to the mandir's first number, and a link to the second where there is one. */
export function WhatsApp({ site, T, text, label }: { site: Site; T: Tx; text: string; label: string }) {
  const x = site.temple;
  return (
    <p className="shop-actions">
      <a className="btn btn-wa" target="_blank" rel="noopener" href={whatsappURL(x.tel, text)}><WhatsAppIcon />{label}</a>
      {x.tel2 && <span>{T.t('wa_also')} <a target="_blank" rel="noopener" href={whatsappURL(x.tel2, text)}>WhatsApp {x.phone2}</a></span>}
    </p>
  );
}

/** Items for a puja, by WhatsApp. The range itself has to come from the mandir. */
export function Puja({ lang, site, items, previews = [], children }: { lang: Lang; site: Site; items: WebsitePujaItem[]; previews?: WebsitePujaPreview[]; children?: React.ReactNode }) {
  const T = tr(lang);
  return (
    <section className="band band-shop" id="puja">
      <div className="wrap store-intro">
        <div className="store-intro-copy"><h1 className="detail-page-title">{T.t('store_h')}</h1>
          <p className="lead">{T.t('store_intro')}</p>
          <div className="store-intro-links"><a href="#products">{T.t('store_browse')} <span aria-hidden="true">↓</span></a><a href="#route-services">{T.t('store_services')} <span aria-hidden="true">↓</span></a></div>
        </div>
        <aside className="store-contact" aria-label={T.t('store_enquiries')}>
          <h2>{T.t('store_enquiries')}</h2><p>{T.t('store_contact_note')}</p>
          <div>{[site.temple.tel, site.temple.tel2].filter((tel): tel is string => !!tel).map((tel, index) => <a key={tel} href={whatsappURL(tel, T.t('shop_msg'))} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /><span>WhatsApp <strong>{index === 0 ? site.temple.phone : site.temple.phone2}</strong></span><span aria-hidden="true">↗</span></a>)}</div>
        </aside>
      </div>
      <SectionNav label={T.t('store_h')} items={[{ id: 'products', label: T.t('shop_h') }, { id: 'route-services', label: T.t('store_services') }]} />
      <div className="wrap"><Marketplace lang={lang} site={site} items={items} previews={previews} /></div>
      {children}
    </section>
  );
}

export function Faq({ lang, site, compact = false }: { lang: Lang; site: Site; compact?: boolean }) {
  const T = tr(lang);
  return (
    <section className={compact ? 'wrap visit-faq' : 'band'} id="faq">
      <div className={compact ? undefined : 'wrap'}>
        {compact ? <h3>{T.t('faq_h')}</h3> : <h2>{T.t('faq_h')}</h2>}
        <div className="faq-list">
          {(extras.faq as { q: Tr; a: Tr }[]).map((f) => <details key={f.q.nl}><summary>{T.L(f.q)}</summary><p><G lang={lang}>{T.L(f.a).replace('{start}', site.service.start).replace('{end}', site.service.end)}</G></p></details>)}
        </div>
      </div>
    </section>
  );
}

/** The two photographs of the mandir used as tinted bands between sections. */
export function Mural({ image, variant }: { image: 'altar' | 'shiva'; variant?: 'b' }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <div className={'mural' + (variant ? ' mural-b' : '')} aria-hidden="true"><img src={`/assets/${image}.jpg`} alt="" loading="lazy" /></div>;
}
