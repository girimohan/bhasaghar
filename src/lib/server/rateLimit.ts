import 'server-only'
import { createHash } from 'node:crypto'
import { db } from './db'

/** One-way digest, so rate-limit buckets never hold a raw IP or email address. */
export const digest = (value: string) => createHash('sha256').update(value).digest('hex')

/**
 * Records one request in the bucket and says whether it is still within the limit
 * for the window (an hour unless given). Records older than a day are cleared as it goes.
 */
export async function withinLimit(bucket: string, limit: number, windowMinutes = 60): Promise<boolean> {
  const sql = db()
  const [, , counted] = await sql.transaction([
    sql`delete from auth.rate_limits where hit_at < now() - interval '1 day'`,
    sql`insert into auth.rate_limits(bucket) values (${bucket})`,
    sql`select count(*)::int as n from auth.rate_limits
        where bucket = ${bucket} and hit_at > now() - make_interval(mins => ${windowMinutes})`,
  ])
  return (counted[0].n as number) <= limit
}
