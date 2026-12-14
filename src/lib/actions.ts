'use server'

import { after } from 'next/server'
import { headers } from 'next/headers'
import { asAccount, db } from './server/db'
import { deliverContactMessage } from './server/contact'
import { createResetLink, prepareReset, sendResetEmail, redeemResetToken } from './server/passwordReset'
import { checkPassword, currentUserId, endOtherSessions, endSession, hashPassword, startSession } from './server/session'
import type { Profile } from './types/database'

type Result<T = null> = { ok: true; value: T } | { ok: false; error: string }

const SELF_SERVICE_ROLES = ['student', 'parent', 'teacher'] as const

async function requireUser() {
  const id = await currentUserId()
  if (!id) throw new Error('Sign in required')
  return id
}

async function ownProfile(id: string): Promise<Profile | null> {
  const rows = await asAccount<Profile>(id, sql => [sql`select * from public.profiles where id = auth.uid()`])
  return rows[0] ?? null
}

// ---------- Accounts ----------

export async function signIn(email: string, password: string): Promise<Result<{ role: Profile['role'] }>> {
  const id = await checkPassword(String(email), String(password))
  if (!id) return { ok: false, error: 'Invalid email or password.' }
  const profile = await ownProfile(id)
  if (!profile) return { ok: false, error: 'This account has no profile yet. Please contact support.' }
  await startSession(id)
  return { ok: true, value: { role: profile.role } }
}

export async function signUp(email: string, password: string, fullName: string, role: string): Promise<Result<{ role: Profile['role'] }>> {
  email = String(email).trim()
  password = String(password)
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) return { ok: false, error: 'Enter a valid email address.' }
  if (password.length < 8 || password.length > 72) return { ok: false, error: 'Password must be 8 to 72 characters.' }
  const selected = (SELF_SERVICE_ROLES as readonly string[]).includes(role) ? role : 'student'
  const name = String(fullName).trim().slice(0, 120)
  const hash = await hashPassword(password)
  const rows = await db()`
    insert into auth.users(email, encrypted_password, raw_user_meta_data, email_confirmed_at)
    values (${email}, ${hash}, ${JSON.stringify({ full_name: name, role: selected })}::jsonb, now())
    on conflict ((lower(email))) do nothing
    returning id`
  const id = rows[0]?.id as string | undefined
  if (!id) return { ok: false, error: 'An account with this email already exists. Try signing in.' }
  const profile = await ownProfile(id)
  await startSession(id)
  return { ok: true, value: { role: profile?.role ?? 'student' } }
}

export async function signOut() {
  await endSession()
}

export async function changePassword(current: string, next: string): Promise<Result> {
  const id = await currentUserId()
  if (!id) return { ok: false, error: 'Sign in first, then change your password.' }
  next = String(next)
  if (next.length < 8 || next.length > 72) return { ok: false, error: 'Password must be 8 to 72 characters.' }
  const rows = await db()`select email from auth.users where id = ${id}`
  const email = rows[0]?.email as string | undefined
  if (!email || (await checkPassword(email, String(current))) !== id) return { ok: false, error: 'Your current password is not correct.' }
  await db()`update auth.users set encrypted_password = ${await hashPassword(next)}, updated_at = now() where id = ${id}`
  await endOtherSessions(id)
  return { ok: true, value: null }
}

/**
 * Emails a password reset link. Answers the same way whether or not the account exists,
 * and sends the email after the response so timing does not reveal it either.
 */
export async function requestPasswordReset(email: string): Promise<Result> {
  const h = await headers()
  const ip = h.get('x-real-ip') || h.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  const decision = await prepareReset(String(email), ip)
  if (decision.status === 'limited') return { ok: false, error: 'Too many reset requests from this network. Please wait an hour and try again.' }
  if (decision.status === 'send') {
    const { to, userId } = decision
    after(async () => {
      try { await sendResetEmail(to, await createResetLink(userId)) }
      catch (error) { console.error('[password reset] could not send:', error instanceof Error ? error.message : error) }
    })
  }
  return { ok: true, value: null }
}

/** Emails a contact form message to the site owner. The owner's address never reaches the browser. */
export async function sendContactMessage(input: { name: string; email: string; message: string; website: string; startedAt: number }): Promise<Result> {
  const h = await headers()
  const ip = h.get('x-real-ip') || h.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  const outcome = await deliverContactMessage({
    name: String(input?.name ?? ''),
    email: String(input?.email ?? ''),
    message: String(input?.message ?? ''),
    website: String(input?.website ?? ''),
    startedAt: Number(input?.startedAt),
  }, ip)
  switch (outcome) {
    case 'sent': return { ok: true, value: null }
    case 'invalid': return { ok: false, error: 'Please add your name, a valid email and a message of at least 10 characters.' }
    case 'limited': return { ok: false, error: 'We have received a lot of messages just now. Please try again in an hour.' }
    default: return { ok: false, error: 'Sorry, your message could not be sent. Please try again later.' }
  }
}

