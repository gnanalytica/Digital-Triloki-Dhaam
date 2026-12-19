import { tr } from '@/lib/i18n';
import type { Lang, Site } from '@/lib/types';
import { whatsappURL } from './Small';

/**
 * Every way to stay in touch: the social accounts, the WhatsApp group and the two WhatsApp numbers, each with its
 * icon and one button. QR codes are kept for where nobody can tap: projector mode and the brochure.
 */
export function Connect({ lang, site, mode = 'all', embedded = false }: { lang: Lang; site: Site; mode?: 'all' | 'social' | 'contact'; embedded?: boolean }) {
  const T = tr(lang), x = site.temple;
  const wa = (tel: string, phone: string) => ({ icon: 'wa', name: T.t('con_wa'), handle: phone, url: whatsappURL(tel, T.t('contact_wa_message')), cta: T.t('cta_wa'), call: tel });
  const channels: { icon: string; name: string; handle: string; url: string; cta: string; call?: string }[] = [
    { icon: 'yt-red', name: 'YouTube', handle: '@' + x.youtube.split('@')[1], url: x.youtube, cta: T.t('cta_yt') },
    { icon: 'ig-color', name: 'Instagram', handle: '@' + x.instagram.replace(/\/$/, '').split('/').pop(), url: x.instagram, cta: T.t('cta_ig') },
    { icon: 'fb-color', name: T.t('s_fb_name'), handle: T.t('feed_private'), url: x.facebook, cta: T.t('cta_fb') },
    ...(x.tiktok ? [{ icon: 'tt', name: 'TikTok', handle: '@' + x.tiktok.replace(/\/$/, '').split('@')[1], url: x.tiktok, cta: T.t('cta_tt') }] : []),
    ...(x.whatsappGroup ? [{ icon: 'wa-color', name: T.t('con_group'), handle: T.t('con_group_p'), url: x.whatsappGroup, cta: T.t('con_group_btn') }] : []),
    { ...wa(x.tel, x.phone), icon: 'wa-color' },
    ...(x.tel2 && x.phone2 ? [{ ...wa(x.tel2, x.phone2), icon: 'wa-color' }] : []),
  ];
  return (
    <section className={embedded ? 'embedded-connect' : 'band social'} id={mode === 'contact' ? 'contact-channels' : 'verbinden'} aria-label={mode === 'contact' ? T.t('con_wa') : undefined}>
      <div className="wrap">
        {mode !== 'contact' && (embedded ? <h3>{T.t('social_directory_h')}</h3> : <h2>{T.t('con_h')}</h2>)}
        {mode !== 'contact' && !embedded && <p className="muted" style={{ marginTop: 12, fontSize: '1.15rem' }}>{T.t('con_p')}</p>}
        <div className={'channels' + (mode !== 'contact' ? ' social-directory' : '')}>
          {channels.filter((channel) => mode === 'all' || (mode === 'contact' ? !!channel.call : !channel.call)).map((c) => (
            !c.call ? <article key={c.url} className={'channel social-channel' + (c.icon === 'wa-color' ? ' social-group' : '')}>
              <a className="social-channel-link" target="_blank" rel="noopener noreferrer" href={c.url} aria-label={c.cta}>
                <svg className="social-platform-icon" aria-hidden="true"><use href={`#ic-${c.icon}`} /></svg>
                <div className="social-channel-copy"><h3>{c.name}</h3><p>{c.handle}</p></div>
                <span className="social-channel-action">{T.t(c.icon === 'yt-red' ? 'social_subscribe' : c.icon === 'fb-color' || c.icon === 'wa-color' ? 'social_join' : 'social_follow')}<span aria-hidden="true">↗</span></span>
              </a>
            </article> : <article key={c.url} className="channel direct-contact">
              <div className="direct-contact-number"><svg aria-hidden="true"><use href="#ic-wa-color" /></svg><h3>{c.handle}</h3></div>
              <div className="direct-contact-actions">
                <a className="contact-whatsapp" target="_blank" rel="noopener noreferrer" href={c.url} aria-label={`WhatsApp ${c.handle}`}>WhatsApp</a>
                <a className="contact-call" href={`tel:${c.call}`} aria-label={`${T.t('cta_call')} ${c.handle}`}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M6 3H3c-1 9 9 19 18 18v-3l-5-3-3 3a16 16 0 0 1-7-7l3-3-3-5Z" /></svg>{T.t('cta_call')}</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
