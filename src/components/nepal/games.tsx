'use client'

import { useMobileReveal } from '@/lib/useMobileReveal'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { usePathname } from 'next/navigation'
import { ArrowRight, RotateCcw } from 'lucide-react'
import { recordActivity, starsFromScore } from '@/lib/engage/progress'
import { useProgress } from '@/lib/engage/useProgress'

/** '/learn' or '/student', so the explorer's links stay inside whichever area it is opened from. */
export function useBase() {
  const pathname = usePathname()
  return pathname.startsWith('/student') ? '/student' : '/learn'
}

export function shuffle<T>(items: readonly T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

/** `count` random items from `items`, never `except`. */
export function pick<T>(items: readonly T[], count: number, except?: T): T[] {
  return shuffle(items.filter(item => item !== except)).slice(0, count)
}

export function StarRow({ stars, max = 3, size = 'sm' }: { stars: number; max?: number; size?: 'sm' | 'lg' }) {
  return (
    <span className={`star-row ${size === 'lg' ? 'is-lg' : ''}`} aria-label={`${stars} of ${max} stars`}>
      {Array.from({ length: max }, (_, i) => <span key={i} className={i < stars ? 'on' : ''}>★</span>)}
    </span>
  )
}

/** Best stars this device has for one game. */
export function useBest(id: string) {
  const progress = useProgress()
  return progress?.best[id] ?? 0
}

function Result({ id, title, right, total, stars, onAgain, onDone }: {
  id: string; title: string; right: number; total: number; stars: number; onAgain: () => void; onDone?: () => void
}) {
  const best = useBest(id)
  return (
    <div id={`game-${id}`} data-mobile-reveal tabIndex={-1} className="result" role="status">
      <StarRow stars={stars} size="lg" />
      <p className="text-lg font-semibold">{title}</p>
      <p className="muted">{right} of {total} right{best > stars ? ` · your best is ${best} stars` : ''}</p>
      <div className="flex flex-wrap justify-center gap-2 mt-2">
        <button className="btn btn-primary" onClick={onAgain}><RotateCcw size={16} /> Play again</button>
        {onDone && <button className="btn btn-secondary" onClick={onDone}>Back</button>}
      </div>
    </div>
  )
}

// ── Multiple-choice mini quiz ─────────────────────────────────

export type MiniQuestion = { prompt: React.ReactNode; options: string[]; answer: string; explain?: React.ReactNode; neOptions?: boolean }

/** A short multiple-choice round. `make` builds fresh questions each time, so replays differ. */
export function MiniQuiz({ id, kind = 'nepal', title, make, onDone }: {
  id: string; kind?: string; title: string; make: () => MiniQuestion[]; onDone?: () => void
}) {
  const reveal = useMobileReveal()
  const [round, setRound] = useState(0)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const questions = useMemo(() => make().map(q => ({ ...q, options: shuffle(q.options) })), [round])
  const [index, setIndex] = useState(0)
  const [chosen, setChosen] = useState<string | null>(null)
  const [right, setRight] = useState(0)
  const [done, setDone] = useState<number | null>(null)

  const q = questions[index]
  const choose = useCallback((option: string) => {
    if (chosen) return
    setChosen(option)
    reveal(`game-feedback-${id}`, { block: 'nearest' })
    if (option === q.answer) setRight(r => r + 1)
  }, [chosen, q, id, reveal])

  const next = useCallback(() => {
    if (!chosen) return
    if (index + 1 < questions.length) { setIndex(index + 1); setChosen(null); reveal(`game-${id}`, { focus: true }); return }
    const stars = starsFromScore(right, questions.length)
    setDone(stars)
    reveal(`game-${id}`, { focus: true })
    recordActivity({ id, kind, stars, title })
  }, [chosen, index, questions.length, right, id, kind, title, reveal])

  useEffect(() => {
    if (done !== null) return
    const onKey = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLInputElement) return
      const n = Number(event.key)
      if (n >= 1 && n <= q.options.length) choose(q.options[n - 1])
      if (event.key === 'Enter') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [q, choose, next, done])

  function again() { setRound(r => r + 1); setIndex(0); setChosen(null); setRight(0); setDone(null); reveal(`game-${id}`, { focus: true }) }

  if (done !== null) return <Result id={id} title={title} right={right} total={questions.length} stars={done} onAgain={again} onDone={onDone} />

  return (
    <div id={`game-${id}`} data-mobile-reveal tabIndex={-1} className="quiz-card">
      <div className="game-progress"><span style={{ width: `${(index / questions.length) * 100}%` }} /></div>
      <p className="text-xs muted">Question {index + 1} of {questions.length}</p>
      <div className="quiz-prompt">{q.prompt}</div>
      <div className="quiz-options">
        {q.options.map((option, i) => {
          const state = !chosen ? '' : option === q.answer ? 'is-right' : option === chosen ? 'is-wrong' : 'is-dim'
          return (
            <button key={option} className={`quiz-opt ${state}`} disabled={!!chosen} onClick={() => choose(option)}>
              <span className="quiz-key">{i + 1}</span>
              <span lang={q.neOptions ? 'ne' : undefined}>{option}</span>
            </button>
          )
        })}
      </div>
      {chosen && (
        <div id={`game-feedback-${id}`} data-mobile-reveal className={`quiz-feedback ${chosen === q.answer ? 'ok' : 'no'}`}>
          <div className="flex-1">
            <strong>{chosen === q.answer ? 'Correct!' : `It was: ${q.answer}`}</strong>
            {q.explain && <div className="text-sm mt-1">{q.explain}</div>}
          </div>
          <button className="btn btn-primary btn-sm" onClick={next} autoFocus>
            {index + 1 < questions.length ? 'Next' : 'See stars'} <ArrowRight size={15} />
          </button>
        </div>
      )}
    </div>
  )
}

// ── Matching pairs ────────────────────────────────────────────

export type Pair = { left: string; right: string; leftNe?: boolean; rightNe?: boolean }

/** Tap an item on the left, then its partner on the right. Fewer mistakes, more stars. */
export function MatchGame({ id, kind = 'nepal', title, make, leftLabel, rightLabel, onDone }: {
  id: string; kind?: string; title: string; make: () => Pair[]; leftLabel: string; rightLabel: string; onDone?: () => void
}) {
  const reveal = useMobileReveal()
  const [round, setRound] = useState(0)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const pairs = useMemo(() => make(), [round])
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const rights = useMemo(() => shuffle(pairs.map(p => p.right)), [pairs])
  const [selected, setSelected] = useState<number | null>(null)
  const [matched, setMatched] = useState<Set<number>>(new Set())
  const [wrong, setWrong] = useState<string | null>(null)
  const [mistakes, setMistakes] = useState(0)
  const [stars, setStars] = useState<number | null>(null)

  function tapRight(value: string) {
    if (selected === null) return
    if (pairs[selected].right === value) {
      const next = new Set(matched).add(selected)
      setMatched(next)
      setSelected(null)
      if (next.size === pairs.length) {
        const earned = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1
        setStars(earned)
        reveal(`game-${id}`, { focus: true })
        recordActivity({ id, kind, stars: earned, title })
      }
    } else {
      setMistakes(m => m + 1)
      setWrong(value)
      window.setTimeout(() => setWrong(null), 450)
    }
  }

  function again() { setRound(r => r + 1); setSelected(null); setMatched(new Set()); setMistakes(0); setStars(null); reveal(`game-${id}`, { focus: true }) }

  if (stars !== null) return <Result id={id} title={title} right={Math.max(0, pairs.length - mistakes)} total={pairs.length} stars={stars} onAgain={again} onDone={onDone} />

  const doneRights = new Set([...matched].map(i => pairs[i].right))
  return (
    <div id={`game-${id}`} data-mobile-reveal tabIndex={-1} className="quiz-card">
      <div className="flex items-center justify-between text-sm muted">
        <span>{matched.size} of {pairs.length} matched</span>
        <span>{mistakes} oops</span>
      </div>
      <div className="match">
        <div className="match-col">
          <p className="section-title">{leftLabel}</p>
          {pairs.map((p, i) => (
            <button key={p.left} lang={p.leftNe ? 'ne' : undefined}
              className={`match-item ${selected === i ? 'is-selected' : ''} ${matched.has(i) ? 'is-done' : ''}`}
              disabled={matched.has(i)} onClick={() => setSelected(i)}>
              {p.left}
            </button>
          ))}
        </div>
        <div className="match-col">
          <p className="section-title">{rightLabel}</p>
          {rights.map(value => {
            const pair = pairs.find(p => p.right === value)!
            return (
              <button key={value} lang={pair.rightNe ? 'ne' : undefined}
                className={`match-item ${doneRights.has(value) ? 'is-done' : ''} ${wrong === value ? 'is-wrong' : ''}`}
                disabled={doneRights.has(value) || selected === null} onClick={() => tapRight(value)}>
                {value}
              </button>
            )
          })}
        </div>
      </div>
      <p className="text-xs muted">{selected === null ? 'Tap something on the left first.' : 'Now tap its partner on the right.'}</p>
    </div>
  )
}

// ── Put in order ──────────────────────────────────────────────

/** Tap the items in the right order. A wrong tap shakes and counts as a mistake. */
export function OrderGame({ id, kind = 'nepal', title, items, ne = false, onDone }: {
  id: string; kind?: string; title: string; items: string[]; ne?: boolean; onDone?: () => void
}) {
  const reveal = useMobileReveal()
  const [round, setRound] = useState(0)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const shuffled = useMemo(() => shuffle(items.map((text, index) => ({ text, index }))), [round, items])
  const [placed, setPlaced] = useState(0)
  const [wrong, setWrong] = useState<number | null>(null)
  const [mistakes, setMistakes] = useState(0)
  const [stars, setStars] = useState<number | null>(null)

  function tap(index: number) {
    if (index === placed) {
      const next = placed + 1
      setPlaced(next)
      if (next === items.length) {
        const earned = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1
        setStars(earned)
        reveal(`game-${id}`, { focus: true })
        recordActivity({ id, kind, stars: earned, title })
      }
    } else {
      setMistakes(m => m + 1)
      setWrong(index)
      window.setTimeout(() => setWrong(null), 450)
    }
  }

  function again() { setRound(r => r + 1); setPlaced(0); setMistakes(0); setStars(null); reveal(`game-${id}`, { focus: true }) }

  if (stars !== null) return <Result id={id} title={title} right={Math.max(0, items.length - mistakes)} total={items.length} stars={stars} onAgain={again} onDone={onDone} />

  return (
    <div id={`game-${id}`} data-mobile-reveal tabIndex={-1} className="quiz-card">
      <ol className="order-done">
        {items.slice(0, placed).map((text, i) => <li key={i} lang={ne ? 'ne' : undefined}><span className="order-n">{i + 1}</span>{text}</li>)}
        {placed < items.length && <li className="order-next"><span className="order-n">{placed + 1}</span>Which comes next?</li>}
      </ol>
      <div className="grid gap-2">
        {shuffled.filter(item => item.index >= placed).map(item => (
          <button key={item.index} lang={ne ? 'ne' : undefined} className={`match-item text-left ${wrong === item.index ? 'is-wrong' : ''}`} onClick={() => tap(item.index)}>
            {item.text}
          </button>
        ))}
      </div>
      <p className="text-xs muted">{mistakes} oops</p>
    </div>
  )
}
