import { test } from 'node:test'
import assert from 'node:assert/strict'
import { generateKeyPairSync, sign, randomBytes } from 'node:crypto'
import { verifyGoogleToken, statesMatch } from '../src/lib/server/googleToken.ts'
import { googleRole, googleAuthErrorPath, googleStartOriginMatches, googleErrorMessage } from '../src/lib/googleAuth.ts'

const key = generateKeyPairSync('rsa', { modulusLength: 2048 })
const jwk = { ...key.publicKey.export({ format: 'jwk' }), kid: 'test-key', use: 'sig', alg: 'RS256' }
const clientId = 'client.example.apps.googleusercontent.com'
const nonce = 'test-nonce'
const now = 1800000000
const valid = { iss: 'https://accounts.google.com', aud: clientId, nonce, exp: now + 3600, iat: now - 5, sub: '123456789', email: 'Parent@Example.com', email_verified: true, name: 'Example Parent' }
const encode = value => Buffer.from(JSON.stringify(value)).toString('base64url')
function token(claims = valid, header = { alg: 'RS256', kid: 'test-key' }) {
  const data = encode(header) + '.' + encode(claims)
  return data + '.' + sign('RSA-SHA256', Buffer.from(data), key.privateKey).toString('base64url')
}
const opts = { clientId, nonce, now }

test('valid signed Google token establishes stable subject and verified email', () => {
  assert.deepEqual(verifyGoogleToken(token(), [jwk], opts),
    { sub: '123456789', email: 'parent@example.com', fullName: 'Example Parent' })
})
test('rejects invalid signatures, unsupported algorithms, missing keys and malformed JWTs', () => {
  const good = token()
  const [header, payload, signature] = good.split('.')
  for (const bad of [header + '.' + encode({ ...valid, sub: '999' }) + '.' + signature,
    token(valid, { alg: 'none', kid: 'test-key' }), token(valid, { alg: 'RS256', kid: 'unknown' }),
    'bad.token', 'x'.repeat(20001)]) {
    assert.throws(() => verifyGoogleToken(bad, [jwk], opts))
  }
})
test('rejects replay nonce, other clients, wrong issuer and expired or future-issued tokens', () => {
  for (const change of [{ nonce: 'another' }, { aud: 'other-client' }, { azp: 'other-client' },
    { iss: 'https://example.com' }, { exp: now }, { iat: now + 3600 }, { iat: now - 901 },
    { email_verified: false }, { email_verified: 'true' }, { email: 'bad email' }, { sub: '' }]) {
    assert.throws(() => verifyGoogleToken(token({ ...valid, ...change }), [jwk], opts))
  }
})
test('OAuth state must match a valid browser state exactly', () => {
  const one = randomBytes(32).toString('base64url')
  const two = randomBytes(32).toString('base64url')
  assert.equal(statesMatch(one, one), true)
  assert.equal(statesMatch(one, two), false)
  assert.equal(statesMatch(undefined, one), false)
  assert.equal(statesMatch('short', 'short'), false)
})
test('only student, teacher and parent are valid self-service roles', () => {
  for (const role of ['student', 'parent', 'teacher']) assert.equal(googleRole(role), role)
  for (const role of ['admin', 'owner', '', null, undefined, ['parent']]) assert.equal(googleRole(role), null)
})

test('reject mismatched canonical OAuth origin before starting authorization', () => {
  const apex = 'https://bhasaghar.com'
  const www = 'https://www.bhasaghar.com'
  assert.equal(googleStartOriginMatches(www,www), true)
  assert.equal(googleStartOriginMatches(www,apex), false)
  assert.equal(googleStartOriginMatches(apex,www), false)
  assert.equal(googleStartOriginMatches('http://www.bhasaghar.com',www), false)
  assert.equal(googleStartOriginMatches('https://bhasaghar.vercel.app',www), false)
  assert.equal(googleAuthErrorPath('login','student','origin_mismatch'), '/login?google_error=origin_mismatch')
  assert.equal(googleAuthErrorPath('register','parent','origin_mismatch'), '/register?google_error=origin_mismatch&role=parent')
  assert.match(googleErrorMessage('origin_mismatch'), /address does not match/)
})
