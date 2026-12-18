import { Garland } from '@/components/Ornament';
import { Donate } from '@/components/sections/Donate';
import { Follow } from '@/components/sections/Follow';
import { Hero } from '@/components/sections/Hero';
import { GettingThere, Inside } from '@/components/sections/Inside';
import { Intro } from '@/components/sections/Intro';
import { Knowledge } from '@/components/sections/Knowledge';
import { Lessons } from '@/components/sections/Lessons';
import { KidsCorner, More } from '@/components/sections/More';
import { RouteTabs } from '@/components/sections/RouteTabs';
import { Sangam } from '@/components/sections/Sangam';
import { Faq, Mural, Puja } from '@/components/sections/Small';
import { Together } from '@/components/sections/Together';
import { Year } from '@/components/sections/Year';
import { ResourceCorner } from '@/components/sections/WebsiteFiles';
import { pageContext, type PageProps } from '@/lib/page';
import { getWebsiteFiles } from '@/lib/website-files';
import { getWebsiteDonation } from '@/lib/website-donations';
import { getWebsitePujaItems, getWebsiteVolunteers } from '@/lib/website-community';

// Dates on the page (next service, next festival, lit lamps) are refreshed hourly on the server and live in the browser.
export const revalidate = 3600;

/** The whole site as one flowing page. Every section also has a page of its own (see src/lib/pages.ts). */
export default async function Home(props: PageProps) {
  const { lang, site, today } = await pageContext(props);
  const all = { lang, site, today };
  const files = getWebsiteFiles();
  return (
    <main id="main">
      <Hero lang={lang} />
      <Intro {...all} />
      <Garland />
      <RouteTabs {...all} />
      <GettingThere lang={lang} site={site} />
      <RouteTabs {...all} group="contact" />
      <Sangam lang={lang} site={site} />
      <Inside lang={lang} site={site} />
      <Mural image="altar" />
      <Year {...all} gallery={files.gallery} flyers={files.flyers} />
      <Knowledge lang={lang} today={today} />
      <ResourceCorner lang={lang} files={files} />
      <KidsCorner lang={lang} />
      <Lessons lang={lang} site={site} files={files} />
      <RouteTabs {...all} group="learn" />
      <Mural image="shiva" variant="b" />
      <Together {...all} volunteers={getWebsiteVolunteers()} />
      <RouteTabs {...all} group="help" />
      <Follow {...all} />
      <Puja lang={lang} site={site} items={getWebsitePujaItems()} />
      <More {...all} />
      <Faq lang={lang} site={site} />
      <Donate lang={lang} site={site} donation={getWebsiteDonation(site.temple)} />
    </main>
  );
}
