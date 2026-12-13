'use client'

import { useState } from 'react'
import { AccountData } from '@/components/AccountData'
import { useAccount } from '@/components/PortalAccess'
import { createRoom, getRooms } from '@/lib/supabase/queries'

export default function TeacherDashboard() {
  const {id} = useAccount()
  const [name, setName] = useState('')
  const [pending, setPending] = useState(false)
  const [revision, refresh] = useState(0)
  const [message, setMessage] = useState('')
  async function submit(event: React.FormEvent) {
    event.preventDefault()
    if (!name.trim() || pending) return
    setPending(true)
    try { await createRoom(id,name); setName(''); setMessage('Classroom created.'); refresh(n => n + 1) }
    catch { setMessage('Could not create the classroom. Try again.') }
    finally { setPending(false) }
  }
  return <section className="space-y-5"><h1 className="font-display text-3xl">Your classrooms</h1>
    <form className="card p-5 space-y-3" onSubmit={submit}><label htmlFor="room">Classroom name</label>
      <input id="room" className="input" required maxLength={120} value={name} onChange={event => setName(event.target.value)} />
      <button className="btn btn-primary" disabled={pending || !name.trim()}>Create classroom</button><p role="status">{message}</p></form>
    <AccountData load={getRooms} revision={revision}>{rooms => rooms.length ? rooms.map(room =>
      <article key={room.id} className="card p-5"><h2 className="font-bold">{room.name}</h2></article>) : <p>No classrooms yet.</p>}</AccountData>
  </section>
}
