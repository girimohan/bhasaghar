// Fallback for when email is not set up or does not arrive: prints a one-time password reset
// link for an account, valid for 30 minutes. Only someone with the database URL can run it.
// Usage: DATABASE_URL=postgres://... node scripts/reset-link.mjs person@example.com
// Set APP_URL to make the link point somewhere other than https://bhasaghar.vercel.app.
import { createHash, randomBytes } from 'node:crypto'
import { neon } from '@neondatabase/serverless'

const email = process.argv[2]?.trim().toLowerCase()
const url = process.env.DATABASE_URL || process.env.POSTGRES_URL
if (!email || !url) { console.error('Usage: DATABASE_URL=... node scripts/reset-link.mjs <email>'); process.exit(1) }
const sql = neon(url)
const [user] = await sql`select id from auth.users where lower(email) = ${email}`
if (!user) { console.error('No account uses that email.'); process.exit(1) }
const token = randomBytes(32).toString('base64url')
const hash = createHash('sha256').update(token).digest('hex')
await sql.transaction([
  sql`delete from auth.password_resets where user_id = ${user.id}`,
  sql`insert into auth.password_resets(token_hash, user_id, expires_at) values (${hash}, ${user.id}, now() + interval '30 minutes')`,
])
const base = (process.env.APP_URL || 'https://bhasaghar.vercel.app').replace(/\/+$/, '')
console.log(`${base}/set-password?token=${token}`)
