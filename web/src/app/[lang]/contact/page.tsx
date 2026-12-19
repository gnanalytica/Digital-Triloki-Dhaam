import { ContactSection } from '@/components/sections/ContactSection';
import { pageContext, titled, type PageProps } from '@/lib/page';
export const revalidate = 3600;
export const generateMetadata = titled('contact_us', 'contact');
export default async function Page(props: PageProps) {
  const { lang, site, today, T } = await pageContext(props);
  return <main id="main" className="detail-page home-flow"><h1 className="page-title-hidden">{T.t('contact_us')}</h1><ContactSection lang={lang} site={site} today={today} /></main>;
}
