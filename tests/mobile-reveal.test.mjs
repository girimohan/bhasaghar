import test from 'node:test'
import assert from 'node:assert/strict'
import { revealMobileActivity } from '../src/lib/mobileReveal.ts'

test('reveals an explicitly selected activity immediately and focuses it', () => {
  const calls = []
  const target = { focus: options => calls.push(['focus', options]), scrollIntoView: options => calls.push(['scroll', options]) }
  assert.equal(revealMobileActivity({ id: 'quiz-question', focus: true }, { isMobile: true, getElement: id => id === 'quiz-question' ? target : null }), true)
  assert.deepEqual(calls, [
    ['focus', { preventScroll: true }],
    ['scroll', { block: 'start', inline: 'nearest', behavior: 'instant' }],
  ])
})

test('filters and feedback can reveal only the nearest edge without changing focus', () => {
  const target = { focus: () => assert.fail('unexpected focus'), scrollIntoView: options => assert.equal(options.block, 'nearest') }
  assert.equal(revealMobileActivity({ id: 'quiz-feedback', block: 'nearest' }, { isMobile: true, getElement: () => target }), true)
})

test('desktop and missing targets do not scroll', () => {
  assert.equal(revealMobileActivity({ id: 'any' }, { isMobile: false, getElement: () => assert.fail('desktop lookup') }), false)
  assert.equal(revealMobileActivity({ id: 'missing' }, { isMobile: true, getElement: () => null }), false)
})
