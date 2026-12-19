import { Donate } from '@/components/sections/Donate';
import { getWebsiteDonation } from '@/lib/website-donations';
import { pageContext, titled, type PageProps } from '@/lib/page';
export const revalidate = 3600;
export const generateMetadata = titled('nav_donate', 'donate');
export default async function Page(props: PageProps) {
  const { lang, site, today, T } = await pageContext(props);
  return <main id="main" className="detail-page home-flow"><h1 className="page-title-hidden">{T.t('nav_donate')}</h1><Donate lang={lang} site={site} donation={getWebsiteDonation(site.temple)} /></main>;
}
