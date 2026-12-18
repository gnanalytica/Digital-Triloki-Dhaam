import { Lessons } from '@/components/sections/Lessons';
import { Faq } from '@/components/sections/Small';
import { ResourceCorner } from '@/components/sections/WebsiteFiles';
import { pageContext, titled, type PageProps } from '@/lib/page';
import { getWebsiteFiles } from '@/lib/website-files';

export const revalidate = 3600;
export const generateMetadata = titled('les_h');

export default async function Page(props: PageProps) {
  const { lang, site, today } = await pageContext(props);
  const files = getWebsiteFiles();
  return (
    <main id="main">
      <Lessons lang={lang} site={site} />
      <ResourceCorner lang={lang} files={files} />
      <Faq lang={lang} site={site} />
    </main>
  );
}
