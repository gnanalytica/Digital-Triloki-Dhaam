import { NextResponse, type NextRequest } from 'next/server';
import { validLaunchCode } from '@/lib/launch-auth';
import { getLaunchState, startSharedLaunch } from '@/lib/launch-store';

export const dynamic = 'force-dynamic';
const headers = { 'Cache-Control': 'private, no-store' };

export async function GET() {
  try {
    return NextResponse.json({ ...await getLaunchState(), now: Date.now() }, { headers });
  } catch {
    return NextResponse.json({ error: 'status_unavailable', enabled: true, opensAt: null, now: Date.now() }, { status: 503, headers });
  }
}

// The code stays server-side. Every bell press must validate it, even with an old organiser cookie.
const attempts = new Map<string, { count: number; until: number }>();

export async function POST(request: NextRequest) {
  if (request.headers.get('origin') !== request.nextUrl.origin) return NextResponse.json({ error: 'forbidden' }, { status: 403, headers });
  if (Number(request.headers.get('content-length') ?? 0) > 1024) return NextResponse.json({ error: 'bad_request' }, { status: 400, headers });
  let body: { action?: string; code?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: 'bad_request' }, { status: 400, headers }); }
  if (!body || typeof body !== 'object' || body.action !== 'launch') return NextResponse.json({ error: 'bad_request' }, { status: 400, headers });
  if (!process.env.LAUNCH_CODE_HASH) return NextResponse.json({ error: 'not_configured' }, { status: 503, headers });
  const key = request.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'unknown';
  const now = Date.now();
  for (const [ip, entry] of attempts) if (entry.until <= now) attempts.delete(ip);
  const attempt = attempts.get(key) ?? { count: 0, until: now + 60_000 };
  if (attempt.count >= 8) return NextResponse.json({ error: 'too_many_attempts' }, { status: 429, headers });
  attempt.count++; if (attempts.size < 10_000) attempts.set(key, attempt);
  if (!validLaunchCode(body.code, process.env.LAUNCH_CODE_HASH)) return NextResponse.json({ error: 'invalid_code' }, { status: 401, headers });
  attempts.delete(key);
  try { return NextResponse.json({ ...await startSharedLaunch(), now: Date.now() }, { headers }); }
  catch { return NextResponse.json({ error: 'launch_unavailable' }, { status: 503, headers }); }
}
