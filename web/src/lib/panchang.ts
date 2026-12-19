/** City-centre reference, not the temple's exact address. All times use local DST rules. */
export const PANCHANG_LOCATION = { lat: 51.4416, lng: 5.4697, timezone: 'Europe/Amsterdam' } as const;
export const PANCHANG_SOURCE = 'https://kaalsetu.com/developers';
export type Panchang = {
  date: string;
  tithi: { name: string; deva: string; paksha: string; endsAt: string };
  nakshatra: { name: string; index: number; endsAt: string };
  sunrise: string;
  sunset: string;
  rahu: { start: string; end: string };
};

export function validPanchangDate(value: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(`${value}T12:00:00Z`)) && new Date(`${value}T12:00:00Z`).toISOString().slice(0, 10) === value;
}
export function shiftPanchangDate(value: string, delta: number): string {
  if (!validPanchangDate(value)) throw new Error('Invalid date');
  const date = new Date(`${value}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + delta);
  return date.toISOString().slice(0, 10);
}
export function panchangBounds(today: string) {
  return { min: shiftPanchangDate(today, -366), max: shiftPanchangDate(today, 366) };
}
export function panchangDateInRange(value: string, today: string): boolean {
  const { min, max } = panchangBounds(today);
  return validPanchangDate(value) && value >= min && value <= max;
}
const record = (value: unknown): Record<string, unknown> => {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Invalid panchang response');
  return value as Record<string, unknown>;
};
const text = (value: unknown): string => {
  if (typeof value !== 'string' || !value.trim() || value.length > 100) throw new Error('Invalid panchang field');
  return value.trim();
};
const instant = (value: unknown): string => {
  const result = text(value);
  if (!/^\d{4}-\d{2}-\d{2}T.*(?:Z|[+-]\d{2}:\d{2})$/.test(result) || !Number.isFinite(Date.parse(result))) throw new Error('Invalid panchang time');
  return result;
};
const localDay = (value: string) => new Intl.DateTimeFormat('en-CA', { timeZone: PANCHANG_LOCATION.timezone }).format(new Date(value));

/** Reject a default Indian city, stale date, missing fields or unusable timing data. */
export function parsePanchang(input: unknown, date: string): Panchang {
  const root = record(input), meta = record(root.meta), place = record(meta.location), p = record(root.panchang);
  const location = record(p.location), tithi = record(p.tithi), nakshatra = record(p.nakshatra), rahu = record(p.rahu_kaal);
  if (meta.date !== date || p.date !== date || !validPanchangDate(date)) throw new Error('Panchang date mismatch');
  for (const point of [place, location]) {
    if (point.timezone !== PANCHANG_LOCATION.timezone || typeof point.lat !== 'number' || typeof point.lng !== 'number' || Math.abs(point.lat - PANCHANG_LOCATION.lat) > .0001 || Math.abs(point.lng - PANCHANG_LOCATION.lng) > .0001) throw new Error('Panchang location mismatch');
  }
  if (!Number.isInteger(nakshatra.index) || (nakshatra.index as number) < 1 || (nakshatra.index as number) > 27) throw new Error('Invalid nakshatra');
  const data: Panchang = {
    date,
    tithi: { name: text(tithi.full), deva: text(tithi.deva), paksha: text(tithi.paksha), endsAt: instant(tithi.ends_at) },
    nakshatra: { name: text(nakshatra.name), index: nakshatra.index as number, endsAt: instant(nakshatra.ends_at) },
    sunrise: instant(p.sunrise), sunset: instant(p.sunset), rahu: { start: instant(rahu.start), end: instant(rahu.end) },
  };
  if (localDay(data.sunrise) !== date || localDay(data.sunset) !== date || !(Date.parse(data.sunrise) < Date.parse(data.sunset))) throw new Error('Invalid solar day');
  if (Date.parse(data.rahu.start) < Date.parse(data.sunrise) || Date.parse(data.rahu.end) > Date.parse(data.sunset) || !(Date.parse(data.rahu.start) < Date.parse(data.rahu.end))) throw new Error('Invalid Rahu Kalam');
  for (const end of [data.tithi.endsAt, data.nakshatra.endsAt]) {
    if (Date.parse(end) < Date.parse(data.sunrise) || Date.parse(end) > Date.parse(data.sunrise) + 72 * 60 * 60 * 1000) throw new Error('Invalid transition time');
  }
  return data;
}

export async function loadPanchang(date: string, fetcher: typeof fetch = fetch): Promise<Panchang> {
  const params = new URLSearchParams({ lat: String(PANCHANG_LOCATION.lat), lng: String(PANCHANG_LOCATION.lng), tz: PANCHANG_LOCATION.timezone, date });
  const response = await fetcher(`https://kaalsetu.com/api/public/panchang?${params}`, { next: { revalidate: 1800 }, signal: AbortSignal.timeout(8000), headers: { Accept: 'application/json' } });
  if (!response.ok) throw new Error('Panchang source unavailable');
  return parsePanchang(await response.json(), date);
}

export function panchangTime(value: string, lang: 'nl' | 'en' | 'hi'): string {
  return new Intl.DateTimeFormat({ nl: 'nl-NL', en: 'en-GB', hi: 'hi-IN' }[lang], { timeZone: PANCHANG_LOCATION.timezone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date(value));
}
const NAKSHATRAS_HI = ['अश्विनी', 'भरणी', 'कृत्तिका', 'रोहिणी', 'मृगशिरा', 'आर्द्रा', 'पुनर्वसु', 'पुष्य', 'आश्लेषा', 'मघा', 'पूर्वा फाल्गुनी', 'उत्तरा फाल्गुनी', 'हस्त', 'चित्रा', 'स्वाती', 'विशाखा', 'अनुराधा', 'ज्येष्ठा', 'मूल', 'पूर्वाषाढ़ा', 'उत्तराषाढ़ा', 'श्रवण', 'धनिष्ठा', 'शतभिषा', 'पूर्वा भाद्रपदा', 'उत्तरा भाद्रपदा', 'रेवती'];
export function panchangNames(data: Panchang, lang: 'nl' | 'en' | 'hi') {
  return lang === 'hi' ? {
    tithi: `${data.tithi.paksha === 'Shukla' ? 'शुक्ल' : data.tithi.paksha === 'Krishna' ? 'कृष्ण' : data.tithi.paksha} ${data.tithi.deva}`,
    nakshatra: NAKSHATRAS_HI[data.nakshatra.index - 1],
  } : { tithi: data.tithi.name, nakshatra: data.nakshatra.name };
}
