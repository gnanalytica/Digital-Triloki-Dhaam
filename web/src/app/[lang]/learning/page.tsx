import { SectionNav } from '@/components/SectionNav';
import { HINDI_SESSIONS_2027 } from '@/lib/hindi-sessions';
import Link from 'next/link';
import { Knowledge } from '@/components/sections/Knowledge';
import { ResourceCorner } from '@/components/sections/WebsiteFiles';
import { KidsCorner } from '@/components/sections/More';
import { Lessons } from '@/components/sections/Lessons';
import { getLessonContent } from '@/lib/lesson-content';
import { getWebsiteFiles } from '@/lib/website-files';
import { LANGS } from '@/lib/types';
import { pageContext, titled, type PageProps } from '@/lib/page';

export const revalidate = 3600;
export async function generateMetadata(props: PageProps) {
  const { lang } = await pageContext(props);
  return { ...await titled('learning_title')(props), alternates: { canonical: `/${lang}/learning`, languages: Object.fromEntries(LANGS.map((language) => [language, `/${language}/learning`])) } };
}

export default async function LearningCentre(props: PageProps) {
  const { lang, site, today, T } = await pageContext(props);
  const files = getWebsiteFiles();
  const photo = files.gallery.find(file => /teaching.*gita/i.test(file.title)) ?? files.gallery[0];
  const nextHindi = HINDI_SESSIONS_2027.find(session => session.date >= today);
  return <main id="main" className="learning-centre">
    <section className="learning-welcome learning-studio band">
      <div className="wrap learning-studio-layout">
        <div className="learning-studio-copy">
          <Link className="learning-back" href={`/${lang}`}>← {T.t('learning_back')}</Link>
          <h1>{T.t('learning_title')}</h1><p className="lead">{T.t('learning_intro')}</p>
          <div className="learning-invitations">
            <a href="#lessen"><span aria-hidden="true">अ</span><strong>{T.t('les_h')}</strong><small>{T.t('studio_classes')}</small></a>
            <a href="#kennis"><span aria-hidden="true">ॐ</span><strong>{T.t('k_h')}</strong><small>{T.t('studio_wisdom')}</small></a>
            <a href="#student-corner"><span aria-hidden="true">♫</span><strong>{T.t('blog_label')}</strong><small>{T.t('studio_watch')}</small></a>
          </div>
        </div>
        <div className="learning-studio-visual">
          <span className="learning-word" lang="sa" aria-hidden="true">विद्या</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {photo && <img src={photo.href} alt={photo.title.replace(/_/g, ' ')} width={900} height={700} fetchPriority="high" />}
          <div className="learning-next-session"><span>{T.t('les_next')}</span><strong>{T.t('les_hindi_name')}</strong><p>{nextHindi ? T.fmt(nextHindi.date, { weekday: 'long', day: 'numeric', month: 'long' }) : T.t('courses_gated')}</p><a href="#hindi-schedule">{T.t('hindi_schedule_h')}</a></div>
        </div>
      </div>
    </section>
    <SectionNav label={T.t('learning_title')} items={[['lessen', 'les_h'], ['kennis', 'k_h'], ['knowledge-corner', 'knowledge_corner'], ['student-corner', 'blog_label'], ['kids-corner', 'ft_kids_h']].map(([id, label]) => ({ id, label: T.t(label) }))} />
    <Lessons lang={lang} site={site} today={today} files={files} articles={getLessonContent(lang)} />
    <Knowledge lang={lang} today={today} />
    <ResourceCorner lang={lang} files={files} />
    <KidsCorner lang={lang} />
  </main>;
}
