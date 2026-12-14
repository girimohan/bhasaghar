import { NextRequest, NextResponse } from 'next/server'
import { GOOGLE_COOKIE, GOOGLE_COOKIE_PATH, type GoogleMode, type GoogleRole } from '@/lib/googleAuth'
import { consumeGoogleAttempt, exchangeGoogleCode, googleAccount, googleOAuthConfig } from '@/lib/server/googleOAuth'
import { statesMatch } from '@/lib/server/googleToken'
import { startSession } from '@/lib/server/session'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  const config = googleOAuthConfig()
  const origin = config?.origin ?? request.nextUrl.origin
  let mode: GoogleMode = 'login'
  let role: GoogleRole = 'student'
  let consumed = false

  function redirect(path: string, error?: string) {
    const target = new URL(path, origin)
    if (error) {
      target.searchParams.set('google_error', error)
      if (mode === 'register' && path === '/register') target.searchParams.set('role', role)
    }
    const response = NextResponse.redirect(target, {
      status: 303, headers: { 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' },
    })
    if (consumed) response.cookies.set(GOOGLE_COOKIE, '', {
      path: GOOGLE_COOKIE_PATH, httpOnly: true, secure: origin.startsWith('https:'), sameSite: 'lax', maxAge: 0,
    })
    return response
  }
  const fail = (code: string) => redirect(mode === 'register' ? '/register' : '/login', code)
  if (!config) return fail('disabled')

  const state = request.nextUrl.searchParams.get('state')
  if (!statesMatch(request.cookies.get(GOOGLE_COOKIE)?.value, state) || !state)
    return fail('expired')
  try {
    const attempt = await consumeGoogleAttempt(state)
    consumed = true
    if (!attempt) return fail('expired')
    mode = attempt.mode
    role = attempt.role
    if (request.nextUrl.searchParams.has('error')) return fail('cancelled')
    const code = request.nextUrl.searchParams.get('code')
    if (!code || code.length > 4096) return fail('failed')

    const identity = await exchangeGoogleCode(config, code, attempt)
    const account = await googleAccount(identity, attempt)
    if (account.status !== 'ok') return fail(account.status)
    await startSession(account.id)
    return redirect('/' + account.role)
  } catch (error) {
    console.error('[google auth] could not complete authorization')
    return fail(error instanceof Error && error.message === 'Unverified email' ? 'unverified_email' : 'failed')
  }
}
