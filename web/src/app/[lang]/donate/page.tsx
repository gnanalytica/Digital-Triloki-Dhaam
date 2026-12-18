import { Donate } from '@/components/sections/Donate';
import { Puja } from '@/components/sections/Small';
import { pageContext, titled, type PageProps } from '@/lib/page';
import { getWebsiteDonation } from '@/lib/website-donations';
import { getWebsitePujaItems } from '@/lib/website-community';

export const revalidate = 3600;
export const generateMetadata = titled('donate_h');

export default async function Page(props: PageProps) {
  const { lang, site, today } = await pageContext(props);
  return (
    <main id="main">
      <Donate lang={lang} site={site} donation={getWebsiteDonation(site.temple)} />
      <Puja lang={lang} site={site} items={getWebsitePujaItems()} />
    </main>
  );
}
