import { Intro } from '@/components/sections/Intro';
import { VisitGuide } from '@/components/sections/VisitGuide';
import { Inside } from '@/components/sections/Inside';
import { pageContext, titled, type PageProps } from '@/lib/page';
export const revalidate = 3600;
export const generateMetadata = titled('nav_visit', 'visit');
export default async function Page(props: PageProps) {
  const { lang, site, today, T } = await pageContext(props);
  return <main id="main" className="detail-page home-flow"><section className="band" id="wegwijs"><div className="wrap"><h1 className="detail-page-title">{T.t('nav_visit')}</h1></div><Intro lang={lang} site={site} today={today} /><VisitGuide lang={lang} site={site} /></section><Inside lang={lang} site={site} /></main>;
}