/** Sets a new password with a reset link's token. The person then signs in with it. */
export async function resetPasswordWithToken(token: string, password: string): Promise<Result> {
  password = String(password)
  if (password.length < 8 || password.length > 72) return { ok: false, error: 'Password must be 8 to 72 characters.' }
  const id = await redeemResetToken(String(token), await hashPassword(password))
  if (!id) return { ok: false, error: 'This reset link has expired or was already used. Ask for a new one.' }
  return { ok: true, value: null }
}

/** The signed-in account's profile, or null when nobody is signed in. */
export async function currentProfile(): Promise<Profile | null> {
  const id = await currentUserId()
  if (!id) return null
  const profile = await ownProfile(id)
  return profile ? JSON.parse(JSON.stringify(profile)) : null
}

// ---------- Learning data (row-level security applies to every query) ----------

export async function getLessons() {
  const id = await requireUser()
  const [lessons, progress] = await Promise.all([
    asAccount<Record<string, unknown> & { id: string }>(id, q => [q`
      select * from public.learning_path
      order by course_order, course_title, unit_order, unit_id, lesson_order, title_en`]),
    asAccount<{ lesson_id: string }>(id, q => [q`
      select lesson_id from public.lesson_progress
      where student_id = auth.uid() and status in ('completed', 'mastered')`]),
  ])
  const completed = new Set(progress.map(row => row.lesson_id))
  return lessons.map(row => ({
    ...row,
    id: row.id,
    unit_id: row.unit_id as string,
    level: row.level as string | null,
    course_title: row.course_title as string,
    unit_title: row.unit_title as string,
    title_en: row.title_en as string,
    title_ne: row.title_ne as string,
    description: row.description as string | null,
    learning_goals: row.learning_goals as string[] | null,
    xp_reward: row.xp_reward as number,
    completed: completed.has(row.id),
  }))
}

export async function finishLesson(lessonId: string) {
  const id = await requireUser()
  await asAccount(id, sql => [sql`select public.complete_lesson(${String(lessonId)}::uuid)`])
}

export async function getLearnerStats() {
  const id = await requireUser()
  const rows = await asAccount<{ total_xp: number; current_streak: number }>(id, sql => [sql`
    select total_xp, current_streak from public.student_profiles where user_id = auth.uid()`])
  if (!rows[0]) throw new Error('No learner profile')
  return rows[0]
}

export async function getBadges() {
  const id = await requireUser()
  return asAccount<{ name_en: string; name_ne: string; description: string | null }>(id, sql => [sql`
    select b.name_en, b.name_ne, b.description
    from public.student_badges sb join public.badges b on b.id = sb.badge_id
    where sb.student_id = auth.uid() order by sb.earned_at`])
}

export async function getRooms() {
  const id = await requireUser()
  return asAccount<{ id: string; name: string; invite_code: string }>(id, sql => [sql`
    select id, name, invite_code from public.classrooms where teacher_id = auth.uid() order by created_at`])
}

export async function createRoom(name: string) {
  const id = await requireUser()
  const trimmed = String(name).trim().slice(0, 120)
  if (!trimmed) throw new Error('Name required')
  await asAccount(id, sql => [sql`insert into public.classrooms(teacher_id, name) values (auth.uid(), ${trimmed})`])
}

export async function getFamily() {
  const id = await requireUser()
  return asAccount<{ student_id: string; learner: { full_name: string; student_profiles: { total_xp: number; current_streak: number } | null } }>(id, sql => [sql`
    select f.student_id, json_build_object(
      'full_name', p.full_name,
      'student_profiles', (select json_build_object('total_xp', s.total_xp, 'current_streak', s.current_streak)
                           from public.student_profiles s where s.user_id = f.student_id)) as learner
    from public.family_links f join public.profiles p on p.id = f.student_id
    where f.parent_id = auth.uid()`])
}

export async function getPlatformCounts() {
  const id = await requireUser()
  const rows = await asAccount<{ counts: { accounts: number; learners: number; classrooms: number } }>(id, sql => [sql`
    select public.platform_counts() as counts`])
  return rows[0].counts
}
