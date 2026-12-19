import { tr } from '@/lib/i18n';
import type { Lang, Site } from '@/lib/types';
import { G } from '../Gloss';
import { VisitIcon } from '../VisitIcon';
import { GettingThere } from './Inside';
import { Faq } from './Small';

const ETIQUETTE_ICONS = ['shoes', 'clothes', 'food', 'phone', 'camera', 'flowers'];
const PROGRAMME_ICONS = ['lamp', 'book', 'flowers'];

/** A single arrival-to-service journey; all guidance uses the existing temple content. */
export function VisitGuide({ lang, site }: { lang: Lang; site: Site }) {
  const T = tr(lang);
  return <div className="visit-journey">
    <div className="wrap visit-welcome">
      <p className="lead">{T.t('visit_welcome_short')}</p>
      <ol className="visit-steps" aria-label={T.t('visit_first_h')}>
        {[['getting-there', 'visit_arrive', 'pin'], ['visit-entry', 'visit_enter', 'door'], ['visit-service', 'visit_service', 'lamp']].map(([id, title, icon], index) => <li key={id}><a href={`#${id}`}><VisitIcon name={icon} /><span><small>{String(index + 1).padStart(2, '0')}</small><strong>{T.t(title)}</strong></span></a></li>)}
      </ol>
    </div>
    <GettingThere lang={lang} site={site} />
    <section className="wrap visit-stage" id="visit-entry" aria-labelledby="visit-entry-title">
      <div className="visit-stage-heading"><span aria-hidden="true">02</span><div><h3 id="visit-entry-title">{T.t('visit_enter')}</h3><p><G lang={lang}>{T.t('first_p')}</G></p></div></div>
      <ul className="arrival-etiquette">{site.etiquette.map((item, index) => <li key={item.nl}><span className="visit-rule-icon"><VisitIcon name={ETIQUETTE_ICONS[index]} /></span><p><G lang={lang}>{T.L(item)}</G></p></li>)}</ul>
    </section>
    <section className="wrap visit-stage" id="visit-service" aria-labelledby="visit-service-title">
      <div className="visit-stage-heading"><span aria-hidden="true">03</span><div><h3 id="visit-service-title">{T.t('visit_service')}</h3><p>{T.t('nav_sunday')}</p></div></div>
      <ol className="visit-programme">{site.programme.map((part, index) => <li key={part.start}>
        <div className="visit-programme-top"><VisitIcon name={PROGRAMME_ICONS[index]} /><time dateTime={part.start}>{part.start}</time></div>
        <h4>{T.L(part.title)}</h4><p><G lang={lang}>{T.L(part.desc)}</G></p>
      </li>)}</ol>
      <p className="visit-blessing"><G lang={lang}>{T.t('first_bell')}</G></p>
      <p className="muted visit-opening">{T.t('hours_note')}</p>
    </section>
    <Faq compact lang={lang} site={site} />
  </div>;
}
