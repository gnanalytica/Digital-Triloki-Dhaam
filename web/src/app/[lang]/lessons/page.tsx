import { Lessons } from '@/components/sections/Lessons';
import { RouteTabs } from '@/components/sections/RouteTabs';
import { Faq } from '@/components/sections/Small';
import { pageContext, titled, type PageProps } from '@/lib/page';
import { getWebsiteFiles } from '@/lib/website-files';

export const revalidate = 3600;
export const generateMetadata = titled('les_h');

export default async function Page(props: PageProps) {
  const { lang, site, today } = await pageContext(props);
  const files = getWebsiteFiles();
  return (
    <main id="main">
      <Lessons lang={lang} site={site} files={files} />
      <RouteTabs lang={lang} site={site} today={today} group="learn" />
      <Faq lang={lang} site={site} />
    </main>
  );
}
