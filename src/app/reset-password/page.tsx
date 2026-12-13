'use client'

import { useState } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase/client'

export default function ResetPassword() {
  const [message,setMessage] = useState('')
  const [pending,setPending] = useState(false)
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const password = String(new FormData(event.currentTarget).get('password'))
    setPending(true)
    try {
      const {error} = await supabase.auth.updateUser({password})
      if (error) throw error
      setMessage('Your password has been updated. You can now sign in.')
    } catch { setMessage('Could not update your password. Request a fresh reset link and try again.') }
    finally { setPending(false) }
  }
  return <main className="max-w-md mx-auto p-6 mt-12"><h1 className="font-display text-3xl mb-5">Choose a new password</h1>
    <form className="card p-5 space-y-3" onSubmit={submit}><label htmlFor="password">New password (at least 8 characters)</label>
      <input className="input" type="password" name="password" id="password" autoComplete="new-password" minLength={8} required />
      <button className="btn btn-primary" disabled={pending}>Save password</button><p role="status">{message}</p></form>
    <Link href="/login">Sign in</Link> · <Link href="/forgot-password">Request another link</Link></main>
}
