import 'server-only'
import { createHash, randomBytes } from 'node:crypto'
import { db } from './db'
import { sendEmail } from './email'

export const RESET_MINUTES = 30
const PER_EMAIL_PER_HOUR = 3
const PER_IP_PER_HOUR = 10

const digest = (value: string) => createHash('sha256').update(value).digest('hex')

/** The site's own address for links in emails. Never taken from request headers, which a caller controls. */
export function appUrl(): string {
  const configured = process.env.APP_URL?.trim().replace(/\/+$/, '')
  if (configured) return configured
  const host = process.env.VERCEL_ENV === 'production'
    ? process.env.VERCEL_PROJECT_PRODUCTION_URL
    : process.env.VERCEL_BRANCH_URL || process.env.VERCEL_URL
  return host ? `https://${host}` : 'http://localhost:3000'
}

/** Records one request in the bucket and says whether it is still within the hourly limit. */
async function withinLimit(bucket: string, limit: number): Promise<boolean> {
  const sql = db()
  const [, , counted] = await sql.transaction([
    sql`delete from auth.rate_limits where hit_at < now() - interval '1 day'`,
    sql`insert into auth.rate_limits(bucket) values (${bucket})`,
    sql`select count(*)::int as n from auth.rate_limits where bucket = ${bucket} and hit_at > now() - interval '1 hour'`,
  ])
  return (counted[0].n as number) <= limit
}

/** Creates a single-use reset token for the account and returns the link. Earlier unused links stop working. */
export async function createResetLink(userId: string): Promise<string> {
  const token = randomBytes(32).toString('base64url')
  const sql = db()
  await sql.transaction([
    sql`delete from auth.password_resets where user_id = ${userId} or expires_at < now() - interval '1 day'`,
    sql`insert into auth.password_resets(token_hash, user_id, expires_at)
        values (${digest(token)}, ${userId}, now() + make_interval(mins => ${RESET_MINUTES}))`,
  ])
  return `${appUrl()}/set-password?token=${token}`
}

export type ResetRequest =
  | { status: 'ignored' }                  // bad address, unknown account or per-email limit: say nothing
  | { status: 'limited' }                  // too many requests from this network
  | { status: 'send'; to: string; userId: string }

/**
 * Decides what to do with a reset request. The caller gives every visitor the same answer
 * whether or not the account exists, and creates the link and sends the email after responding.
 */
export async function prepareReset(email: string, ip: string): Promise<ResetRequest> {
  email = email.trim().toLowerCase()
  if (!(await withinLimit('ip:' + digest(ip), PER_IP_PER_HOUR))) return { status: 'limited' }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) return { status: 'ignored' }
  if (!(await withinLimit('email:' + digest(email), PER_EMAIL_PER_HOUR))) return { status: 'ignored' }
  const rows = await db()`select id, email from auth.users where lower(email) = ${email}`
  const user = rows[0] as { id: string; email: string } | undefined
  if (!user) return { status: 'ignored' }
  return { status: 'send', to: user.email, userId: user.id }
}

export async function sendResetEmail(to: string, link: string) {
  const text = `Someone asked to reset the password for your BhasaGhar account.

Open this link to choose a new password. It works once and expires in ${RESET_MINUTES} minutes:
${link}

If you did not ask for this, ignore this email; your password stays the same.`
  const html = `<div style="font-family:system-ui,sans-serif;max-width:480px;line-height:1.5;color:#1a1a1a">
<p>Someone asked to reset the password for your BhasaGhar account.</p>
<p><a href="${link}" style="display:inline-block;background:#1a1a1a;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none">Choose a new password</a></p>
<p style="font-size:14px;color:#555">The link works once and expires in ${RESET_MINUTES} minutes. If the button does not work, copy this address into your browser:<br>${link}</p>
<p style="font-size:14px;color:#555">If you did not ask for this, ignore this email; your password stays the same.</p></div>`
  const sent = await sendEmail({ to, subject: 'Reset your BhasaGhar password', text, html })
  if (!sent && process.env.NODE_ENV !== 'production') console.log('[email] Reset link (local only):', link)
}

/**
 * Uses a reset token to set a new password. The token is checked and marked used in the same
 * statement, so it works at most once. Signs the account out everywhere. Returns the account id, or null.
 */
export async function redeemResetToken(token: string, passwordHash: string): Promise<string | null> {
  const rows = await db()`
    with used as (
      update auth.password_resets set used_at = now()
      where token_hash = ${digest(token)} and used_at is null and expires_at > now()
      returning user_id)
    update auth.users u
    set encrypted_password = ${passwordHash}, updated_at = now(), email_confirmed_at = coalesce(email_confirmed_at, now())
    from used where u.id = used.user_id
    returning u.id`
  const id = rows[0]?.id as string | undefined
  if (!id) return null
  const sql = db()
  await sql.transaction([
    sql`delete from auth.sessions where user_id = ${id}`,
    sql`delete from auth.password_resets where user_id = ${id} and used_at is null`,
  ])
  return id
}

/** Whether a token can still be used, so the page can say so before the person types a password. */
export async function resetTokenIsValid(token: string): Promise<boolean> {
  const rows = await db()`select 1 from auth.password_resets
    where token_hash = ${digest(token)} and used_at is null and expires_at > now()`
  return rows.length > 0
}
