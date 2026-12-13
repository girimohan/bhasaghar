'use client'

import { useState, useEffect } from 'react'
import { useAccount } from './PortalAccess'

export function AccountData<T>({ load, children, revision = 0 }: {
  load: (id: string) => Promise<T>
  children: (value: T) => React.ReactNode
  revision?: number
}) {
  const { id } = useAccount()
  const [value, setValue] = useState<T | null>(null)
  const [error, setError] = useState(false)
  const [attempt, retry] = useState(0)
  useEffect(() => {
    let active = true
    setError(false)
    load(id).then(result => { if (active) setValue(result) })
      .catch(() => { if (active) setError(true) })
    return () => { active = false }
  }, [load, id, revision, attempt])
  if (error) return <p role="alert">Could not load your data. <button className="btn btn-secondary" onClick={() => retry(attempt + 1)}>Retry</button></p>
  return value === null ? <p role="status">Loading…</p> : <>{children(value)}</>
}
