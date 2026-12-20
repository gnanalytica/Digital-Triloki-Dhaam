import type { Course, FestivalNow, Tr } from './types';

export type ProgrammeEntry =
  | { kind: 'festival'; id: string; date: string; name: Tr; festival: FestivalNow }
  | { kind: 'lesson'; id: string; date: string; name: Tr; time?: string; topic: Tr };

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
