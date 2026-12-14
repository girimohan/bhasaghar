'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { AGE_BANDS, AVAILABILITY, LEVELS } from '@/lib/liveClasses'
import { registerTrial } from '@/lib/trialActions'

export function TrialForm() {
  const startedAt = useRef(Date.now())
  const busy = useRef(false)
  const [timeZone, setTimeZone] = useState('')
  const [pending, setPending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const successRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    startedAt.current = Date.now()
    setTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone || '')
  }, [])
  useEffect(() => { if (sent) successRef.current?.focus() }, [sent])

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy.current) return
    const data = new FormData(event.currentTarget)
    busy.current = true
    setPending(true)
    setError('')
    try {
      const result = await registerTrial({
        parentName: data.get('parentName'),
        email: data.get('email'),
        ageBand: data.get('ageBand'),
        level: data.get('level'),
        timeZone: data.get('timeZone'),
        availability: data.get('availability'),
        guardianConfirmed: data.get('guardianConfirmed') === 'on',
        website: data.get('website'),
        startedAt: startedAt.current,
      })
      if (result.ok) setSent(true)
      else setError(result.error)
    } catch {
      setError('Your request could not be sent. Please try again later.')
    } finally {
      busy.current = false
      setPending(false)
    }
  }

  if (sent) {
    return <div ref={successRef} tabIndex={-1} role="status" className="card p-5 space-y-2">
      <strong>Thank you! <span lang="ne">धन्यवाद!</span></strong>
      <p>We&apos;ve received your interest in a free trial. We&apos;ll email you to arrange a suitable time. No payment is due and your seat isn&apos;t booked yet.</p>
      <p><Link href="/learn">Explore free Nepali practice while you wait</Link>.</p>
    </div>
  }

  return (
    <form className="contact-form" onSubmit={submit} aria-busy={pending}>
      <div>
        <label className="label" htmlFor="trial-parent">Parent or guardian name</label>
        <input className="input" id="trial-parent" name="parentName" autoComplete="name" maxLength={100} required />
      </div>
      <div>
        <label className="label" htmlFor="trial-email">Parent email address</label>
        <input className="input" id="trial-email" name="email" type="email" autoComplete="email" maxLength={254} required />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="trial-age">Child&apos;s age group</label>
          <select className="input" id="trial-age" name="ageBand" defaultValue="" required>
            <option value="" disabled>Select age group</option>
            {AGE_BANDS.map(age => <option key={age}>{age}</option>)}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="trial-level">Current Nepali level</label>
          <select className="input" id="trial-level" name="level" defaultValue="" required>
            <option value="" disabled>Select level</option>
            {LEVELS.map(level => <option key={level}>{level}</option>)}
          </select>
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="trial-zone">Your time zone</label>
          <input className="input" id="trial-zone" name="timeZone" value={timeZone} onChange={event => setTimeZone(event.target.value)} maxLength={80} required placeholder="Europe/Helsinki" spellCheck={false} aria-describedby="trial-zone-help" />
          <small id="trial-zone-help" className="muted text-xs">E.g. Asia/Kathmandu</small>
        </div>
        <div>
          <label className="label" htmlFor="trial-time">Preferred time (your local time)</label>
          <select className="input" id="trial-time" name="availability" defaultValue="" required>
            <option value="" disabled>Select a time</option>
            {AVAILABILITY.map(time => <option key={time}>{time}</option>)}
          </select>
        </div>
      </div>
      <div className="contact-trap" aria-hidden="true">
        <label htmlFor="trial-website">Website</label>
        <input id="trial-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" className="mt-1 shrink-0" name="guardianConfirmed" required />
        <span>I am the child&apos;s parent or guardian. BhasaGhar may email me about the trial and class arrangements.</span>
      </label>
      <p className="muted text-sm">Read our <Link href="/privacy">privacy information</Link>. We don&apos;t ask for your child&apos;s name, photos, or date of birth. No account or payment is needed.</p>
      {error && <p role="alert" className="text-sm" style={{ color: 'var(--color-crimson)' }}>{error}</p>}
      <button className="btn btn-primary w-full" disabled={pending}>{pending ? 'Sending your request…' : 'Request a free trial'}</button>
    </form>
  )
}
