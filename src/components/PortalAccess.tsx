'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { currentProfile } from '@/lib/actions'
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
    let active = true
    setError(false)
    currentProfile().then(account => {
      if (!active) return
      if (!account) {
        setProfile(null)
        router.replace('/login')
      } else if (account.role !== role) {
        setProfile(null)
        router.replace('/' + account.role)
      } else {
        setProfile(account)
      }
    }).catch(() => { if (active) { setProfile(null); setError(true) } })
    return () => { active = false }
  }, [role, router, attempt])

  if (!profile) return <main className="p-8" aria-live="polite">
    {error ? <>Your account could not be loaded. <button className="btn btn-secondary" onClick={() => retry(attempt + 1)}>Retry</button> <a href="/login">Sign in again</a></> : 'Loading your account…'}
  </main>
  return <Account.Provider value={profile}><div key={profile.id}>{children}</div></Account.Provider>
}
