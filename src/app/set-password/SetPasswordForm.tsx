'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { resetPasswordWithToken } from '@/lib/actions'

export default function SetPasswordForm({ token }: { token: string }) {
  const [message, setMessage] = useState('')
  const [done, setDone] = useState(false)
  const [pending, setPending] = useState(false)
  // Take the token out of the address bar and history once the page has it.
  useEffect(() => { window.history.replaceState(null, '', '/set-password') }, [])
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const password = String(data.get('password'))
    if (password !== String(data.get('confirm'))) { setMessage('The two passwords do not match.'); return }
    setMessage('')
    setPending(true)
    try {
      const result = await resetPasswordWithToken(token, password)
      if (!result.ok) { setMessage(result.error); return }
      setDone(true)
    } catch { setMessage('Could not update your password. Please try again.') }
    finally { setPending(false) }
  }
  if (done) return <div className="card p-5 space-y-3" role="status">
    <p>Your password has been updated. You have been signed out on every device.</p>
    <p><Link href="/login" className="btn btn-primary">Sign in</Link></p></div>
  return <form className="card p-5 space-y-3" onSubmit={submit}>
    <label htmlFor="password">New password (at least 8 characters)</label>
    <input className="input" type="password" name="password" id="password" autoComplete="new-password" minLength={8} maxLength={72} required />
    <label htmlFor="confirm">Type it again</label>
    <input className="input" type="password" name="confirm" id="confirm" autoComplete="new-password" minLength={8} maxLength={72} required />
    <button className="btn btn-primary" disabled={pending}>Save password</button><p role="status">{message}</p></form>
}
