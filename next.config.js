const { PHASE_PRODUCTION_BUILD } = require('next/constants')

function checkPublicSettings() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) {
    throw new Error('Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY before building.')
  }

  const endpoint = new URL(url)
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(endpoint.hostname)
  if (endpoint.username || endpoint.password || !(endpoint.protocol === 'https:' || (local && endpoint.protocol === 'http:'))) {
    throw new Error('Use an HTTPS Supabase project URL or a local development endpoint.')
  }

  if (/^sb_publishable_[A-Za-z0-9_-]+$/.test(key)) return
  try {
    const parts = key.split('.')
    if (parts.length === 3 && JSON.parse(Buffer.from(parts[1], 'base64url')).role === 'anon') return
  } catch {
    // Invalid legacy JWT. Report only the setting name.
  }
  throw new Error('NEXT_PUBLIC_SUPABASE_ANON_KEY must be a publishable key or legacy anon JWT.')
}

module.exports = phase => {
  if (phase === PHASE_PRODUCTION_BUILD) checkPublicSettings()
  return { poweredByHeader: false }
}
