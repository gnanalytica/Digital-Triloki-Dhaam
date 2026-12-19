import { SectionRedirect } from '@/components/SectionRedirect';
import { pageContext, titled, type PageProps } from '@/lib/page';

export const generateMetadata = titled('join_h', 'community', true);

export default async function Page(props: PageProps) {
  const { lang } = await pageContext(props);
  return <SectionRedirect lang={lang} anchor="samen" />;
}
