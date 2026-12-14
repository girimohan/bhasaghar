'use client'

import { BrandLink } from '@/components/Brand'
import { useState } from 'react'
import Link from 'next/link'
import { requestPasswordReset } from '@/lib/actions'

export default function ForgotPassword() {
  const [sent, setSent] = useState(false)
  const [message, setMessage] = useState('')
  const [pending, setPending] = useState(false)
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage('')
    setPending(true)
    try {
      const result = await requestPasswordReset(String(new FormData(event.currentTarget).get('email')))
      if (!result.ok) { setMessage(result.error); return }
      setSent(true)
    } catch { setMessage('Could not send the reset email. Please try again.') }
    finally { setPending(false) }
  }
  return <main className="max-w-md mx-auto p-6 mt-12"><div className="mb-6"><BrandLink /></div><h1 className="font-display text-3xl mb-5">Forgot your password?</h1>
    {sent
      ? <div className="card p-5 space-y-3" role="status">
          <p>If an account uses that email, we have sent it a link to choose a new password.</p>
          <p>The link works once and expires in 30 minutes. Check your spam folder if it does not arrive in a few minutes.</p>
          <button className="underline" onClick={() => setSent(false)}>Send another link</button>
        </div>
      : <form className="card p-5 space-y-3" onSubmit={submit}>
          <p>Enter the email you sign in with and we will send you a link to choose a new password.</p>
          <label htmlFor="email">Email</label>
          <input className="input" type="email" name="email" id="email" autoComplete="email" maxLength={254} required />
          <button className="btn btn-primary" disabled={pending}>{pending ? 'Sending...' : 'Send reset link'}</button>
          <p role="status">{message}</p>
        </form>}
    <p className="mt-4"><Link href="/login">Back to sign in</Link></p></main>
}
