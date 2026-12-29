'use client';
import Link from 'next/link';
import { tr } from '@/lib/i18n';
import { HINDI_SESSIONS_2027 } from '@/lib/hindi-sessions';
import { galleryPhotoLabel } from '@/lib/media-labels';
import type { Lang, Site } from '@/lib/types';
import type { WebsiteFiles } from '@/lib/website-files';
import { InlineSignup, useSignup } from '../Signup';

export function LearningHighlight({ lang, site, today, files }: { lang: Lang; site: Site; today: string; files: WebsiteFiles }) {
  const T = tr(lang);
  const { open } = useSignup();
  const courses = site.courses.filter((course) => course.id === 'hindu-basics' || course.id === 'hindi');
  const nextHindi = HINDI_SESSIONS_2027.find((session) => session.date >= today);
  const photo = files.gallery.find((file) => /teaching.*gita/i.test(file.title)) ?? files.gallery[0];
  return <section className="band learning-portal" id="learning-highlight" aria-labelledby="learning-preview-title">
    <div className="wrap">
      <header className="learning-portal-heading"><h2 id="learning-preview-title">{T.t('learning_title')}</h2><p>{T.t('learning_intro')}</p></header>
      <div className="learning-portal-layout">
        <div className="learning-discover">
          <Link className="learning-feature" href={`/${lang}/learning`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {photo && <img src={photo.href} alt={galleryPhotoLabel(photo.title, lang)} width={900} height={600} loading="lazy" />}
            <span className="learning-feature-caption"><span>{T.t('learning_cta')}</span><span aria-hidden="true">↗</span></span>
          </Link>
          <nav className="learning-resource-links" aria-label={T.t('learning_title')}>
            <Link href={`/${lang}/learning#kennis`}>{T.t('home_knowledge_link')}</Link>
            <Link href={`/${lang}/learning#kids-corner`}>{T.t('ft_kids_h')}</Link>
            <Link href={`/${lang}/learning#student-corner`}>{T.t('blog_label')}</Link>
          </nav>
        </div>
        <div className="learning-class-previews" id="lessen">
          <h3>{T.t('learning_classes_h')}</h3>
          {courses.map((course) => {
            const nextDate = course.id === 'hindi' ? nextHindi?.date : course.next && course.next.date >= today ? course.next.date : undefined;
            return <details key={course.id} className="learning-class-preview">
              <summary><span className="learning-class-mark" lang="sa" aria-hidden="true">{course.id === 'hindi' ? 'अ' : 'ॐ'}</span><span className="learning-class-label"><strong>{T.L(course.name)}</strong><small>{nextDate ? `${T.t('les_next')}: ${T.fmt(nextDate, { day: 'numeric', month: 'long' })}` : T.t('learning_class_details')}</small></span><span className="learning-expand" aria-hidden="true" /></summary>
              <div className="learning-class-body"><p>{T.L(course.desc)}</p>
                <p className="muted">{course.time ? `${T.t('les_sunday')} ${course.time}. ` : ''}{T.t(course.id === 'hindi' ? 'hindi_dates_note' : course.fixed ? 'courses_fixed' : 'courses_gated')}</p>
                {course.next?.theme && nextDate && <p>{T.t('les_theme')}: {T.L(course.next.theme)}</p>}
                <div className="learning-class-actions"><button className="btn btn-line" type="button" onClick={() => open('lessons', 'lessons', { course: course.id })}>{T.t('les_btn')}</button><Link href={`/${lang}/learning#${course.id === 'hindi' ? 'hindi-schedule' : 'lessen'}`}>{T.t('learning_class_more')}</Link></div>
              </div>
            </details>;
          })}
        </div>
      </div>
      <InlineSignup location="lessons" lang={lang} site={site} today={today} />
    </div>
  </section>;
}
