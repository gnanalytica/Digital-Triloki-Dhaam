import { Community } from '@/components/sections/Community';
import { getWebsiteFiles } from '@/lib/website-files';
import { getWebsiteVolunteers, getWebsiteCoreTeam, getWebsitePeople } from '@/lib/website-community';
import { pageContext, titled, type PageProps } from '@/lib/page';
export const revalidate = 3600;
export const generateMetadata = titled('community_h', 'community');
export default async function Page(props: PageProps) {
  const { lang, site, today, T } = await pageContext(props);
  return <main id="main" className="detail-page home-flow"><Community lang={lang} site={site} today={today} gallery={getWebsiteFiles().gallery} volunteers={getWebsiteVolunteers()} coreTeam={getWebsiteCoreTeam()} people={getWebsitePeople()} /></main>;
}
