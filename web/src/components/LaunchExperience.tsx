'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { createLaunchBells } from '@/lib/launch-bells';
import type { Lang } from '@/lib/types';
import { LAUNCH_SECONDS, launchSecondsRemaining } from '@/lib/launch';
import './LaunchExperience.css';

const COPY = {
  nl: {
    title: 'Een nieuw hoofdstuk voor onze mandir',
    intro: 'Samen openen we het digitale thuis van Mandir Triloki Dhaam.',
    ready: 'Welkom bij de feestelijke opening',
    launch: 'Open de website', countdown: 'De opening begint over', seconds: 'seconden',
    opening: 'De gordijnen gaan open…', skip: 'Direct naar de website', language: 'Taal',
  },
  en: {
    title: 'A new chapter for our mandir',
    intro: 'Together, we open the digital home of Mandir Triloki Dhaam.',
    ready: 'Welcome to the inauguration',
    launch: 'Launch website', countdown: 'The opening begins in', seconds: 'seconds',
    opening: 'The curtains are opening…', skip: 'Go directly to the website', language: 'Language',
  },
  hi: {
    title: 'हमारे मंदिर का एक नया अध्याय',
    intro: 'आइए, मिलकर मंदिर त्रिलोकी धाम के डिजिटल मंच का शुभारंभ करें।',
    ready: 'शुभारंभ समारोह में आपका स्वागत है',
    launch: 'वेबसाइट का शुभारंभ करें', countdown: 'शुभारंभ में शेष', seconds: 'सेकंड',
    opening: 'पर्दे खुल रहे हैं…', skip: 'सीधे वेबसाइट पर जाएँ', language: 'भाषा',
  },
};

const BELLS = {
  nl: { on: 'Tempelbellen aan', off: 'Tempelbellen uit' },
  en: { on: 'Temple bells on', off: 'Temple bells off' },
  hi: { on: 'मंदिर की घंटियाँ चालू', off: 'मंदिर की घंटियाँ बंद' },
};

// Stable positions keep server and client rendering identical.
const CELEBRATION = Array.from({ length: 56 }, (_, index) => ({
  petal: index % 3 !== 0,
  style: {
    '--fall-x': `${(index * 37 + 11) % 100}%`,
    '--fall-drift': `${(index % 2 ? 1 : -1) * (22 + index % 65)}px`,
    '--fall-delay': `${(index % 9) * 0.09}s`,
    '--fall-duration': `${3.2 + (index % 7) * 0.16}s`,
    '--fall-turn': `${(index % 2 ? 1 : -1) * (240 + index * 13)}deg`,
    '--petal-color': ['#f5ad45', '#d55272', '#f4c864', '#e994a0'][index % 4],
  } as CSSProperties,
}));

const CONTROL = {
  nl: { waiting: 'De website opent zodra de ceremonie begint.', organiser: 'Toegang voor organisatoren', code: 'Launchcode', unlock: 'Ontgrendel de bediening', test: 'Test de gordijnen', testNote: 'Deze test opent de website alleen in uw browser. Bezoekers blijven wachten.', testLabel: 'Test — alleen in deze browser', live: 'Open voor iedereen', confirm: 'Dit opent de website voor alle bezoekers na tien seconden. Deze opening kan hierna niet worden teruggedraaid.', start: 'Start de officiële opening', cancel: 'Annuleren', invalid: 'De code is niet geldig. Controleer de code en probeer opnieuw.', error: 'De bediening is tijdelijk niet beschikbaar. Probeer het opnieuw.', statusError: 'De openingsstatus kon niet worden opgehaald. Er wordt opnieuw verbinding gemaakt.', busy: 'Even geduld…', tooMany: 'Te veel pogingen. Wacht een minuut en probeer opnieuw.' },
  en: { waiting: 'The website will open when the ceremony begins.', organiser: 'Organiser access', code: 'Launch code', unlock: 'Unlock launch controls', test: 'Test the curtains', testNote: 'This test opens the website only in your browser. Other visitors keep waiting.', testLabel: 'Rehearsal — this browser only', live: 'Launch for everyone', confirm: 'This opens the website for all visitors after ten seconds. The opening cannot be undone here.', start: 'Start the official launch', cancel: 'Cancel', invalid: 'The code is not valid. Check it and try again.', error: 'Launch controls are temporarily unavailable. Please try again.', statusError: 'The launch status could not be loaded. Reconnecting…', busy: 'Please wait…', tooMany: 'Too many attempts. Wait a minute and try again.' },
  hi: { waiting: 'समारोह शुरू होने पर वेबसाइट खुल जाएगी।', organiser: 'आयोजकों के लिए प्रवेश', code: 'शुभारंभ कोड', unlock: 'शुभारंभ के नियंत्रण खोलें', test: 'पर्दों का परीक्षण करें', testNote: 'इस परीक्षण से वेबसाइट केवल आपके ब्राउज़र में खुलेगी। अन्य आगंतुक प्रतीक्षा करेंगे।', testLabel: 'अभ्यास — केवल इस ब्राउज़र में', live: 'सभी के लिए शुभारंभ करें', confirm: 'दस सेकंड के बाद वेबसाइट सभी आगंतुकों के लिए खुल जाएगी। यहाँ से इसे दोबारा बंद नहीं किया जा सकता।', start: 'आधिकारिक शुभारंभ शुरू करें', cancel: 'रद्द करें', invalid: 'कोड सही नहीं है। जाँच करके दोबारा प्रयास करें।', error: 'शुभारंभ के नियंत्रण अभी उपलब्ध नहीं हैं। फिर प्रयास करें।', statusError: 'शुभारंभ की स्थिति प्राप्त नहीं हुई। दोबारा संपर्क किया जा रहा है।', busy: 'कृपया प्रतीक्षा करें…', tooMany: 'बहुत अधिक प्रयास हुए हैं। एक मिनट बाद फिर प्रयास करें।' },
};

