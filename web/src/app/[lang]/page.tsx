import { templeSchema } from '@/lib/seo';
import Link from 'next/link';
import { Hero } from '@/components/sections/Hero';
import { Upcoming } from '@/components/sections/Upcoming';
import { getWebsiteFiles } from '@/lib/website-files';
import { pageContext, type PageProps } from '@/lib/page';
export const revalidate = 3600;
export default async function Home(props: PageProps) {
  const { lang, site, today, T } = await pageContext(props);
  return <main id="main" className="home-flow">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(templeSchema(site, lang)).replace(/</g, '\\u003c') }} />
    <Hero lang={lang} site={site} today={today} />
    <Upcoming lang={lang} site={site} today={today} flyers={getWebsiteFiles().flyers} />
    <section className="band home-destinations"><div className="wrap">
      <h2>{T.t('footer_explore')}</h2>
      <div className="home-destination-grid">{[['learning', 'learning_title', 'learning_intro'], ['community', 'community_h', 'community_p'], ['store', 'store_h', 'shop_p']].map(([slug, title, copy]) => <Link key={slug} href={`/${lang}/${slug}`}><h3>{T.t(title)}</h3><p>{T.t(copy)}</p><span aria-hidden="true">↗</span></Link>)}</div>
    </div></section>
  </main>;
}
