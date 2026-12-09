import { supabase } from '@/lib/supabase/client'

export const dynamic = 'force-dynamic'

export async function GET() {
  const { data, error } = await supabase.from('alphabet_characters').select('character').limit(1)
    .abortSignal(AbortSignal.timeout(5000))
  const ready = !error && Boolean(data?.length)
  return Response.json({ status: ready ? 'ready' : 'unavailable' }, {
    status: ready ? 200 : 503, headers: { 'Cache-Control': 'no-store' },
  })
}
