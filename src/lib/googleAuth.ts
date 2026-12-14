export const GOOGLE_ROLES = ['student', 'parent', 'teacher'] as const
export type GoogleRole = typeof GOOGLE_ROLES[number]
export type GoogleMode = 'login' | 'register'

export function googleRole(value: unknown): GoogleRole | null {
  return typeof value === 'string' && (GOOGLE_ROLES as readonly string[]).includes(value) ? value as GoogleRole : null
}

export const GOOGLE_CALLBACK_PATH = '/api/auth/google/callback'
export const GOOGLE_START_PATH = '/api/auth/google/start'
export const GOOGLE_COOKIE = 'bg_google_state'
export const GOOGLE_COOKIE_PATH = '/api/auth/google'

/** Keep the error destination on the originating site, even when OAuth is misconfigured. */
export function googleAuthErrorPath(mode: GoogleMode, role: GoogleRole, code: string): string {
  const params = new URLSearchParams({ google_error: code })
  if (mode === 'register') params.set('role', role)
  return (mode === 'register' ? '/register' : '/login') + '?' + params.toString()
}

/** OAuth's host-only state cookie must be set on the exact callback origin. */
export function googleStartOriginMatches(requestOrigin: string, configuredOrigin: string): boolean {
  return requestOrigin === configuredOrigin
}

export function googleErrorMessage(code: string | null): string {
  switch (code) {
    case 'cancelled': return 'Google sign-in was cancelled. You can try again or use your email.'
    case 'expired': return 'Your Google sign-in attempt expired. Please start again.'
    case 'origin_mismatch': return 'Google sign-in is temporarily unavailable because the sign-in address does not match this website. Please use email and password or contact BhasaGhar.'
    case 'disabled': return 'Google sign-in is not available yet. You can still use email and password.'
    case 'email_exists': return 'An account already uses this email. Please sign in with your original email and password. Google accounts are not automatically linked.'
    case 'no_account': return 'No BhasaGhar account is linked to this Google account. Choose a role on the registration page to create one.'
    case 'unverified_email': return 'Google could not verify your email address. Please use another account or sign up with email.'
    case 'limited': return 'Too many Google sign-in requests. Please try again later.'
    case 'invalid_role': return 'Please choose a student, parent or teacher role first.'
    case 'failed': return 'Google sign-in could not be completed. Please try again or use email and password.'
    default: return ''
  }
}
