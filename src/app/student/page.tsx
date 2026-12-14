'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { AccountData } from '@/components/AccountData'
import { useAccount } from '@/components/PortalAccess'
import { getLearnerStats } from '@/lib/actions'
import { TodayPanel } from '@/components/engage/TodayPanel'

const CHAPTERS = [
  ['lessons', 'पाठ', 'Lessons', 'Read a short lesson and complete its practice prompt.'],
  ['alphabet', 'वर्णमाला', 'Alphabet', 'Explore letters, sounds and example words.'],
  ['vocabulary', 'शब्दकोश', 'Vocabulary', 'Practise everyday words with flashcards.'],
  ['culture', 'संस्कृति', 'Culture', 'Discover festivals, food and traditions.'],
  ['nepal', 'नेपाल', 'Explore Nepal', 'Anthem, map, history and heroes, with games.'],
]

const TOOLS = [
  ['typing', '⌨️', 'Typing tutor', 'Learn the keyboard, then type Nepali words.'],
  ['quiz', '✏️', 'Language quiz', 'Test your Nepali and review your answers.'],
  ['gk', '🏔️', 'Nepal GK quiz', 'General knowledge about Nepal, in four levels.'],
  ['achievements', '🏅', 'Achievements', 'See the badges you have earned.'],
]

export default function StudentDashboard() {
  const profile = useAccount()
  return (
    <div className="page">
      <header className="page-head">
        <p className="eyebrow" lang="ne">नमस्ते</p>
        <h1>Namaste, {profile.display_name || profile.full_name}</h1>
        <AccountData load={getLearnerStats}>{stats => <p className="muted">{stats.total_xp} XP · {stats.current_streak} day streak</p>}</AccountData>
      </header>

      <TodayPanel />

      <section className="space-y-3">
        <h2 className="section-title">Chapters</h2>
        <div className="list">
          {CHAPTERS.map(([path, ne, title, detail]) => (
            <Link key={path} href={'/student/' + path} className="list-row">
              <span lang="ne" className="list-mark">{ne.slice(0, 1)}</span>
              <span className="flex-1"><strong>{title}</strong><span className="block muted text-sm">{detail}</span></span>
              <ArrowRight size={16} className="muted" />
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="section-title">Tools</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {TOOLS.map(([path, emoji, title, detail]) => (
            <Link key={path} href={'/student/' + path} className="tile">
              <span className="text-2xl" aria-hidden="true">{emoji}</span>
              <strong>{title}</strong>
              <span className="muted text-sm">{detail}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
