'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { LESSON_BLOGS } from '@/lib/lesson-blogs';
import { HINDI_SESSIONS_2027, hindiCurriculumFor, isSampleCurriculum } from '@/lib/hindi-sessions';
import { tr } from '@/lib/i18n';
import type { Lang, Site, Tr } from '@/lib/types';
import type { WebsiteFiles } from '@/lib/website-files';
import { InlineSignup, useSignup } from '../Signup';
import { LessonArtwork } from '../LessonArtwork';
import { YouTubePlayer } from '../YouTubePlayer';
import { StudentResources } from './WebsiteFiles';

const STUDENT_VIDEOS: { id: string; start: number; description: Tr }[] = [
  { id: 'RaZKl3rff6g', start: 185, description: { nl: 'Al vele jaren krijgen jongeren hier de ruimte om te leren en te groeien.', en: 'Supporting young people in learning and growing over many years.', hi: 'कई वर्षों से युवाओं को सीखने और आगे बढ़ने के अवसर।' } },
  { id: '1bkBwtas6lo', start: 30, description: { nl: 'Jonge kinderen dragen samen shloka’s voor en ontdekken de kracht van deze traditie.', en: 'Young children come together to recite shlokas and explore this living tradition.', hi: 'छोटे बच्चे मिलकर श्लोकों का उच्चारण करते हैं और इस जीवंत परंपरा को सीखते हैं।' } },
  { id: 'HZCfYq6LsEM', start: 22, description: { nl: 'Kinderen leren en ontdekken samen door creatieve activiteiten.', en: 'Children learn, explore and express themselves through creative activities.', hi: 'बच्चे रचनात्मक गतिविधियों में भाग लेकर सीखते और अपनी प्रतिभा व्यक्त करते हैं।' } },
];

