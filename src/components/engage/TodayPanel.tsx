'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'
import { Pronunciation } from '@/components/Pronunciation'
import { BADGES, localDay, recentDays, recordActivity, summarize, type Progress } from '@/lib/engage/progress'
import { useProgress } from '@/lib/engage/useProgress'
import { wordOfDay } from '@/lib/engage/wordOfDay'

const WEEKDAY = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

/** Streak, stars and the word of the day, shown at the top of the overview pages. */
export function TodayPanel() {
  const progress = useProgress()
  return (
    <section className={`today ${progress ? '' : 'today-loading'}`} aria-label="Today">
      <StreakCard progress={progress} />
      <WordOfDay progress={progress} />
    </section>
  )
}

function StreakCard({ progress }: { progress: Progress | null }) {
  const summary = progress ? summarize(progress) : null
  const week = progress ? recentDays(progress) : []
  const earned = progress ? BADGES.filter(b => progress.badges[b.id]).length : 0
  return (
    <div className="today-card">
      <div className="flex items-center gap-3">
        <span className={`streak-flame ${summary?.today ? 'is-lit' : ''}`} aria-hidden="true">🔥</span>
        <div>
          <p className="today-big">{summary ? summary.streak : '–'} <small>day streak</small></p>
          <p className="text-sm muted">
            {!summary ? 'Loading…' : summary.today ? 'Done for today. See you tomorrow!' : summary.streak > 0 ? 'Finish one round today to keep it going.' : 'Finish any round to start a streak.'}
          </p>
        </div>
      </div>
      <ol className="week" aria-label="Last 7 days">
        {week.map(d => (
          <li key={d.day} className={`${d.done ? 'is-done' : ''} ${d.isToday ? 'is-today' : ''}`} title={d.day}>
            <span>{WEEKDAY[new Date(d.day + 'T12:00').getDay()]}</span>
            <i role="img" aria-label={d.done ? 'practised' : 'not yet'}>{d.done ? '✓' : ''}</i>
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="chip">⭐ {summary?.stars ?? 0} stars</span>
        <span className="chip">🏅 {earned}/{BADGES.length} badges</span>
        {summary && summary.bestStreak > summary.streak && <span className="chip">Best: {summary.bestStreak} days</span>}
      </div>
      {progress && <BadgeShelf progress={progress} compact />}
    </div>
  )
}

function WordOfDay({ progress }: { progress: Progress | null }) {
  const [flipped, setFlipped] = useState(false)
  // The date comes from this device, so wait until the page is running in the browser.
  if (!progress) return <div className="today-card word-card" aria-busy="true"><p className="section-title">Word of the day</p></div>
  const today = localDay()
  const word = wordOfDay(today)
  const learnt = `word:${today}` in progress.best
  return (
    <div className="today-card word-card">
      <p className="section-title">Word of the day</p>
      <button className="word-face" onClick={() => setFlipped(f => !f)} aria-label={flipped ? 'Hide meaning' : 'Show meaning'}>
        <span lang="ne" className="word-ne">{word.ne}</span>
        <span className="word-ro">{word.ro}</span>
        <span className={`word-en ${flipped || learnt ? 'is-shown' : ''}`}>{flipped || learnt ? word.en : 'Tap to see the meaning'}</span>
      </button>
      {word.note && (flipped || learnt) && <p className="text-sm muted">{word.note}</p>}
      <div className="flex items-center gap-2">
        <Pronunciation text={word.ne} />
        {learnt ? (
          <span className="chip"><Check size={14} /> Learnt today</span>
        ) : (
          <button className="btn btn-primary btn-sm" onClick={() => {
            setFlipped(true)
            recordActivity({ id: `word:${today}`, kind: 'word', stars: 1, maxStars: 1, title: `You learnt “${word.en}”` })
          }}>I know it now</button>
        )}
      </div>
    </div>
  )
}

/** Every badge, earned ones in colour. */
export function BadgeShelf({ progress, compact = false }: { progress: Progress; compact?: boolean }) {
  return (
    <ul className={`badges ${compact ? 'is-compact' : ''}`}>
      {BADGES.map(badge => {
        const on = !!progress.badges[badge.id]
        return (
          <li key={badge.id} className={on ? 'is-on' : ''} title={`${badge.title}: ${badge.detail}`}>
            <span className="badge-emoji" aria-hidden="true">{badge.emoji}</span>
            {compact ? <span className="sr-only">{badge.title}{on ? ' (earned)' : ''}</span> : (
              <span><strong>{badge.title}</strong><span className="block text-xs muted">{on ? `Earned ${progress.badges[badge.id]}` : badge.detail}</span></span>
            )}
          </li>
        )
      })}
    </ul>
  )
}

/** Tiny streak and star count for the sidebar. */
export function StreakPill() {
  const progress = useProgress()
  if (!progress || progress.days.length === 0) return null
  const summary = summarize(progress)
  return (
    <p className="streak-pill" aria-label={`${summary.streak} day streak, ${summary.stars} stars`}>
      <span className={summary.today ? '' : 'opacity-50'}>🔥 {summary.streak}</span>
      <span>⭐ {summary.stars}</span>
    </p>
  )
}
