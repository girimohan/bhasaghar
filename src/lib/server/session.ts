import 'server-only'
import { createHash, randomBytes } from 'node:crypto'
import { cookies } from 'next/headers'
import bcrypt from 'bcryptjs'
import { db } from './db'

const COOKIE = 'bg_session'
const DAYS = 30
// Supabase stored bcrypt hashes with cost 10; new and changed passwords use the same format.
const COST = 10

const digest = (token: string) => createHash('sha256').update(token).digest('hex')

export const hashPassword = (password: string) => bcrypt.hash(password, COST)

/** Checks an email and password. Returns the account id, or null. */
export async function checkPassword(email: string, password: string): Promise<string | null> {
  const rows = await db()`select id, encrypted_password from auth.users where lower(email) = lower(${email.trim()})`
  const user = rows[0] as { id: string; encrypted_password: string | null } | undefined
  // Compare against a dummy hash when the email is unknown so timing does not reveal accounts.
  const hash = user?.encrypted_password || '$2b$10$4IkckSChajb9pD.OUkxb/.5jtKopppS.4a7LZ.pE.6QO6BfBjtYhu'
  const ok = await bcrypt.compare(password, hash)
  return ok && user?.encrypted_password ? user.id : null
}

/** Starts a session for the account and sets the session cookie. */
export async function startSession(userId: string) {
  const token = randomBytes(32).toString('base64url')
  const expires = new Date(Date.now() + DAYS * 86_400_000)
  const sql = db()
  await sql.transaction([
    sql`insert into auth.sessions(token_hash, user_id, expires_at) values (${digest(token)}, ${userId}, ${expires})`,
    sql`update auth.users set last_sign_in_at = now() where id = ${userId}`,
    sql`delete from auth.sessions where expires_at < now()`,
  ])
  const jar = await cookies()
  jar.set(COOKIE, token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', expires })
}

/** The signed-in account id, or null. */
export async function currentUserId(): Promise<string | null> {
  const token = (await cookies()).get(COOKIE)?.value
  if (!token) return null
  const rows = await db()`select user_id from auth.sessions where token_hash = ${digest(token)} and expires_at > now()`
  return (rows[0]?.user_id as string | undefined) ?? null
}

/** Ends the current session. */
export async function endSession() {
  const jar = await cookies()
  const token = jar.get(COOKIE)?.value
  if (token) await db()`delete from auth.sessions where token_hash = ${digest(token)}`
  jar.delete(COOKIE)
}

/** Ends every other session of the account, for example after a password change. */
export async function endOtherSessions(userId: string) {
  const token = (await cookies()).get(COOKIE)?.value ?? ''
  await db()`delete from auth.sessions where user_id = ${userId} and token_hash <> ${digest(token)}`
}
