'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { bestFor } from '@/lib/engage/progress'
import { useProgress } from '@/lib/engage/useProgress'
import { NEPAL_SECTIONS } from '@/lib/nepal/sections'

export function NepalHead({ ne, title, children }: { ne: string; title: string; children?: React.ReactNode }) {
  return (
    <header className="page-head nepal-head">
      <p className="eyebrow" lang="ne">{ne}</p>
      <h1>{title}</h1>
      {children && <p className="muted">{children}</p>}
    </header>
  )
}

/** The explorer's front page: one tile per section, with the stars earned there. */
export function NepalHub() {
  const base = usePathname().startsWith('/student') ? '/student' : '/learn'
  const progress = useProgress()
  return (
    <div className="page">
      <NepalHead ne="नेपाल चिनौँ" title="Explore Nepal">
        The anthem, the map, history and heroes of Nepal, with games that earn stars. Works without an account.
      </NepalHead>
      <div className="flag-strip" aria-hidden="true"><span /><span /></div>
      <div className="grid gap-3 sm:grid-cols-2">
        {NEPAL_SECTIONS.map(s => {
          const stars = progress ? bestFor(progress, s.prefix) : 0
          return (
            <Link key={s.slug} href={`${base}/nepal/${s.slug}`} className="tile nepal-tile">
              <span className="flex items-center gap-2">
                <span className="text-2xl" aria-hidden="true">{s.emoji}</span>
                <span lang="ne" className="text-sm muted">{s.ne}</span>
                <span className="ml-auto text-sm" aria-label={`${stars} stars earned`}>{stars > 0 ? `⭐ ${stars}` : ''}</span>
              </span>
              <strong>{s.title}</strong>
              <span className="muted text-sm">{s.detail}</span>
              <span className="level-bar"><span style={{ width: `${Math.min(100, (stars / s.max) * 100)}%` }} /></span>
            </Link>
          )
        })}
      </div>
      <p className="text-xs muted">
        Facts come from open sources such as Wikipedia and the Constitution of Nepal, written in our own words.
        Map outlines: geoJSON-Nepal (MIT licence).
      </p>
    </div>
  )
}

