import { NextRequest, NextResponse } from 'next/server'
import { GOOGLE_COOKIE, GOOGLE_COOKIE_PATH, GOOGLE_START_PATH, googleRole, type GoogleMode } from '@/lib/googleAuth'
import { beginGoogleOAuth, googleOAuthConfig } from '@/lib/server/googleOAuth'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  const config = googleOAuthConfig()
  const mode: GoogleMode = request.nextUrl.searchParams.get('mode') === 'register' ? 'register' : 'login'
  const requestedRole = googleRole(request.nextUrl.searchParams.get('role'))
  const role = requestedRole ?? 'student'
  function fail(code: string) {
    const target = new URL(mode === 'register' ? '/register' : '/login', config?.origin ?? request.nextUrl.origin)
    target.searchParams.set('google_error', code)
    if (mode === 'register') target.searchParams.set('role', role)
    return NextResponse.redirect(target, { status: 303, headers: { 'Cache-Control': 'no-store' } })
  }
  if (!config) return fail('disabled')
  if (mode === 'register' && !requestedRole) return fail('invalid_role')

  // Use the canonical configured origin before setting a host-only state cookie.
  if (request.nextUrl.origin !== config.origin) {
    const canonical = new URL(GOOGLE_START_PATH, config.origin)
    canonical.searchParams.set('mode', mode)
    if (mode === 'register') canonical.searchParams.set('role', role)
    return NextResponse.redirect(canonical, 303)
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
