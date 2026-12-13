// One-time import of accounts and learner data exported from the old Supabase project.
// Reads the export from ACCOUNT_IMPORT_JSON and runs only while auth.users is empty,
// so it is safe to leave in the build. Remove the variable after the import.
import { neon } from '@neondatabase/serverless'

const raw = process.env.ACCOUNT_IMPORT_JSON
const url = process.env.DATABASE_URL || process.env.POSTGRES_URL
if (!raw || !url) process.exit(0)

const d = JSON.parse(raw)
const sql = neon(url)
const [{ n }] = await sql`select count(*)::int as n from auth.users`
if (n > 0) { console.log(`Account import skipped: ${n} accounts already exist.`); process.exit(0) }

const j = x => JSON.stringify(x ?? [])
const ids = d.auth_users.map(u => u.id)
const results = await sql.transaction([
  sql`insert into auth.users(id,email,encrypted_password,raw_user_meta_data,email_confirmed_at,last_sign_in_at,created_at,updated_at)
      select id,email,encrypted_password,raw_user_meta_data,email_confirmed_at,last_sign_in_at,created_at,updated_at
      from jsonb_populate_recordset(null::auth.users, ${j(d.auth_users)}::jsonb)`,
  // The sign-up trigger created default profiles; replace them with the originals.
  sql`delete from public.profiles where id = any(${ids}::uuid[])`,
  sql`insert into public.profiles select * from jsonb_populate_recordset(null::public.profiles, ${j(d.profiles)}::jsonb)`,
  sql`insert into public.student_profiles select * from jsonb_populate_recordset(null::public.student_profiles, ${j(d.student_profiles)}::jsonb)`,
  sql`insert into public.teacher_profiles select * from jsonb_populate_recordset(null::public.teacher_profiles, ${j(d.teacher_profiles)}::jsonb)`,
  // Vocabulary ids differ between databases, so match flashcard progress by the Nepali word.
  sql`insert into public.vocabulary_progress(student_id,vocabulary_id,familiarity,next_review,correct_count,incorrect_count,last_reviewed,created_at)
      select x.student_id, v.id, x.familiarity, x.next_review, x.correct_count, x.incorrect_count, x.last_reviewed, x.created_at
      from jsonb_to_recordset(${j(d.vocabulary_progress)}::jsonb) as x(student_id uuid, nepali text, familiarity int, next_review timestamptz,
        correct_count int, incorrect_count int, last_reviewed timestamptz, created_at timestamptz)
      join public.vocabulary v on v.nepali = x.nepali`,
  sql`insert into public.activity_log select * from jsonb_populate_recordset(null::public.activity_log, ${j(d.activity_log)}::jsonb)`,
  sql`select (select count(*) from auth.users) as accounts, (select count(*) from public.profiles) as profiles,
      (select count(*) from public.vocabulary_progress) as flashcards, (select count(*) from public.activity_log) as activity`,
])
console.log('Account import done:', JSON.stringify(results.at(-1)[0]))
