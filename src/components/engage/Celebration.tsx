'use client'

import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { CELEBRATE_EVENT, type Celebration as Detail } from '@/lib/engage/progress'

const CHEERS = ['स्याबास!', 'धेरै राम्रो!', 'वाह!', 'अति उत्तम!']
const COLORS = ['#DC143C', '#003893', '#E8B84B', '#86C9A0', '#F2A7AB', '#BFDDE8']

/** A short, friendly pop-up after a finished round: stars, the day streak, and any new badge. */
export function Celebration() {
  const [detail, setDetail] = useState<Detail | null>(null)
  const [key, setKey] = useState(0)

  useEffect(() => {
    const show = (event: Event) => {
      setDetail((event as CustomEvent<Detail>).detail)
      setKey(k => k + 1)
    }
    window.addEventListener(CELEBRATE_EVENT, show)
    return () => window.removeEventListener(CELEBRATE_EVENT, show)
  }, [])

  useEffect(() => {
    if (!detail) return
    const timer = window.setTimeout(() => setDetail(null), detail.badges.length ? 6500 : 4200)
    return () => window.clearTimeout(timer)
  }, [detail, key])

  if (!detail) return null
  const cheer = CHEERS[key % CHEERS.length]
  const big = detail.stars === detail.maxStars || detail.badges.length > 0

  return (
    <div className="celebrate" key={key}>
      {big && (
        <div className="confetti" aria-hidden="true">
          {Array.from({ length: 28 }, (_, i) => (
            <span key={i} style={{
              left: `${(i * 37) % 100}%`,
              background: COLORS[i % COLORS.length],
              animationDelay: `${(i % 7) * 0.06}s`,
              animationDuration: `${1.4 + (i % 5) * 0.18}s`,
              transform: `rotate(${i * 29}deg)`,
            }} />
          ))}
        </div>
      )}
      <div className="celebrate-card" role="status" aria-live="polite">
        <button className="celebrate-close" aria-label="Close" onClick={() => setDetail(null)}><X size={16} /></button>
        <p className="celebrate-cheer" lang="ne">{cheer}</p>
        <p className="celebrate-title">{detail.title}</p>
        <p className="celebrate-stars" aria-label={`${detail.stars} of ${detail.maxStars} stars`}>
          {Array.from({ length: detail.maxStars }, (_, i) => <span key={i} className={i < detail.stars ? 'on' : ''} style={{ animationDelay: `${0.1 + i * 0.15}s` }}>★</span>)}
        </p>
        <div className="celebrate-meta">
          {detail.gained > 0 && <span className="chip">+{detail.gained} ⭐</span>}
          {detail.streak > 0 && <span className="chip">🔥 {detail.streak} day{detail.streak === 1 ? '' : 's'}{detail.newDay && detail.streak > 1 ? ' — streak kept!' : ''}</span>}
        </div>
        {detail.badges.map(badge => (
          <div key={badge.id} className="celebrate-badge">
            <span className="text-2xl" aria-hidden="true">{badge.emoji}</span>
            <span><strong>New badge: {badge.title}</strong><span className="block text-sm muted">{badge.detail}</span></span>
          </div>
        ))}
      </div>
    </div>
  )
}
