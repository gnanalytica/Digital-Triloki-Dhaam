import { pageContext, titled, type PageProps } from '@/lib/page';
import { PRIVACY } from '@/lib/privacy';
import { Rangoli } from '@/components/Ornament';
export const generateMetadata = titled('privacy_h', 'privacy');
export default async function Page(props: PageProps) {
  const { lang, site, T } = await pageContext(props);
  const notice = PRIVACY[lang];
  return <main id="main" className="detail-page"><section className="band band-les privacy-page" id="privacy"><Rangoli variant="d" /><div className="wrap">
    <h1>{T.t('privacy_h')}</h1><p className="lead">{notice.intro}</p>
    <aside className="privacy-review"><p>{notice.review}</p></aside>
    <div className="privacy-layout"><article>{notice.sections.map((section, index) => <section key={section.title} id={`privacy-${index + 1}`}><h2>{section.title}</h2>{section.text.map(text => <p key={text}>{text}</p>)}</section>)}</article>
      <aside className="privacy-contact"><h2>{T.t('contact_h')}</h2><p>{notice.contact}</p><address>{site.temple.legalName}<br />{site.temple.street}<br />{site.temple.postal}<br /><a href={`mailto:${site.temple.email}`}>{site.temple.email}</a><br /><a href={`tel:${site.temple.tel}`}>{site.temple.phone}</a></address><p><a href="https://www.autoriteitpersoonsgegevens.nl/" target="_blank" rel="noopener noreferrer">Autoriteit Persoonsgegevens ↗</a></p></aside>
    </div>
  </div></section></main>;
}