/** Lessons and courses: choose one or more, then sign up with one form. */
export function Lessons({ lang, site, files, articles, today, compact = false }: { lang: Lang; site: Site; files: WebsiteFiles; today: string; articles?: { slug: string; html: string }[]; compact?: boolean }) {
  const T = tr(lang);
  const { open } = useSignup();
  const schedule = useRef<HTMLDetailsElement>(null);
  const sampleCurriculum = files['hindi-curriculum'].find(isSampleCurriculum);
  const courses = compact ? site.courses.filter((course) => course.id === 'hindi' || course.id === 'hindu-basics') : site.courses;
  const nextHindi = HINDI_SESSIONS_2027.find((session) => session.date >= today);

  useEffect(() => {
    const openSchedule = () => {
      if (window.location.hash === '#hindi-schedule' && schedule.current) schedule.current.open = true;
    };
    openSchedule();
    window.addEventListener('hashchange', openSchedule);
    return () => window.removeEventListener('hashchange', openSchedule);
  }, []);

  return (
    <section className="band band-les" id="lessen">
      <div className="wrap">
        <h2>{T.t(compact ? 'learning_upcoming' : 'les_h')}</h2>
        <p className="lead" style={{ marginTop: 12 }}>{T.t(compact ? 'learning_quick' : 'les_p')}</p>
        <div className="lessons">
          {courses.map((c) => (
            <article key={c.id} className={`lesson lesson-course lesson-course-${c.id}`}>
              <LessonArtwork subject={c.id} />
              <div className="lesson-course-body">
              <h4 translate={c.id === 'hindu-basics' ? 'no' : undefined}>{T.L(c.name)}</h4>
              <p>{T.L(c.desc)}</p>
              {c.id === 'hindi' && nextHindi && <p className="les-next"><b>{T.t('les_next')}:</b> <time dateTime={nextHindi.date}>{T.fmt(nextHindi.date, { weekday: 'long', day: 'numeric', month: 'long' })}</time></p>}
              {c.next && c.id !== 'hindi' && c.next.date >= today && <p className="les-next"><b>{T.t('les_next')}:</b> {T.fmt(c.next.date, { weekday: 'long', day: 'numeric', month: 'long' })}{c.next.theme ? `, ${T.t('les_theme')} ${T.L(c.next.theme)}` : ''}</p>}
              <small className="lesson-schedule">{c.time ? `${T.t('les_sunday')} ${c.time}. ` : ''}{T.t(c.id === 'hindi' ? 'hindi_dates_note' : c.fixed ? 'courses_fixed' : 'courses_gated')}</small>
              <div className="lesson-course-actions">
              {c.id === 'hindi' && <a href={compact ? `/${lang}/learning#hindi-schedule` : "#hindi-schedule"} onClick={() => { if (schedule.current) schedule.current.open = true; }}>{T.t('hindi_schedule_link')}</a>}
              <button type="button" className="btn btn-line" onClick={() => open('lessons', 'lessons', { course: c.id })}>{T.t('les_btn')}<span aria-hidden="true"> ↗</span></button>
              </div></div>
            </article>
          ))}
        </div>
        <InlineSignup location="lessons" lang={lang} site={site} today={today} />
        {!compact && <>
        <details ref={schedule} className="hindi-schedule" id="hindi-schedule">
          <summary><h3>{T.t('hindi_schedule_h')}</h3></summary>
          <p>{T.t('hindi_schedule_note')}</p>
          {sampleCurriculum && <div className="sample-curriculum"><a href={sampleCurriculum.href} target="_blank" rel="noopener noreferrer">{T.t('hindi_sample_open')}</a><p>{T.t('hindi_sample_note')}</p></div>}
          <table>
            <thead><tr><th scope="col">{T.t('schedule_date')}</th><th scope="col">{T.t('hindi_topic')}</th></tr></thead>
            <tbody>{HINDI_SESSIONS_2027.map((session) => {
              const date = T.fmt(session.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
              const curriculum = hindiCurriculumFor(session.date, files['hindi-curriculum']);
              const curriculumLabel = T.t('hindi_curriculum_open');
              return <tr key={session.date}>
                <td><time dateTime={session.date}>{date}</time></td>
                <td>{T.L(session.topic)}<br />
                  {curriculum
                    ? <a href={curriculum.href} target="_blank" rel="noopener noreferrer" aria-label={`${curriculumLabel}: ${date}`}>{curriculumLabel}</a>
                    : <span className="muted">{T.t('hindi_curriculum_unavailable')}</span>}
                </td>
              </tr>;
            })}</tbody>
          </table>
        </details>
        <div className="student-corner" id="student-corner">
          <h2>{T.t('blog_label')}</h2>
          <StudentResources files={files} lang={lang} />
          <h3 className="student-stories">{T.t('blog_heading')}</h3>
          <p>{T.t('blog_intro')}</p>
          <div className="blog-cards">
            {LESSON_BLOGS.map((blog) => (
              <article className="blog-card" key={blog.slug}>
                <p className="blog-card-date">{T.L(blog.date)}</p>
                <h4>{T.L(blog.title)}</h4>
                <p>{T.L(blog.summary)}</p>
                {articles?.find((article) => article.slug === blog.slug) ? <details id={`blog-${blog.slug}`} className="lesson-article">
                  <summary>{T.t('blog_read')}</summary>
                  <div className="blog-content" lang={lang} dangerouslySetInnerHTML={{ __html: articles.find((article) => article.slug === blog.slug)!.html }} />
                </details> : <Link className="btn btn-line" href={`/${lang}/learning#blog-${blog.slug}`}>{T.t('blog_read')}</Link>}
              </article>
            ))}
          </div>
          <div className="student-videos">
            <h3>{T.t('student_videos')}</h3>
            <div className="student-video-library">
              <YouTubePlayer layout="playlist" lang={lang} videos={STUDENT_VIDEOS.map((video) => ({ ...video, label: T.L(video.description) }))} title={T.t('student_videos')} />
            </div>
          </div>
        </div>
        </>}
      </div>
    </section>
  );
}
