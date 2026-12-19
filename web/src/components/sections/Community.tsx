import { SectionNav } from '../SectionNav';
import { tr } from '@/lib/i18n';
import type { Lang, Site } from '@/lib/types';
import type { WebsiteFile } from '@/lib/website-files';
import type { WebsiteVolunteer } from '@/lib/website-community';
import { PhotoGallery } from './WebsiteFiles';
import { Sangam } from './Sangam';
import { CommunityPeople, Together } from './Together';
import { Follow } from './Follow';
import { TemplePeople } from './Inside';
import { Connect } from './Connect';

export function Community({ lang, site, today, gallery, volunteers, coreTeam, people }: { lang: Lang; site: Site; today: string; gallery: WebsiteFile[]; volunteers: WebsiteVolunteer[]; coreTeam: WebsiteVolunteer[]; people: WebsiteVolunteer[] }) {
  const T = tr(lang);
  return <section className="community-hub" id="community" aria-labelledby="community-title">
    <div className="wrap community-intro"><h1 className="detail-page-title" id="community-title">{T.t('community_h')}</h1><p className="lead">{T.t('community_p')}</p>
    </div>
    <SectionNav label={T.t('community_h')} items={[['samen', 'volunteer_h'], ['sangam', 'sangam_title'], ['volg', 's_h'], ['photos-gallery', 'photos_gallery'], ['people', 'ppl_h'], ['diya', 'diya_h']].map(([id, label]) => ({ id, label: T.t(label) }))} />
    <Together embedded lang={lang} site={site} today={today} />
    <Sangam lang={lang} site={site} />
    <Follow lang={lang} site={site} today={today} mediaOnly><Connect lang={lang} site={site} mode="social" embedded /></Follow>
    {gallery.length > 0 && <div className="band community-photos"><div className="wrap"><PhotoGallery lang={lang} files={gallery} /></div></div>}
    <TemplePeople lang={lang} site={site} people={people} />
    {coreTeam.length > 0 && <div className="wrap core-team" id="core-team"><h3>{T.t('core_team_h')}</h3><div className="core-team-grid">{coreTeam.map(person => <article key={person.name}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <div className="people-portrait core-team-photo"><img src={person.photo} alt={person.name} loading="lazy" /></div><h4 translate="no">{person.name}</h4><p>{T.L(person.description)}</p>
    </article>)}</div></div>}
    <CommunityPeople lang={lang} volunteers={volunteers} />
  </section>;
}
