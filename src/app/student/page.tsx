'use client'

import Link from 'next/link'
import { AccountData } from '@/components/AccountData'
import { useAccount } from '@/components/PortalAccess'
import { getLearnerStats } from '@/lib/supabase/queries'

const activities = [
  ['lessons', 'Nepali lessons', 'Read a short lesson and complete its practice prompt.'],
  ['alphabet', 'Alphabet explorer', 'Explore letters, sounds, and example words.'],
  ['vocabulary', 'Vocabulary flashcards', 'Practise everyday words with flashcards.'],
  ['quiz', 'Practice quiz', 'Test yourself and review your answers.'],
  ['culture', 'Nepali culture', 'Discover festivals, food, and traditions.'],
  ['achievements', 'Achievements', 'See the badges you have earned.'],
]

export default function StudentDashboard() {
  const profile = useAccount()
  return <section className="space-y-6"><h1 className="font-display text-3xl">Namaste, {profile.display_name || profile.full_name}</h1>
    <AccountData load={getLearnerStats}>{stats => <p>{stats.total_xp} XP · {stats.current_streak} day streak</p>}</AccountData>
    <div className="grid gap-4 sm:grid-cols-2">{activities.map(([path,title,detail]) =>
      <Link className="card p-5" key={path} href={'/student/' + path}><h2 className="font-bold">{title}</h2><p>{detail}</p></Link>)}</div>
  </section>
}
