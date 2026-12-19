'use client';
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { festivalsAt } from '@/lib/dates';
import { tr } from '@/lib/i18n';
import type { Lang, Site } from '@/lib/types';
import { ContactForm } from './ContactForm';

type Kind = 'lessons' | 'volunteer' | 'registration';
type Request = { kind: Kind; location: string; course?: string; event?: string; revision: number };
type Context = { request: Request | null; open: (kind: Kind, location: string, choice?: { course?: string; event?: string }) => void; setKind: (kind: Kind) => void; fields: Record<string, string>; setField: (key: string, value: string) => void; courses: string[]; setCourses: (value: string[]) => void; reset: () => void };
const SignupContext = createContext<Context | null>(null);
export function useSignup() {
  const value = useContext(SignupContext);
  if (!value) throw new Error('SignupProvider is required');
  return value;
}
function SignupState({ children }: { children: React.ReactNode }) {
  const [request, setRequest] = useState<Request | null>(null);
  const [fields, setFields] = useState<Record<string, string>>({});
  const [courses, setCourses] = useState<string[]>([]);
  return <SignupContext.Provider value={{ request, fields, courses, setCourses,
    reset: () => { setFields({}); setCourses([]); },
    setField: (key, value) => setFields((old) => ({ ...old, [key]: value })),
    setKind: (kind) => setRequest((old) => old ? { ...old, kind } : old),
    open: (kind, location, choice) => {
      if (choice?.course) setCourses((old) => old.includes(choice.course!) ? old : [...old, choice.course!]);
      if (choice?.event) setFields((old) => ({ ...old, event: choice.event! }));
      setRequest((old) => ({ kind, location, ...choice, revision: (old?.revision ?? 0) + 1 }));
    },
  }}>{children}</SignupContext.Provider>;
}
export function SignupProvider({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return <SignupState key={path}>{children}</SignupState>;
}

/** A single active registration form, placed beside the action that opened it. */
export function InlineSignup({ location, lang, site, today }: { location: string; lang: Lang; site: Site; today: string }) {
  const { request, fields, setField, courses, setCourses, setKind, reset } = useSignup();
  const heading = useRef<HTMLHeadingElement>(null);
  const active = request?.location === location;
  useEffect(() => {
    if (!active) return;
    heading.current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
    heading.current?.focus({ preventScroll: true });
  }, [active, request?.revision]);
  if (!active || !request) return null;
  const T = tr(lang);
  const events = festivalsAt(site.festivals, new Date(`${today}T12:00:00`)).filter((event) => !event.past && !event.pending);
  const eventValue = fields.event ?? (events[0] ? `${events[0].id} ${events[0].date}` : '');
  const field = (name: string) => ({ value: fields[name] ?? '', onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setField(name, event.target.value) });
  return <div className="inline-signup" id="signup-form">
    <h3 ref={heading} tabIndex={-1}>{T.t('signup_h')}</h3>
    <ContactForm key={request.kind} lang={lang} kind={request.kind} phone={site.temple.phone} email={site.temple.email} onSent={reset}>
      <label><span>{T.t('signup_type')}</span><select value={request.kind} onChange={(event) => setKind(event.target.value as Kind)}>
        <option value="lessons">{T.t('les_h')}</option><option value="volunteer">{T.t('join_seva_h')}</option><option value="registration">{T.t('signup_event')}</option>
      </select></label>
      {request.kind === 'lessons' && <fieldset><legend>{T.t('les_which')}</legend><div className="checks">{site.courses.map((course, index) => <label key={course.id}><input type="checkbox" name="lessons" value={course.name.en ?? course.name.nl} checked={courses.includes(course.id)} required={index === 0 && courses.length === 0} onChange={(event) => setCourses(event.target.checked ? [...courses, course.id] : courses.filter((id) => id !== course.id))} /><span translate={course.id === 'hindu-basics' ? 'no' : undefined}>{T.L(course.name)}</span></label>)}</div></fieldset>}
      {request.kind === 'registration' && <>
        <label><span>{T.t('signup_event')}</span><select name="event" required value={eventValue} onChange={(event) => setField('event', event.target.value)}><option value="" disabled>{T.t('signup_choose_event')}</option>{events.map((event) => <option key={`${event.id}-${event.date}`} value={`${event.id} ${event.date}`}>{T.L(event.name)} — {T.range(event)}</option>)}</select></label>
        <label><span>{T.t('reg_people')}</span><input type="number" name="people" min={1} max={30} step={1} value={fields.people ?? '1'} onChange={(event) => setField('people', event.target.value)} required inputMode="numeric" /></label>
      </>}
      {request.kind === 'volunteer' && <fieldset><legend>{T.t('c_seva_q')}</legend><div className="checks">{T.t('c_seva_opts').split('|').map((option, index) => <label key={option}><input type="checkbox" name="help_with" value={option} checked={fields[`help_${index}`] === 'yes'} onChange={(event) => setField(`help_${index}`, event.target.checked ? 'yes' : '')} />{option}</label>)}</div></fieldset>}
      <label><span>{T.t('f_name')}</span><input type="text" name="name" required autoComplete="name" {...field('name')} /></label>
      {request.kind === 'volunteer' ? <>
        <label><span>{T.t('f_phone')}</span><input name="phone" type="tel" required autoComplete="tel" {...field('phone')} /></label>
        <label><span>{T.t('f_email_opt')}</span><input name="email" type="email" autoComplete="email" {...field('email')} /></label>
      </> : <label><span>{T.t('f_contact')}</span><input type="text" name="contact" required {...field('contact')} /></label>}
      {request.kind === 'lessons' && <><label><span>{T.t('les_who')}</span><select name="for_whom" value={fields.for_whom ?? T.t('les_who_opts').split('|')[0]} onChange={(event) => setField('for_whom', event.target.value)}>{T.t('les_who_opts').split('|').map((option) => <option key={option}>{option}</option>)}</select></label><p className="muted small">{T.t('les_child')}</p></>}
      <button className="btn">{T.t(request.kind === 'lessons' ? 'les_send' : request.kind === 'volunteer' ? 'join_reg_btn' : 'reg_btn')}</button>
    </ContactForm>
  </div>;
}
