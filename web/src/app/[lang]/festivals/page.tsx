import { Year } from '@/components/sections/Year';
import { getWebsiteFiles } from '@/lib/website-files';
import { pageContext, titled, type PageProps } from '@/lib/page';
export const revalidate = 3600;
export const generateMetadata = titled('nav_calendar', 'festivals');
export default async function Page(props: PageProps) {
  const { lang, site, today, T } = await pageContext(props);
  return <main id="main" className="detail-page home-flow"><h1 className="page-title-hidden">{T.t('nav_calendar')}</h1><Year lang={lang} site={site} today={today} gallery={getWebsiteFiles().gallery} /></main>;
}
