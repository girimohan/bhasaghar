import { asAccount } from '@/lib/server/db'

export const dynamic = 'force-dynamic'

export async function GET() {
  let ready = false
  try {
    const rows = await Promise.race([
      asAccount(null, sql => [sql`select character from public.alphabet_characters limit 1`]),
      new Promise<never>((_, reject) => setTimeout(() => reject(new Error('timeout')), 5000)),
    ])
    ready = rows.length > 0
  } catch {
    ready = false
  }
  return Response.json({ status: ready ? 'ready' : 'unavailable' }, {
    status: ready ? 200 : 503, headers: { 'Cache-Control': 'no-store' },
  })
}
