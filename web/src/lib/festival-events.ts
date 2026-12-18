import type { Festival, Site } from './types';
import type { T } from './i18n';

/** Separate evenings are separate events; a multi-day overnight event remains one event. */
export function festivalOccurrences(festivals: Festival[]): Festival[] {
  return festivals.flatMap((f) => {
    if (!f.nights) return [f];
    return Array.from({ length: f.nights }, (_, i) => {
      const date = new Date(`${f.date}T00:00:00Z`);
      date.setUTCDate(date.getUTCDate() + i);
      return { ...f, id: `${f.id}-${date.toISOString().slice(0, 10)}`, date: date.toISOString().slice(0, 10), end: undefined, nights: undefined };
    });
  }).sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));
}

export function festivalMonths(occurrences: Festival[]): { month: string; events: Festival[] }[] {
  const groups = new Map<string, Festival[]>();
  for (const event of occurrences) {
    const month = event.date.slice(0, 7);
    const events = groups.get(month) ?? [];
    events.push(event);
    groups.set(month, events);
  }
  return [...groups].map(([month, events]) => ({ month, events }));
}

function amsterdamDateTime(date: string, time: string): string {
  const zone = new Intl.DateTimeFormat('en', { timeZone: 'Europe/Amsterdam', timeZoneName: 'shortOffset' })
    .formatToParts(new Date(`${date}T12:00:00Z`)).find((p) => p.type === 'timeZoneName')?.value;
  if (zone !== 'GMT+1' && zone !== 'GMT+2') throw new Error(`Unexpected Amsterdam time zone offset: ${zone}`);
  return `${date}T${time}:00+0${zone.slice(-1)}:00`;
}

export function festivalEventData(festivals: Festival[], site: Site, T: T) {
  return festivals.filter((f) => !f.pending).map((f) => ({
    '@type': 'Event',
    name: T.L(f.name),
    startDate: amsterdamDateTime(f.date, f.time),
    ...(f.until ? { endDate: amsterdamDateTime(f.end ?? f.date, f.until) } : {}),
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
    location: {
      '@type': 'Place',
      name: site.temple.name,
      address: { '@type': 'PostalAddress', streetAddress: site.temple.street, addressLocality: 'Eindhoven', addressCountry: 'NL', postalCode: site.temple.postal.split(' ').slice(0, 2).join(' ') },
    },
    organizer: { '@type': 'Organization', name: site.temple.name },
  }));
}
