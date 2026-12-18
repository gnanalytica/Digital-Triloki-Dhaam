import { Knowledge } from '@/components/sections/Knowledge';
import { KidsCorner } from '@/components/sections/More';
import { ResourceCorner } from '@/components/sections/WebsiteFiles';
import { pageContext, titled, type PageProps } from '@/lib/page';
import { getWebsiteFiles } from '@/lib/website-files';

export const revalidate = 3600;
export const generateMetadata = titled('k_h');

export default async function Page(props: PageProps) {
  const { lang, today } = await pageContext(props);
  const files = getWebsiteFiles();
  return (
    <main id="main">
      <Knowledge lang={lang} today={today} />
      <ResourceCorner lang={lang} files={files} />
      <KidsCorner lang={lang} />
    </main>
  );
}
