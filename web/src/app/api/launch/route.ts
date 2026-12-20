import { NextResponse, type NextRequest } from 'next/server';
import { LAUNCH_COOKIE, launchSession, validLaunchCode, validLaunchSession } from '@/lib/launch-auth';
import { getLaunchState, startSharedLaunch } from '@/lib/launch-store';

export const dynamic = 'force-dynamic';
const headers = { 'Cache-Control': 'private, no-store' };
const authorised = (request: NextRequest) => validLaunchSession(request.cookies.get(LAUNCH_COOKIE)?.value, process.env.LAUNCH_SESSION_SECRET, Date.now());

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json({ ...await getLaunchState(), now: Date.now(), authorised: authorised(request) }, { headers });
  } catch {
    return NextResponse.json({ error: 'status_unavailable', enabled: true, opensAt: null, now: Date.now(), authorised: authorised(request) }, { status: 503, headers });
  }
}

// Additional per-instance throttling; the high-entropy private code is never shipped to browsers.
const attempts = new Map<string, { count: number; until: number }>();

export async function POST(request: NextRequest) {
  if (request.headers.get('origin') !== request.nextUrl.origin) return NextResponse.json({ error: 'forbidden' }, { status: 403, headers });
  if (Number(request.headers.get('content-length') ?? 0) > 1024) return NextResponse.json({ error: 'bad_request' }, { status: 400, headers });
  let body: { action?: string; code?: unknown; confirm?: boolean };
  try { body = await request.json(); } catch { return NextResponse.json({ error: 'bad_request' }, { status: 400, headers }); }
  if (body.action === 'authorise') {
    if (!process.env.LAUNCH_CODE_HASH || !process.env.LAUNCH_SESSION_SECRET) return NextResponse.json({ error: 'not_configured' }, { status: 503, headers });
    const key = request.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'unknown';
    const now = Date.now();
    for (const [ip, entry] of attempts) if (entry.until <= now) attempts.delete(ip);
    const attempt = attempts.get(key) ?? { count: 0, until: now + 60_000 };
    if (attempt.count >= 8) return NextResponse.json({ error: 'too_many_attempts' }, { status: 429, headers });
    attempt.count++; if (attempts.size < 10_000) attempts.set(key, attempt);
    if (!validLaunchCode(body.code, process.env.LAUNCH_CODE_HASH)) return NextResponse.json({ error: 'invalid_code' }, { status: 401, headers });
    attempts.delete(key);
    const response = NextResponse.json({ authorised: true }, { headers });
    response.cookies.set(LAUNCH_COOKIE, launchSession(process.env.LAUNCH_SESSION_SECRET, now), { httpOnly: true, secure: true, sameSite: 'strict', path: '/', maxAge: 7200 });
    return response;
  }
  if (!authorised(request)) return NextResponse.json({ error: 'unauthorised' }, { status: 401, headers });
  if (body.action === 'rehearse') return NextResponse.json({ ok: true }, { headers });
  if (body.action !== 'launch' || body.confirm !== true) return NextResponse.json({ error: 'confirmation_required' }, { status: 400, headers });
  try { return NextResponse.json({ ...await startSharedLaunch(), now: Date.now() }, { headers }); }
  catch { return NextResponse.json({ error: 'launch_unavailable' }, { status: 503, headers }); }
}
