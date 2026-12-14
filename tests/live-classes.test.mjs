import test from 'node:test'
import assert from 'node:assert/strict'
import { parseTrialApplication, formatTrialRequest } from '../src/lib/liveClasses.ts'

const valid = {
  parentName: ' Example Parent ', email: 'PARENT@Example.COM ',
  ageBand: '6–7', level: 'New to Nepali', timeZone: 'Europe/Helsinki',
  availability: 'Weekend afternoon', guardianConfirmed: true,
}

test('valid parent trial request is normalized with only the required fields', () => {
  const result = parseTrialApplication({ ...valid, childName: 'not collected' })
  assert.equal(result.ok, true)
  assert.deepEqual(result.application, {
    parentName: 'Example Parent', email: 'parent@example.com', ageBand: '6–7',
    level: 'New to Nepali', timeZone: 'Europe/Helsinki', availability: 'Weekend afternoon',
  })
  const message = formatTrialRequest(result.application)
  assert.match(message, /Free introductory Nepali class/)
  assert.match(message, /Europe\/Helsinki/)
  assert.match(message, /No seat reserved and no payment taken/)
  assert.doesNotMatch(message, /not collected|childName/)
})

test('rejects absent parent permission and forged or malformed input', () => {
  for (const bad of [null, {}, { ...valid, guardianConfirmed: false },
    { ...valid, guardianConfirmed: 'true' }, { ...valid, ageBand: '18' },
    { ...valid, level: ['New to Nepali'] }, { ...valid, availability: 'Tomorrow' },
    { ...valid, email: 'parent@' }, { ...valid, email: 'a@b.c\r\nBcc: other@site.com' },
    { ...valid, parentName: 'a'.repeat(101) }, { ...valid, timeZone: 'Invalid/Zone' },
    { ...valid, timeZone: '' }]) {
    assert.equal(parseTrialApplication(bad).ok, false)
  }
})

test('supports families across time zones', () => {
  for (const timeZone of ['Asia/Kathmandu', 'America/New_York', 'Australia/Sydney', 'UTC']) {
    assert.equal(parseTrialApplication({ ...valid, timeZone }).ok, true)
  }
})