/** Public waiting room with server-authorised rehearsal and shared launch controls. */
export function LaunchExperience({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const copy = COPY[lang];
  const control = CONTROL[lang];
  const [phase, setPhase] = useState<'closed' | 'countdown' | 'opening' | 'open'>('closed');
  const [seconds, setSeconds] = useState(LAUNCH_SECONDS);
  const [deadline, setDeadline] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [mode, setMode] = useState<'rehearsal' | 'global' | null>(null);
  const [authorised, setAuthorised] = useState(false);
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [error, setError] = useState('');
  const [statusError, setStatusError] = useState(false);
  const [bellsEnabled, setBellsEnabled] = useState(true);
  const bells = useRef<ReturnType<typeof createLaunchBells>>(null);

  useEffect(() => {
    if (!bellsEnabled) return;
    const enable = () => {
      try {
        bells.current ??= createLaunchBells();
        bells.current?.enable();
      } catch { /* Audio is optional; the visual ceremony always continues. */ }
    };
    window.addEventListener('pointerdown', enable);
    window.addEventListener('keydown', enable);
    return () => {
      window.removeEventListener('pointerdown', enable);
      window.removeEventListener('keydown', enable);
    };
  }, [bellsEnabled]);

  useEffect(() => () => { bells.current?.close(); bells.current = null; }, []);

  useEffect(() => {
    // `open` also renders closed curtains before hydration. Upgrade to a native
    // modal so focus stays inside the ceremony and the rest of the site is inert.
    const element = dialog.current;
    if (!element) return;
    if (!element.matches(':modal')) { element.close(); element.showModal(); }
  }, []);

  useEffect(() => {
    if (phase === 'opening' || phase === 'open' || mode === 'rehearsal') return;
    let alive = true, running = false;
    const poll = async () => {
      if (running) return;
      running = true;
      try {
        const response = await fetch('/api/launch', { cache: 'no-store', signal: AbortSignal.timeout(6000) });
        const status = await response.json();
        if (!alive) return;
        setAuthorised(status.authorised === true); setStatusError(!response.ok);
        if (response.ok && typeof status.opensAt === 'number') {
          const localDeadline = status.opensAt - (status.now - Date.now());
          setMode('global'); setDeadline(localDeadline); setSeconds(launchSecondsRemaining(localDeadline, Date.now()));
          setPhase(localDeadline > Date.now() ? 'countdown' : 'opening');
        }
      } catch { if (alive) setStatusError(true); }
      finally { running = false; }
    };
    void poll();
    const timer = window.setInterval(poll, 2000);
    return () => { alive = false; window.clearInterval(timer); };
  }, [phase, mode]);

  useEffect(() => {
    if (phase !== 'countdown' || deadline === null) return;
    const tick = () => {
      const remaining = launchSecondsRemaining(deadline, Date.now());
      setSeconds(remaining);
      if (remaining === 0) setPhase('opening');
    };
    tick();
    const timer = window.setInterval(tick, 100);
    return () => window.clearInterval(timer);
  }, [phase, deadline]);

  useEffect(() => {
    if (phase !== 'opening') return;
    if (bellsEnabled) bells.current?.ring();
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reduced ? (bellsEnabled ? 5100 : 180) : 5200;
    const timer = window.setTimeout(() => setPhase('open'), duration);
    return () => window.clearTimeout(timer);
  }, [phase, bellsEnabled]);

  useEffect(() => {
    if (phase !== 'open') return;
    window.scrollTo({ top: 0, behavior: 'instant' });
    const heading = document.querySelector<HTMLElement>('#main h1');
    heading?.setAttribute('tabindex', '-1');
    heading?.focus({ preventScroll: true });
    window.location.replace(`/${lang}`);
  }, [phase, lang]);

  async function send(action: string, extra: Record<string, unknown> = {}) {
    setBusy(true); setError('');
    try {
      const response = await fetch('/api/launch', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action, ...extra }), signal: AbortSignal.timeout(20000) });
      const answer = await response.json();
      if (!response.ok) { setError(response.status === 401 ? control.invalid : response.status === 429 ? control.tooMany : control.error); return; }
      if (action === 'authorise') { setAuthorised(true); setCode(''); }
      if (action === 'rehearse') { setMode('rehearsal'); setDeadline(Date.now() + LAUNCH_SECONDS * 1000); setSeconds(LAUNCH_SECONDS); setPhase('countdown'); }
      if (action === 'launch') {
        const localDeadline = answer.opensAt - (answer.now - Date.now());
        setMode('global'); setDeadline(localDeadline); setSeconds(launchSecondsRemaining(localDeadline, Date.now()));
        setPhase(localDeadline > Date.now() ? 'countdown' : 'opening');
      }
    } catch { setError(control.error); }
    finally { setBusy(false); }
  }

  return <>
    <div inert={phase !== 'open'} aria-hidden={phase !== 'open'}>{children}</div>
    {phase !== 'open' && <dialog open ref={dialog} className={`launch-ceremony launch-phase-${phase}`} aria-modal="true" aria-labelledby="launch-title" aria-describedby="launch-intro" onCancel={event => event.preventDefault()}>
      <div className="launch-curtain launch-curtain-left" aria-hidden="true" />
      <div className="launch-curtain launch-curtain-right" aria-hidden="true" />
      <div className="launch-valance" aria-hidden="true"><svg viewBox="0 0 1200 130" preserveAspectRatio="none"><path d="M0 0H1200V52Q1125 145 1050 52Q975 145 900 52Q825 145 750 52Q675 145 600 52Q525 145 450 52Q375 145 300 52Q225 145 150 52Q75 145 0 52Z" fill="#500b19" stroke="#d5b66a" strokeWidth="3" /></svg></div>
      {phase === 'opening' && <div className="launch-celebration" aria-hidden="true">{CELEBRATION.map((piece, index) => <i key={index} className={piece.petal ? 'launch-petal' : 'launch-confetti'} style={piece.style} />)}</div>}
      <section className="launch-card">
        <nav className="launch-languages" aria-label={copy.language}>{(['nl', 'en', 'hi'] as const).map(language => <Link key={language} href={`/${language}/launch`} hrefLang={language} lang={language} aria-current={language === lang ? 'page' : undefined}>{language === 'hi' ? 'हिंदी' : language.toUpperCase()}</Link>)}<button className="launch-sound" type="button" aria-pressed={bellsEnabled} onClick={() => {
          if (bellsEnabled) { bells.current?.close(); bells.current = null; }
          else { try { bells.current = createLaunchBells(); bells.current?.enable(); } catch { /* Sound is optional. */ } }
          setBellsEnabled(!bellsEnabled);
        }}><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 9a6 6 0 0 1 12 0c0 6 3 6 3 8H3c0-2 3-2 3-8Zm4 11h4M12 1v2" />{!bellsEnabled && <path d="m3 3 18 18" />}</svg>{bellsEnabled ? BELLS[lang].on : BELLS[lang].off}</button></nav>
        <img className="launch-emblem" src="/assets/logo-refined.png" alt="Mandir Triloki Dhaam" width="80" height="110" />
        <p className="launch-welcome">{copy.ready}</p>
        <h1 id="launch-title">{copy.title}</h1>
        <p id="launch-intro">{copy.intro}</p>
        <div className="launch-countdown" role="status" aria-live="polite" aria-atomic="true">
          {phase === 'closed' ? <><strong aria-hidden="true">ॐ</strong><span>{control.waiting}</span></>
            : phase === 'opening' ? <span>{copy.opening}</span>
              : <><span>{mode === 'rehearsal' ? control.testLabel : copy.countdown}</span><strong key={seconds}>{seconds}</strong><span>{copy.seconds}</span></>}
        </div>
        {phase === 'closed' && (authorised ? <div className="launch-controls">
          <button className="launch-button" type="button" disabled={busy} onClick={() => void send('rehearse')}>{busy ? control.busy : control.test}</button>
          <p className="launch-test-note">{control.testNote}</p>
          {!confirm ? <button className="launch-official" type="button" onClick={() => setConfirm(true)}>{control.live}</button>
            : <div className="launch-confirm"><p>{control.confirm}</p><button className="launch-button" type="button" disabled={busy} onClick={() => void send('launch', { confirm: true })}>{busy ? control.busy : control.start}</button><button className="launch-official" type="button" onClick={() => setConfirm(false)}>{control.cancel}</button></div>}
          <Link className="launch-skip" href={`/${lang}`}>{copy.skip}</Link>
        </div> : <details className="launch-access"><summary>{control.organiser}</summary><form onSubmit={event => { event.preventDefault(); void send('authorise', { code }); }}>
          <label htmlFor="launch-code">{control.code}</label><input id="launch-code" type="text" autoComplete="off" value={code} onChange={event => setCode(event.target.value)} required maxLength={128} />
          <button className="launch-button" type="submit" disabled={busy}>{busy ? control.busy : control.unlock}</button>
        </form></details>)}
        {error && <p className="launch-error" role="alert">{error}</p>}
        {statusError && <p className="launch-error" role="status">{control.statusError}</p>}
      </section>
    </dialog>}
  </>;
}
