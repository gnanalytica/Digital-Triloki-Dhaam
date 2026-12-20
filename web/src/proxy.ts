import { NextResponse, type NextRequest } from 'next/server';
import { getLaunchState } from '@/lib/launch-store';
import { LAUNCH_COOKIE, validLaunchSession } from '@/lib/launch-auth';

export async function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  if (/^\/(nl|en|hi)\/launch\/?$/.test(path) || path === '/launch') return NextResponse.next();
  if (validLaunchSession(request.cookies.get(LAUNCH_COOKIE)?.value, process.env.LAUNCH_SESSION_SECRET, Date.now())) return NextResponse.next();
  let closed = true;
  try {
    const state = await getLaunchState();
    closed = state.enabled && (state.opensAt === null || state.opensAt > Date.now());
  } catch { /* A temporary status failure must not accidentally release the launch gate. */ }
  if (!closed) return NextResponse.next();
  const lang = path.match(/^\/(nl|en|hi)(?:\/|$)/)?.[1] ?? 'nl';
  const target = new URL(`/${lang}/launch`, request.url);
  const response = NextResponse.redirect(target, 307);
  response.headers.set('Cache-Control', 'private, no-store');
  response.headers.set('X-Robots-Tag', 'noindex, noarchive');
  return response;
}

export const config = {
  matcher: ['/((?!api/|_next/|assets/|website/|.*\\.).*)'],
};
