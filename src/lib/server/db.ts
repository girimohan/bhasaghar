import 'server-only'
import { neon, type NeonQueryFunction, type NeonQueryFunctionInTransaction } from '@neondatabase/serverless'

type Sql = NeonQueryFunction<false, false>
type Txn = NeonQueryFunctionInTransaction<false, false>
type Query = ReturnType<Txn>
type Row = Record<string, unknown>

let client: Sql | null = null

/** The database owner connection. Bypasses row-level security: use only for auth and server checks. */
export function db(): Sql {
  if (!client) {
    const url = process.env.DATABASE_URL || process.env.POSTGRES_URL
    if (!url) throw new Error('Set DATABASE_URL to the Neon connection string.')
    client = neon(url)
  }
  return client
}

/**
 * Runs queries in one transaction as the given account (or as a visitor when userId is null),
 * with the same role and auth.uid() that Supabase used, so the row-level security policies apply.
 * Returns the rows of the last query.
 */
export async function asAccount<T = Row>(userId: string | null, build: (sql: Txn) => Query[]): Promise<T[]> {
  const sql = db()
  const results = await sql.transaction(txn => [
    txn`select set_config('request.jwt.claim.sub', ${userId ?? ''}, true)`,
    userId ? txn`set local role authenticated` : txn`set local role anon`,
    ...build(txn),
  ])
  return results[results.length - 1] as T[]
}
