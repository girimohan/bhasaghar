'use client'

import { useState } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase/client'

export default function ForgotPassword() {
  const [message,setMessage] = useState('')
  const [pending,setPending] = useState(false)
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const email = String(new FormData(event.currentTarget).get('email')).trim()
    setPending(true)
    try {
      const {error} = await supabase.auth.resetPasswordForEmail(email, {redirectTo: location.origin + '/reset-password'})
      if (error) throw error
      setMessage('If this email has an account, check your inbox for a password reset link.')
    } catch { setMessage('Could not request a reset. Please try again.') }
    finally { setPending(false) }
  }
  return <main className="max-w-md mx-auto p-6 mt-12"><h1 className="font-display text-3xl mb-5">Reset your password</h1>
    <form className="card p-5 space-y-3" onSubmit={submit}><label htmlFor="email">Email address</label>
      <input className="input" type="email" name="email" id="email" autoComplete="email" required />
      <button className="btn btn-primary" disabled={pending}>Send reset link</button><p role="status">{message}</p></form>
    <Link href="/login">Back to sign in</Link></main>
}
