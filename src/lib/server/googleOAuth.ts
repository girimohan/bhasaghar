import 'server-only'
import { createHash, randomBytes } from 'node:crypto'
import { db } from './db'
import { digest, withinLimit } from './rateLimit'
import { GOOGLE_CALLBACK_PATH, type GoogleMode, type GoogleRole } from '@/lib/googleAuth'
import { verifyGoogleToken, type GoogleIdentity } from './googleToken'

const AUTH_URL = 'https://accounts.google.com/o/oauth2/v2/auth'
const TOKEN_URL = 'https://oauth2.googleapis.com/token'
const KEYS_URL = 'https://www.googleapis.com/oauth2/v3/certs'

export function googleOAuthConfig() {
  const clientId = process.env.GOOGLE_OAUTH_CLIENT_ID?.trim()
  const clientSecret = process.env.GOOGLE_OAUTH_CLIENT_SECRET?.trim()
  const configuredUri = process.env.GOOGLE_OAUTH_REDIRECT_URI?.trim()
  if (!clientId || !clientSecret || !configuredUri) return null
  try {
    const uri = new URL(configuredUri)
    const local = process.env.NODE_ENV !== 'production' && uri.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(uri.hostname)
    if ((!local && uri.protocol !== 'https:') || uri.pathname !== GOOGLE_CALLBACK_PATH || uri.search || uri.hash ||
      uri.username || uri.password) return null
    return { clientId, clientSecret, redirectUri: uri.href, origin: uri.origin }
  } catch { return null }
}

export function googleOAuthEnabled() { return googleOAuthConfig() !== null }

type Attempt = { nonce: string; code_verifier: string; mode: GoogleMode; role: GoogleRole }

export async function beginGoogleOAuth(config: NonNullable<ReturnType<typeof googleOAuthConfig>>, mode: GoogleMode, role: GoogleRole, ip: string) {
  if (!(await withinLimit('google-oauth-ip:' + digest(ip), 25, 60)) ||
      !(await withinLimit('google-oauth-site', 1000, 24 * 60))) return null
  const state = randomBytes(32).toString('base64url')
  const nonce = randomBytes(32).toString('base64url')
  const verifier = randomBytes(32).toString('base64url')
  const challenge = createHash('sha256').update(verifier).digest('base64url')
  const sql = db()
  await sql.transaction([
    sql`delete from auth.google_oauth_requests where expires_at <= now()`,
    sql`insert into auth.google_oauth_requests(state_hash, nonce, code_verifier, mode, role, expires_at)
        values (${digest(state)}, ${nonce}, ${verifier}, ${mode}, ${role}, now() + interval '10 minutes')`,
  ])
  const url = new URL(AUTH_URL)
  url.search = new URLSearchParams({
    client_id: config.clientId, redirect_uri: config.redirectUri, response_type: 'code',
    scope: 'openid email profile', state, nonce, code_challenge: challenge,
    code_challenge_method: 'S256', prompt: 'select_account',
  }).toString()
  return { state, url }
}

/** Atomically consume the server-side attempt so a callback cannot be replayed. */
export async function consumeGoogleAttempt(state: string): Promise<Attempt | null> {
  const rows = await db()`delete from auth.google_oauth_requests
    where state_hash = ${digest(state)} and expires_at > now()
    returning nonce, code_verifier, mode, role`
  return (rows[0] as Attempt | undefined) ?? null
}

export async function exchangeGoogleCode(config: NonNullable<ReturnType<typeof googleOAuthConfig>>, code: string, attempt: Attempt) {
  const response = await fetch(TOKEN_URL, {
    method: 'POST', cache: 'no-store', signal: AbortSignal.timeout(10000),
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code, client_id: config.clientId, client_secret: config.clientSecret,
      redirect_uri: config.redirectUri, grant_type: 'authorization_code', code_verifier: attempt.code_verifier,
    }),
  })
  if (!response.ok) throw new Error('Token exchange failed')
  const token = (await response.json()).id_token
  if (typeof token !== 'string' || token.length > 20000) throw new Error('Missing ID token')
  const keys = await fetch(KEYS_URL, { cache: 'no-store', signal: AbortSignal.timeout(8000) })
  if (!keys.ok) throw new Error('Signing keys unavailable')
  const body = await keys.json()
  if (!Array.isArray(body.keys)) throw new Error('Invalid signing keys')
  return verifyGoogleToken(token, body.keys, { clientId: config.clientId, nonce: attempt.nonce })
}

type AccountResult =
  | { status: 'ok'; id: string; role: GoogleRole }
  | { status: 'no_account' | 'email_exists' | 'failed' }

async function existingGoogleAccount(sub: string): Promise<Extract<AccountResult, { status: 'ok' }> | null> {
  const rows = await db()`select u.id, p.role from auth.users u
    join public.profiles p on p.id = u.id where u.google_sub = ${sub}`
  const row = rows[0]
  if (!row || typeof row.id !== 'string' || !['student', 'parent', 'teacher'].includes(String(row.role))) return null
  return { status: 'ok', id: row.id, role: row.role as GoogleRole }
}

/** New accounts only; a matching email cannot take over an existing password account. */
export async function googleAccount(identity: GoogleIdentity, attempt: Attempt): Promise<AccountResult> {
  const existing = await existingGoogleAccount(identity.sub)
  if (existing) return existing
  if (attempt.mode !== 'register') return { status: 'no_account' }
  const rows = await db()`insert into auth.users(email, encrypted_password, google_sub, raw_user_meta_data, email_confirmed_at)
    values (${identity.email}, null, ${identity.sub}, ${JSON.stringify({ full_name: identity.fullName, role: attempt.role })}::jsonb, now())
    on conflict do nothing returning id`
  // A concurrent retry of the same subject can succeed safely; a different subject
  // with an existing email must never be auto-linked or permitted to access it.
  const created = await existingGoogleAccount(identity.sub)
  if (created) return created
  return { status: rows.length ? 'failed' : 'email_exists' }
}
