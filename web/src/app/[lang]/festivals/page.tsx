import { Follow } from '@/components/sections/Follow';
import { Year } from '@/components/sections/Year';
import { pageContext, titled, type PageProps } from '@/lib/page';
import { getWebsiteFiles } from '@/lib/website-files';

export const revalidate = 3600;
export const generateMetadata = titled('year_h');

export default async function Page(props: PageProps) {
  const { lang, site, today } = await pageContext(props);
  const files = getWebsiteFiles();
  return (
    <main id="main">
      <Year lang={lang} site={site} today={today} gallery={files.gallery} flyers={files.flyers} />
      <Follow lang={lang} site={site} today={today} />
    </main>
  );
}
