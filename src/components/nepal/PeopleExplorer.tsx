'use client'

import { useMobileReveal } from '@/lib/useMobileReveal'

import { useState } from 'react'
import { ArrowLeft, ArrowRight, Shuffle } from 'lucide-react'
import { PEOPLE } from '@/lib/nepal/people'
import { recordActivity } from '@/lib/engage/progress'
import { MatchGame, MiniQuiz, pick, shuffle } from './games'

type Tab = 'cards' | 'flash' | 'who' | 'match'

export function PeopleExplorer() {
  const reveal = useMobileReveal()
  const [tab, setTab] = useState<Tab>('cards')
  function chooseTab(next: Tab) { setTab(next); reveal('nepal-people-activity', { focus: true }) }
  return (
    <div className="space-y-5">
      <div className="tabs" role="tablist">
        {([['cards', '🦸 Meet them'], ['flash', '🃏 Flashcards'], ['who', '❓ Who am I?'], ['match', '🔗 Match']] as const).map(([id, label]) => (
          <button key={id} role="tab" aria-selected={tab === id} className={`chip ${tab === id ? 'chip-active' : ''}`} onClick={() => chooseTab(id)}>{label}</button>
        ))}
      </div>
      <div id="nepal-people-activity" data-mobile-reveal tabIndex={-1} role="tabpanel">
      {tab === 'cards' && <Cards />}
      {tab === 'flash' && <Flashcards />}
      {tab === 'who' && (
        <MiniQuiz
          id="nepal:heroes:who" title="Who am I? done" onDone={() => chooseTab('cards')}
          make={() => pick(PEOPLE, 8).map(p => ({
            prompt: <><span className="text-3xl mr-2" aria-hidden="true">{p.emoji}</span>{p.known}. Who am I?</>,
            options: [p.en, ...pick(PEOPLE, 3, p).map(o => o.en)],
            answer: p.en,
            explain: p.story,
          }))}
        />
      )}
      {tab === 'match' && (
        <MatchGame
          id="nepal:heroes:match" title="Names matched" leftLabel="English" rightLabel="नेपालीमा"
          make={() => pick(PEOPLE, 6).map(p => ({ left: p.en, right: p.ne, rightNe: true }))}
          onDone={() => chooseTab('cards')}
        />
      )}
      </div>
    </div>
  )
}

function Cards() {
  const [open, setOpen] = useState<string | null>(null)
  const groups = [
    { title: 'National heroes (राष्ट्रिय विभूति)', note: 'People the Government of Nepal has officially honoured as national heroes.', people: PEOPLE.filter(p => p.nationalHero) },
    { title: 'More famous Nepalis', note: 'Not on the official list, but remembered and loved across Nepal.', people: PEOPLE.filter(p => !p.nationalHero) },
  ]
  return (
    <div className="space-y-6">
      {groups.map(g => (
        <section key={g.title} className="space-y-2">
          <h3>{g.title}</h3>
          <p className="text-sm muted">{g.note}</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {g.people.map(p => (
              <button key={p.id} className={`person ${open === p.id ? 'is-open' : ''}`} onClick={() => setOpen(open === p.id ? null : p.id)} aria-expanded={open === p.id}>
                <span className="person-emoji" aria-hidden="true">{p.emoji}</span>
                <span className="flex-1 text-left">
                  <strong>{p.en}</strong> <span lang="ne">{p.ne}</span>
                  <span className="block text-xs muted">{p.era}</span>
                  <span className="block text-sm mt-1">{open === p.id ? p.story : p.known}</span>
                </span>
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

function Flashcards() {
  const reveal = useMobileReveal()
  const [deck, setDeck] = useState(() => shuffle(PEOPLE))
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [seen, setSeen] = useState(1)
  const p = deck[index]

  function go(to: number) {
    setIndex(to)
    setFlipped(false)
    reveal('people-flashcard', { block: 'nearest' })
    const next = Math.max(seen, to + 1)
    if (next === deck.length && seen < deck.length) {
      recordActivity({ id: 'nepal:heroes:flash', kind: 'nepal', stars: 1, maxStars: 1, title: 'You went through every card' })
    }
    setSeen(next)
  }

  return (
    <div className="space-y-4">
      <button id="people-flashcard" data-mobile-reveal className={`flash ${flipped ? 'is-flipped' : ''}`} onClick={() => setFlipped(f => !f)} aria-label={flipped ? 'Show the name' : 'Show the story'}>
        <span className="flash-inner">
          <span className="flash-front">
            <span className="text-5xl" aria-hidden="true">{p.emoji}</span>
            <span className="text-2xl font-semibold">{p.en}</span>
            <span lang="ne" className="text-xl">{p.ne}</span>
            <span className="text-sm muted">{p.era} · tap to flip</span>
          </span>
          <span className="flash-back">
            <strong>{p.known}</strong>
            <span>{p.story}</span>
          </span>
        </span>
      </button>
      <div className="flex items-center justify-between gap-2">
        <button className="btn btn-secondary" disabled={index === 0} onClick={() => go(index - 1)}><ArrowLeft size={16} /></button>
        <span className="text-sm muted">{index + 1} / {deck.length}</span>
        <button className="btn btn-ghost" onClick={() => { setDeck(shuffle(PEOPLE)); setIndex(0); setFlipped(false); reveal('people-flashcard', { block: 'nearest' }) }}><Shuffle size={16} /> Shuffle</button>
        <button className="btn btn-primary" disabled={index === deck.length - 1} onClick={() => go(index + 1)}><ArrowRight size={16} /></button>
      </div>
    </div>
  )
}
