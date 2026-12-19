import { SectionRedirect } from '@/components/SectionRedirect';
import { pageContext, titled, type PageProps } from '@/lib/page';

// Keep existing visit links and their section fragments working on the homepage.
export const generateMetadata = titled('nav_visit', '', true);
export default async function Page(props: PageProps) {
  const { lang } = await pageContext(props);
  return <SectionRedirect lang={lang} anchor="wegwijs" />;
}
