import { Puja } from '@/components/sections/Small';
import { RouteTabs } from '@/components/sections/RouteTabs';
import { getWebsitePujaItems, getWebsitePujaPreviews } from '@/lib/website-community';
import { pageContext, titled, type PageProps } from '@/lib/page';
export const revalidate = 3600;
export const generateMetadata = titled('store_h', 'store');
export default async function Page(props: PageProps) {
  const { lang, site, today, T } = await pageContext(props);
  return <main id="main" className="detail-page home-flow"><Puja lang={lang} site={site} items={getWebsitePujaItems()} previews={getWebsitePujaPreviews()}><RouteTabs embedded lang={lang} site={site} today={today} group="services" /></Puja></main>;
}
