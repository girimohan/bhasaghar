'use client'

import { useEffect, useRef, useState } from 'react'
import { sendContactMessage } from '@/lib/actions'

export function ContactForm() {
  const startedAt = useRef(Date.now())
  const [pending, setPending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  useEffect(() => { startedAt.current = Date.now() }, [])

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setError('')
    setPending(true)
    try {
      const result = await sendContactMessage({
        name: String(form.get('name') ?? ''),
        email: String(form.get('email') ?? ''),
        message: String(form.get('message') ?? ''),
        website: String(form.get('website') ?? ''),
        startedAt: startedAt.current,
      })
      if (result.ok) setSent(true)
      else setError(result.error)
    } catch {
      setError('Sorry, your message could not be sent. Please try again later.')
    } finally {
      setPending(false)
    }
  }

  if (sent) {
    return (
      <div className="card p-5 mt-6 space-y-2" role="status">
        <p><strong>Thank you! <span lang="ne">धन्यवाद!</span></strong></p>
        <p>Your message is on its way. We will reply to the email address you gave us.</p>
      </div>
    )
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div>
        <label className="label" htmlFor="contact-name">Your name</label>
        <input className="input" id="contact-name" name="name" autoComplete="name" maxLength={100} required />
      </div>
      <div>
        <label className="label" htmlFor="contact-email">Your email</label>
        <input className="input" id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required />
      </div>
      <div>
        <label className="label" htmlFor="contact-message">Message</label>
        <textarea className="input" id="contact-message" name="message" minLength={10} maxLength={4000} required />
      </div>
      {/* Left empty by people; bots that fill every field give themselves away. */}
      <div className="contact-trap" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <p className="muted text-sm">
        If you are a child, please ask a grown-up before sending. We only use your email to reply.
      </p>
      <div>
        <button className="btn btn-primary" disabled={pending}>{pending ? 'Sending…' : 'Send message'}</button>
      </div>
      {error && <p role="alert" className="text-sm" style={{ color: 'var(--color-crimson)' }}>{error}</p>}
    </form>
  )
}
