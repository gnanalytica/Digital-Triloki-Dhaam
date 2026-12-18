import { More } from '@/components/sections/More';
import { Puja } from '@/components/sections/Small';
import { Together } from '@/components/sections/Together';
import { Sangam } from '@/components/sections/Sangam';
import { RouteTabs } from '@/components/sections/RouteTabs';
import { pageContext, titled, type PageProps } from '@/lib/page';
import { getWebsitePujaItems, getWebsiteVolunteers } from '@/lib/website-community';

export const revalidate = 3600;
export const generateMetadata = titled('join_h');

export default async function Page(props: PageProps) {
  const { lang, site, today } = await pageContext(props);
  return (
    <main id="main">
      <Sangam lang={lang} site={site} />
      <Together lang={lang} site={site} today={today} volunteers={getWebsiteVolunteers()} />
      <RouteTabs lang={lang} site={site} today={today} group="help" />
      <More lang={lang} site={site} today={today} />
      <Puja lang={lang} site={site} items={getWebsitePujaItems()} />
    </main>
  );
}
