'use client'

import { BrandLink } from '@/components/Brand'
import { useState } from 'react'
import Link from 'next/link'
import { changePassword } from '@/lib/actions'

export default function ChangePassword() {
  const [message,setMessage] = useState('')
  const [pending,setPending] = useState(false)
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    setPending(true)
    try {
      const result = await changePassword(String(data.get('current')), String(data.get('password')))
      if (!result.ok) { setMessage(result.error); return }
      form.reset()
      setMessage('Your password has been updated.')
    } catch { setMessage('Could not update your password. Please try again.') }
    finally { setPending(false) }
  }
  return <main className="max-w-md mx-auto p-6 mt-12"><div className="mb-6"><BrandLink /></div><h1 className="font-display text-3xl mb-5">Change your password</h1>
    <form className="card p-5 space-y-3" onSubmit={submit}>
      <label htmlFor="current">Current password</label>
      <input className="input" type="password" name="current" id="current" autoComplete="current-password" required />
      <label htmlFor="password">New password (at least 8 characters)</label>
      <input className="input" type="password" name="password" id="password" autoComplete="new-password" minLength={8} maxLength={72} required />
      <button className="btn btn-primary" disabled={pending}>Save password</button><p role="status">{message}</p></form>
    <Link href="/login">Sign in</Link></main>
}
