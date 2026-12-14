import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

// Brevo disables an API key after 90 days without use, and password resets can be rarer than that.
// Vercel Cron calls this weekly (see vercel.json) with Authorization: Bearer $CRON_SECRET.
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET
  if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  }
  const key = process.env.BREVO_API_KEY
  if (!key) return NextResponse.json({ status: 'skipped', reason: 'BREVO_API_KEY not set' })
  const response = await fetch('https://api.brevo.com/v3/smtp/statistics/aggregatedReport?days=1', {
    headers: { 'api-key': key, accept: 'application/json' },
    cache: 'no-store',
  })
  if (!response.ok) console.error(`[email keepalive] Brevo answered HTTP ${response.status}`)
  return NextResponse.json({ status: response.ok ? 'ok' : 'failed', brevo: response.status }, { status: response.ok ? 200 : 502 })
}
