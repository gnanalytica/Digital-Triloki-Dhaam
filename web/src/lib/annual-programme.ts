import type { Course, FestivalNow, Tr } from './types';
import type { WebsiteFile } from './website-files';

export type ProgrammeEntry =
  | { kind: 'festival'; id: string; date: string; name: Tr; festival: FestivalNow }
  | { kind: 'lesson'; id: string; date: string; name: Tr; time?: string; topic: Tr };

const PLACEHOLDER_FLYER = '/assets/flyer-details-pending.svg';

function programmeMediaName(entry: { id: string; date: string }): string {
  return entry.id.endsWith(`-${entry.date}`) ? entry.id : `${entry.id}-${entry.date}`;
}

/** The flyer named `<event-id>-<YYYY-MM-DD>` for this event, if one has been uploaded. */
export function matchingFlyer(entry: { id: string; date: string }, flyers: WebsiteFile[]): WebsiteFile | undefined {
  const title = programmeMediaName(entry);
  const matches = flyers.filter(file => file.title === title);
  return matches.find(item => item.href.toLowerCase().endsWith('.jpg')) ?? matches[0];
}

export const flyerHref = (file: WebsiteFile) => file.contentHash ? `${file.href}?v=${file.contentHash}` : file.href;

export function programmeFlyer(entry: ProgrammeEntry, flyers: WebsiteFile[]): { href: string; placeholder: boolean } {
  const file = matchingFlyer(entry, flyers);
  return file ? { href: flyerHref(file), placeholder: false } : { href: PLACEHOLDER_FLYER, placeholder: true };
}

export function programmePhotos(entry: ProgrammeEntry, gallery: WebsiteFile[]): WebsiteFile[] {
  const prefix = `${programmeMediaName(entry)}--`;
  return gallery.filter(file => file.title.startsWith(prefix) && file.title.slice(prefix.length).trim().length > 0);
}

/** Use the lesson schedule's dates and course details without treating classes as festivals. */
export function annualProgramme(
  festivals: FestivalNow[],
  sessions: { date: string; topic: Tr }[],
  hindi: Course | undefined,
  year: number,
): ProgrammeEntry[] {
  const entries: ProgrammeEntry[] = festivals.map(festival => ({
    kind: 'festival', id: festival.id, date: festival.date, name: festival.name, festival,
  }));
  if (hindi) entries.push(...sessions.map(session => ({
    kind: 'lesson' as const, id: `hindi-${session.date}`, date: session.date,
    name: hindi.name, time: hindi.time, topic: session.topic,
  })));
  return entries.filter(entry => entry.date.startsWith(`${year}-`))
    .sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id));
}
