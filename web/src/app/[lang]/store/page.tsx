import { Puja } from '@/components/sections/Small';
import { PanditServices } from '@/components/PanditServices';
import { getWebsitePujaItems, getWebsitePujaPreviews } from '@/lib/website-community';
import { pageContext, titled, type PageProps } from '@/lib/page';
export const revalidate = 3600;
export const generateMetadata = titled('store_h', 'store');
export default async function Page(props: PageProps) {
  const { lang, site } = await pageContext(props);
  return <main id="main" className="detail-page home-flow"><Puja lang={lang} site={site} items={getWebsitePujaItems()} previews={getWebsitePujaPreviews()}><PanditServices lang={lang} site={site} /></Puja></main>;
}
