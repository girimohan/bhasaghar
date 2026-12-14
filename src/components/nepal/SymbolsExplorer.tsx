'use client'

import { useMobileReveal } from '@/lib/useMobileReveal'

import { useState } from 'react'
import { FAST_FACTS, SYMBOLS } from '@/lib/nepal/symbols'
import { MatchGame } from './games'

export function SymbolsExplorer() {
  const reveal = useMobileReveal()
  const [play, setPlay] = useState(false)
  return (
    <div className="space-y-6">
      <section className="space-y-2">
        <h2 className="section-title">National symbols</h2>
        <div className="grid gap-2 sm:grid-cols-2">
          {SYMBOLS.map(s => (
            <article key={s.id} className="person">
              <span className="person-emoji" aria-hidden="true">{s.emoji}</span>
              <span className="flex-1">
                <span className="block text-xs muted">{s.en}</span>
                <strong>{s.what}</strong> <span lang="ne">{s.ne}</span>
                <span className="block text-sm mt-1">{s.fact}</span>
              </span>
            </article>
          ))}
        </div>
      </section>

      <section id="nepal-symbols-play" data-mobile-reveal tabIndex={-1} className="space-y-2">
        <h2 className="section-title">Play</h2>
        {play ? (
          <MatchGame
            id="nepal:symbols:match" title="Symbols matched" leftLabel="Symbol" rightLabel="What it is"
            make={() => SYMBOLS.map(s => ({ left: `${s.emoji} ${s.en}`, right: s.what }))}
            onDone={() => { setPlay(false); reveal('nepal-symbols-play') }}
          />
        ) : <button className="btn btn-primary" onClick={() => { setPlay(true); reveal('nepal-symbols-play', { focus: true }) }}>Match the symbols ⭐</button>}
      </section>

      <section className="space-y-2">
        <h2 className="section-title">Fast facts</h2>
        <div className="grid gap-2 sm:grid-cols-3">
          {FAST_FACTS.map(f => (
            <article key={f.en} className="tile">
              <span className="text-2xl" aria-hidden="true">{f.emoji}</span>
              <strong>{f.en}</strong>
              <span className="muted text-sm">{f.detail}</span>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
