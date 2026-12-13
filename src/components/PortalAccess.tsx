'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase/client'
import { getProfile } from '@/lib/supabase/queries'
import type { Profile } from '@/lib/types/database'

const Account = createContext<Profile | null>(null)

export function useAccount() {
  const profile = useContext(Account)
  if (!profile) throw new Error('Account required')
  return profile
}

export function PortalAccess({ role, children }: { role: Profile['role']; children: React.ReactNode }) {
  const router = useRouter()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [error, setError] = useState(false)
  const [attempt, retry] = useState(0)

  useEffect(() => {
    let generation = 0
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      const current = ++generation
      setError(false)
      if (!session) {
        setProfile(null)
        router.replace('/login')
        return
      }
      setProfile(previous => previous?.id === session.user.id ? previous : null)
      // Run the profile query after the auth callback releases its session lock.
      setTimeout(async () => {
        if (current !== generation) return
        try {
          const account = await getProfile(session.user.id)
          if (current !== generation) return
          if (account.role !== role) {
            setProfile(null)
            router.replace('/' + account.role)
          } else {
            setProfile(account)
          }
        } catch {
          if (current === generation) { setProfile(null); setError(true) }
        }
      }, 0)
    })
    return () => { generation++; data.subscription.unsubscribe() }
  }, [role, router, attempt])

  if (!profile) return <main className="p-8" aria-live="polite">
    {error ? <>Your account could not be loaded. <button className="btn btn-secondary" onClick={() => retry(attempt + 1)}>Retry</button> <a href="/login">Sign in again</a></> : 'Loading your account…'}
  </main>
  return <Account.Provider value={profile}><div key={profile.id}>{children}</div></Account.Provider>
}
