// Applies db/setup and db/migrations to the database in DATABASE_URL, in order, once each.
// Uses Neon's HTTPS driver, so it runs anywhere that can reach the Neon host over HTTPS.
// Usage: DATABASE_URL=postgres://... npm run db:migrate
import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { neon } from '@neondatabase/serverless'
import { splitStatements } from './split-sql.mjs'

const url = process.env.DATABASE_URL || process.env.POSTGRES_URL
if (!url) {
  // `npm run build` calls this with --if-configured so builds without a database (CI) still work.
  if (process.argv.includes('--if-configured')) { console.log('DATABASE_URL not set; skipping migrations.'); process.exit(0) }
  throw new Error('Set DATABASE_URL first.')
}
const sql = neon(url)

const root = new URL('..', import.meta.url).pathname
const files = [
  ...(await readdir(join(root, 'db/setup'))).sort().map(f => 'db/setup/' + f),
  ...(await readdir(join(root, 'db/migrations'))).sort().map(f => 'db/migrations/' + f),
].filter(f => f.endsWith('.sql'))

await sql`create table if not exists public.schema_migrations (name text primary key, applied_at timestamptz not null default now())`
const done = new Set((await sql`select name from public.schema_migrations`).map(r => r.name))
for (const file of files) {
  if (done.has(file)) { console.log('skip  ', file); continue }
  const statements = splitStatements(await readFile(join(root, file), 'utf8'))
  await sql.transaction([
    ...statements.map(s => sql.query(s)),
    sql`insert into public.schema_migrations(name) values (${file})`,
  ])
  console.log('apply ', file, `(${statements.length} statements)`)
}
console.log('Database is up to date.')
