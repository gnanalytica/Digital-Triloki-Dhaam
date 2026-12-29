import { Year } from '@/components/sections/Year';
import { getWebsiteFiles } from '@/lib/website-files';
import { pageContext, titled, type PageProps } from '@/lib/page';
export const revalidate = 3600;
export const generateMetadata = titled('year_h', 'festivals');
export default async function Page(props: PageProps) {
  const { lang, site, today, T } = await pageContext(props);
  const files = getWebsiteFiles();
  return <main id="main" className="detail-page home-flow"><h1 className="page-title-hidden">{T.t('year_h')}</h1><Year lang={lang} site={site} today={today} flyers={files.flyers} gallery={files.gallery} /></main>;
}
