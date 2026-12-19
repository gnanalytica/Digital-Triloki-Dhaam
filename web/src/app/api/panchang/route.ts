import { loadPanchang, panchangDateInRange } from '@/lib/panchang';
import { todayInAmsterdam } from '@/lib/dates';

/** Fixed Eindhoven coordinates; callers can only choose a date within one year. */
export async function GET(request: Request) {
  const today = todayInAmsterdam();
  const date = new URL(request.url).searchParams.get('date') ?? today;
  if (!panchangDateInRange(date, today)) return Response.json({ error: 'invalid_date' }, { status: 400, headers: { 'Cache-Control': 'no-store' } });
  try {
    return Response.json(await loadPanchang(date), { headers: { 'Cache-Control': 'public, max-age=300, s-maxage=1800' } });
  } catch {
    return Response.json({ error: 'unavailable' }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
  }
}
