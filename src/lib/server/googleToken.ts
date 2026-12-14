import { createPublicKey, verify, timingSafeEqual, type JsonWebKey } from 'node:crypto'

type GoogleJwk = JsonWebKey & { kid?: string; alg?: string; use?: string }
type TokenOptions = { clientId: string; nonce: string; now?: number }
export type GoogleIdentity = { sub: string; email: string; fullName: string }

function decode(segment: string): Record<string, unknown> {
  if (!/^[A-Za-z0-9_-]+$/.test(segment)) throw new Error('Malformed token')
  const value = JSON.parse(Buffer.from(segment, 'base64url').toString('utf8'))
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Malformed token')
  return value
}

/** Validates the signed Google ID token; never trusts claims from the browser or a decoded token alone. */
export function verifyGoogleToken(token: string, keys: GoogleJwk[], options: TokenOptions): GoogleIdentity {
  if (typeof token !== 'string' || token.length > 20000) throw new Error('Malformed token')
  const parts = token.split('.')
  if (parts.length !== 3 || !/^[A-Za-z0-9_-]+$/.test(parts[2])) throw new Error('Malformed token')
  const header = decode(parts[0])
  if (header.alg !== 'RS256' || typeof header.kid !== 'string' || !header.kid || header.kid.length > 256)
    throw new Error('Unsupported token')
  const jwk = keys.find(key => key.kid === header.kid && key.kty === 'RSA' &&
    (!key.alg || key.alg === 'RS256') && (!key.use || key.use === 'sig'))
  if (!jwk) throw new Error('Unknown signing key')
  const publicKey = createPublicKey({ key: jwk, format: 'jwk' })
  if (!verify('RSA-SHA256', Buffer.from(parts[0] + '.' + parts[1]), publicKey, Buffer.from(parts[2], 'base64url')))
    throw new Error('Invalid signature')
  const claims = decode(parts[1])
  const now = options.now ?? Math.floor(Date.now() / 1000)
  if (claims.iss !== 'https://accounts.google.com' && claims.iss !== 'accounts.google.com')
    throw new Error('Invalid issuer')
  if (claims.aud !== options.clientId || (claims.azp !== undefined && claims.azp !== options.clientId))
    throw new Error('Invalid audience')
  if (typeof claims.exp !== 'number' || !Number.isFinite(claims.exp) || claims.exp <= now ||
      typeof claims.iat !== 'number' || !Number.isFinite(claims.iat) || claims.iat > now + 60 ||
      claims.iat < now - 900)
    throw new Error('Expired or invalid token')
  if (claims.nonce !== options.nonce) throw new Error('Invalid nonce')
  if (typeof claims.sub !== 'string' || !/^[A-Za-z0-9._:-]{1,255}$/.test(claims.sub)) throw new Error('Invalid subject')
  if (claims.email_verified !== true || typeof claims.email !== 'string' ||
      claims.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(claims.email))
    throw new Error('Unverified email')
  const fullName = typeof claims.name === 'string'
    ? claims.name.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, 120)
    : ''
  return { sub: claims.sub, email: claims.email.toLowerCase(), fullName: fullName || 'New learner' }
}

export function validState(value: string | null | undefined): value is string {
  return typeof value === 'string' && /^[A-Za-z0-9_-]{43}$/.test(value)
}

export function statesMatch(expected: string | undefined, received: string | null) {
  return validState(expected) && validState(received) && timingSafeEqual(Buffer.from(expected), Buffer.from(received))
}

