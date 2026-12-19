'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { LESSON_BLOGS } from '@/lib/lesson-blogs';
import { HINDI_SESSIONS_2027, hindiCurriculumFor, isSampleCurriculum } from '@/lib/hindi-sessions';
import { tr } from '@/lib/i18n';
import type { Lang, Site, Tr } from '@/lib/types';
import type { WebsiteFiles } from '@/lib/website-files';
import { ContactForm } from '../ContactForm';
import { YouTubePlayer } from '../YouTubePlayer';
import { StudentResources } from './WebsiteFiles';

const STUDENT_VIDEOS: { id: string; start: number; description: Tr }[] = [
  { id: 'RaZKl3rff6g', start: 185, description: { nl: 'Al vele jaren krijgen jongeren hier de ruimte om te leren en te groeien.', en: 'Supporting young people in learning and growing over many years.', hi: 'कई वर्षों से युवाओं को सीखने और आगे बढ़ने के अवसर।' } },
  { id: '1bkBwtas6lo', start: 30, description: { nl: 'Jonge kinderen dragen samen shloka’s voor en ontdekken de kracht van deze traditie.', en: 'Young children come together to recite shlokas and explore this living tradition.', hi: 'छोटे बच्चे मिलकर श्लोकों का उच्चारण करते हैं और इस जीवंत परंपरा को सीखते हैं।' } },
  { id: 'HZCfYq6LsEM', start: 22, description: { nl: 'Kinderen leren en ontdekken samen door creatieve activiteiten.', en: 'Children learn, explore and express themselves through creative activities.', hi: 'बच्चे रचनात्मक गतिविधियों में भाग लेकर सीखते और अपनी प्रतिभा व्यक्त करते हैं।' } },
];

/** Lessons and courses: choose one or more, then sign up with one form. */
export function Lessons({ lang, site, files }: { lang: Lang; site: Site; files: WebsiteFiles }) {
  const T = tr(lang);
  const [picked, setPicked] = useState<Record<string, boolean>>({});
  const [studentVideo, setStudentVideo] = useState(0);
  const schedule = useRef<HTMLDetailsElement>(null);
  const courses = site.courses.filter((course) => course.id !== 'hindu-basics');
  const toggle = (id: string) => setPicked((p) => ({ ...p, [id]: !p[id] }));
  const any = Object.values(picked).some(Boolean);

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
        <h2>{T.t('les_h')}</h2>
        <p className="lead" style={{ marginTop: 12 }}>{T.t('les_p')}</p>
        <div className="lessons">
          {courses.map((c) => (
            <article key={c.id} className="lesson">
              <h4>{T.L(c.name)}</h4>
              <p>{T.L(c.desc)}</p>
              {c.next && <p className="les-next"><b>{T.t('les_next')}:</b> {T.fmt(c.next.date, { weekday: 'long', day: 'numeric', month: 'long' })}{c.next.theme ? `, ${T.t('les_theme')} ${T.L(c.next.theme)}` : ''}</p>}
              <small>{c.time ? `${T.t('les_sunday')} ${c.time}. ` : ''}{T.t(c.id === 'hindi' ? 'hindi_dates_note' : c.fixed ? 'courses_fixed' : 'courses_gated')}</small>
              {c.id === 'hindi' && <a href="#hindi-schedule" onClick={() => { if (schedule.current) schedule.current.open = true; }}>{T.t('hindi_schedule_link')}</a>}
              <button type="button" className={'btn' + (picked[c.id] ? '' : ' btn-line')} aria-pressed={!!picked[c.id]} onClick={() => toggle(c.id)}>{T.t(picked[c.id] ? 'les_picked' : 'les_btn')}</button>
            </article>
          ))}
        </div>
        <ContactForm lang={lang} kind="lessons" phone={site.temple.phone} email={site.temple.email} id="les-form" hidden={!any}>
          <fieldset><legend>{T.t('les_which')}</legend>
            <div className="checks">
              {courses.map((c) => <label key={c.id}><input type="checkbox" name="lessons" value={c.name.en ?? c.name.nl} checked={!!picked[c.id]} onChange={() => toggle(c.id)} />{T.L(c.name)}</label>)}
            </div>
          </fieldset>
          <label><span>{T.t('f_name')}</span><input type="text" name="name" required autoComplete="name" /></label>
          <label><span>{T.t('f_contact')}</span><input type="text" name="contact" required /></label>
          <label><span>{T.t('les_who')}</span><select name="for_whom">{T.t('les_who_opts').split('|').map((o) => <option key={o}>{o}</option>)}</select></label>
          <p className="muted small">{T.t('les_child')}</p>
          <button className="btn">{T.t('les_send')}</button>
        </ContactForm>
        <details ref={schedule} className="hindi-schedule" id="hindi-schedule">
          <summary><h3>{T.t('hindi_schedule_h')}</h3></summary>
          <p>{T.t('hindi_schedule_note')}</p>
          <table>
            <thead><tr><th scope="col">{T.t('schedule_date')}</th><th scope="col">{T.t('hindi_topic')}</th></tr></thead>
            <tbody>{HINDI_SESSIONS_2027.map((session) => {
              const date = T.fmt(session.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
              const curriculum = hindiCurriculumFor(session.date, files['hindi-curriculum']);
              return <tr key={session.date}>
                <td><time dateTime={session.date}>{date}</time></td>
                <td>{T.L(session.topic)}<br />
                  {curriculum ? <>
                    <a href={curriculum.href} target="_blank" rel="noopener noreferrer" aria-label={`${T.t('hindi_curriculum_open')}: ${date}`}>{T.t('hindi_curriculum_open')}</a>
                    {isSampleCurriculum(curriculum) && <span className="muted"> · {T.t('hindi_curriculum_sample')}</span>}
                  </> : <span className="muted">{T.t('hindi_curriculum_unavailable')}</span>}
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
                <Link className="btn btn-line" href={`/${lang}/lessons/blog/${blog.slug}`}>{T.t('blog_read')}</Link>
              </article>
            ))}
          </div>
          <div className="student-videos">
            <h3>{T.t('student_videos')}</h3>
            <div className="sangam-layout">
              <YouTubePlayer lang={lang} videos={STUDENT_VIDEOS.map((video) => ({ ...video, label: T.L(video.description) }))} title={T.t('student_videos')} onIndexChange={setStudentVideo} />
              <div className="sangam-story"><p aria-live="polite">{T.L(STUDENT_VIDEOS[studentVideo].description)}</p></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
