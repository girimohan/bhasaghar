import { NextRequest, NextResponse } from 'next/server'
import { GOOGLE_COOKIE, GOOGLE_COOKIE_PATH, googleAuthErrorPath, googleStartOriginMatches, googleRole, type GoogleMode } from '@/lib/googleAuth'
import { beginGoogleOAuth, googleOAuthConfig } from '@/lib/server/googleOAuth'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  const config = googleOAuthConfig()
  const mode: GoogleMode = request.nextUrl.searchParams.get('mode') === 'register' ? 'register' : 'login'
  const requestedRole = googleRole(request.nextUrl.searchParams.get('role'))
  const role = requestedRole ?? 'student'
  function fail(code: string) {
    return new NextResponse(null, {
      status: 303, headers: {
        Location: googleAuthErrorPath(mode, role, code),
        'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer',
      },
    })
  }
  if (!config) return fail('disabled')
  if (mode === 'register' && !requestedRole) return fail('invalid_role')

  // Do not redirect to a differently configured origin: a hosting-layer
  // domain redirect can send the browser straight back here forever.
  // Never start OAuth on a host that cannot receive its host-only state cookie.
  if (!googleStartOriginMatches(request.nextUrl.origin, config.origin)) {
    console.error('[google auth] callback origin does not match start origin', {
      actual: request.nextUrl.origin, configured: config.origin,
    })
    return fail('origin_mismatch')
  }
  const ip = request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  try {
    const attempt = await beginGoogleOAuth(config, mode, role, ip)
    if (!attempt) return fail('limited')
    const response = NextResponse.redirect(attempt.url, {
      status: 303, headers: { 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' },
    })
    response.cookies.set(GOOGLE_COOKIE, attempt.state, {
      httpOnly: true, secure: config.origin.startsWith('https:'), sameSite: 'lax',
      path: GOOGLE_COOKIE_PATH, maxAge: 600,
    })
    return response
  } catch {
    console.error('[google auth] could not start authorization')
    return fail('failed')
  }
}
