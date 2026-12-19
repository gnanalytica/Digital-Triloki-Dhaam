import { SectionRedirect } from '@/components/SectionRedirect';
import { pageContext, titled, type PageProps } from '@/lib/page';

export const generateMetadata = titled('les_h', 'learning', true);

export default async function Page(props: PageProps) {
  const { lang } = await pageContext(props);
  return <SectionRedirect learning lang={lang} anchor="lessen" />;
}
