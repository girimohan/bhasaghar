'use server'

import { headers } from 'next/headers'
import { formatTrialRequest, parseTrialApplication } from './liveClasses'
import { deliverContactMessage } from './server/contact'

type TrialResult = { ok: true } | { ok: false; error: string }

export async function registerTrial(raw: unknown): Promise<TrialResult> {
  const input = raw && typeof raw === 'object' ? raw as Record<string, unknown> : {}
  // Honeypot uses the same convention as the existing contact form.
  if (typeof input.website === 'string' && input.website.trim()) return { ok: true }
  if (typeof input.startedAt !== 'number' || !Number.isFinite(input.startedAt) ||
      Date.now() - input.startedAt < 3000) {
    return { ok: false, error: 'Please wait a moment and try submitting again.' }
  }
  const parsed = parseTrialApplication(input)
  if (!parsed.ok) return parsed

  const h = await headers()
  const ip = h.get('x-real-ip') || h.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  try {
    const { application } = parsed
    const outcome = await deliverContactMessage({
      name: application.parentName,
      email: application.email,
      message: formatTrialRequest(application),
      website: '',
      startedAt: input.startedAt,
    }, ip, 'trial')
    if (outcome === 'sent') return { ok: true }
    if (outcome === 'limited') return { ok: false, error: 'Too many requests from this network. Please try again in an hour.' }
  } catch {
    // Do not log family information or expose provider/database errors to visitors.
    console.error('[live classes] Could not deliver trial request.')
  }
  return { ok: false, error: 'Your request could not be sent. Please try again later or use our contact page.' }
}
