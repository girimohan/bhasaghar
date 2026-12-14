'use client'

import { useMobileReveal } from '@/lib/useMobileReveal'
import { MOBILE_LEARNING_QUERY } from '@/lib/mobileReveal'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { RotateCcw, ArrowRight, Keyboard as KeyboardIcon } from 'lucide-react'
import { LEVELS, hintFor, type Level } from '@/lib/typing/levels'
import { Keyboard, fingerHint } from './Keyboard'
import { recordActivity } from '@/lib/engage/progress'

const STORAGE_KEY = 'bhasaghar.typing.v1'

type Stars = Record<string, number>

function loadStars(): Stars {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') as Stars } catch { return {} }
}

function starsFor(accuracy: number) {
  if (accuracy >= 97) return 3
  if (accuracy >= 90) return 2
  return 1
}

const CHEERS = [
  { ne: 'स्याबास!', ro: 'Syabaas!', en: 'Well done!' },
  { ne: 'राम्रो!', ro: 'Ramro!', en: 'Nice!' },
  { ne: 'धेरै राम्रो!', ro: 'Dherai ramro!', en: 'Very good!' },
]

export function TypingTutor() {
  const reveal = useMobileReveal()
  const [levelId, setLevelId] = useState(LEVELS[0].id)
  const [passageIndex, setPassageIndex] = useState(0)
  const [typed, setTyped] = useState('')
  const [keystrokes, setKeystrokes] = useState(0)
  const [mistakes, setMistakes] = useState(0)
  const [startedAt, setStartedAt] = useState<number | null>(null)
  const [finishedAt, setFinishedAt] = useState<number | null>(null)
  const [now, setNow] = useState(0)
  const [focused, setFocused] = useState(false)
  const [stars, setStars] = useState<Stars>({})
  const inputRef = useRef<HTMLInputElement>(null)

  const level = LEVELS.find(l => l.id === levelId) as Level
  const passage = level.passages[passageIndex]
  const text = passage.text
  const finished = finishedAt !== null

  useEffect(() => setStars(loadStars()), [])

  const reset = useCallback(() => {
    setTyped(''); setKeystrokes(0); setMistakes(0); setStartedAt(null); setFinishedAt(null)
    if (!window.matchMedia(MOBILE_LEARNING_QUERY).matches || document.activeElement === inputRef.current) {
      inputRef.current?.focus({ preventScroll: true })
    }
  }, [])

  useEffect(() => { reset() }, [levelId, passageIndex, reset])

  // Tick the clock while a run is in progress.
  useEffect(() => {
    if (startedAt === null || finished) return
    const timer = setInterval(() => setNow(Date.now()), 250)
    return () => clearInterval(timer)
  }, [startedAt, finished])

  const elapsedMs = startedAt === null ? 0 : (finishedAt ?? Math.max(now, startedAt)) - startedAt
  const correctChars = useMemo(() => [...typed].filter((c, i) => c === text[i]).length, [typed, text])
  const minutes = elapsedMs / 60000
  const wpm = minutes > 0.02 ? Math.round(correctChars / 5 / minutes) : 0
  const accuracy = keystrokes ? Math.round(((keystrokes - mistakes) / keystrokes) * 100) : 100
  const progress = typed.length / text.length

  function typeChars(input: string) {
    if (finished || !input) return
    let next = typed
    let strokes = keystrokes
    let wrong = mistakes
    for (const char of input) {
      if (next.length >= text.length) break
      strokes += 1
      if (char !== text[next.length]) wrong += 1
      next += char
    }
    const time = Date.now()
    if (startedAt === null) { setStartedAt(time); setNow(time) }
    setTyped(next); setKeystrokes(strokes); setMistakes(wrong)
    if (next.length === text.length) {
      setFinishedAt(time)
      if (window.matchMedia(MOBILE_LEARNING_QUERY).matches) inputRef.current?.blur()
      reveal('typing-result', { focus: true })
      const earned = starsFor(Math.round(((strokes - wrong) / strokes) * 100))
      setStars(previous => {
        const updated = { ...previous, [passage.id]: Math.max(previous[passage.id] ?? 0, earned) }
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(updated)) } catch { /* storage unavailable */ }
        return updated
      })
      recordActivity({ id: `typing:${passage.id}`, kind: 'typing', stars: earned, title: 'Typing exercise done' })
    }
  }

  function goNext() {
    reveal('typing-window')
    if (passageIndex < level.passages.length - 1) { setPassageIndex(passageIndex + 1); return }
    const levelIndex = LEVELS.findIndex(l => l.id === level.id)
    if (levelIndex < LEVELS.length - 1) { setLevelId(LEVELS[levelIndex + 1].id); setPassageIndex(0) }
    else reset()
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Backspace') {
      event.preventDefault()
      if (!finished) setTyped(t => t.slice(0, -1))
    } else if (event.key === 'Enter') {
      event.preventDefault()
      if (finished) goNext()
    } else if (event.key === 'Escape') {
      event.preventDefault()
      reset()
    }
  }

  function onChange(event: React.ChangeEvent<HTMLInputElement>) {
    // The input stays empty: each change carries only the newly typed characters.
    const value = event.target.value
    event.target.value = ''
    typeChars(value)
  }

  // Word helper: the word under the cursor.
  const cursor = Math.min(typed.length, text.length - 1)
  const wordStart = text.lastIndexOf(' ', cursor - (text[cursor] === ' ' ? 1 : 0)) + 1
  const wordEnd = text.indexOf(' ', wordStart)
  const currentWord = text.slice(wordStart, wordEnd === -1 ? undefined : wordEnd)
  const hint = hintFor(currentWord)

  const earned = finished ? starsFor(accuracy) : 0
  const cheer = CHEERS[(passage.id.length + passageIndex) % CHEERS.length]
  const nextChar = finished ? undefined : text[typed.length]

  // Split into words so lines wrap between words, never inside one.
  const tokens = useMemo(() => {
    const parts: { start: number; chars: string }[] = []
    let start = 0
    for (const piece of text.split(/( )/)) {
      if (piece) parts.push({ start, chars: piece })
      start += piece.length
    }
    return parts
  }, [text])

  return (
    <div className="space-y-6">
      {/* Levels */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Typing levels">
        {LEVELS.map((l, index) => {
          const done = l.passages.filter(p => stars[p.id]).length
          return (
            <button
              key={l.id}
              role="tab"
              aria-selected={l.id === levelId}
              className={`chip ${l.id === levelId ? 'chip-active' : ''}`}
              onClick={() => { setLevelId(l.id); setPassageIndex(0); reveal('typing-window') }}
            >
              <span aria-hidden="true">{l.emoji}</span>
              <span>{index + 1}. {l.title}</span>
              <span className="chip-count">{done}/{l.passages.length}</span>
            </button>
          )
        })}
      </div>

      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm muted">{level.subtitle}</p>
          <p className="mt-1">{level.tip}</p>
        </div>
        <div className="flex flex-wrap gap-x-1.5 gap-y-5" aria-label="Exercises">
          {level.passages.map((p, index) => (
            <button
              key={p.id}
              className={`step ${index === passageIndex ? 'step-active' : ''}`}
              onClick={() => { setPassageIndex(index); reveal('typing-window') }}
              aria-label={`Exercise ${index + 1}${stars[p.id] ? `, ${stars[p.id]} stars` : ''}`}
              aria-current={index === passageIndex}
            >
              {index + 1}
              <span className="step-stars" aria-hidden="true">{'★'.repeat(stars[p.id] ?? 0)}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Walking elephant progress */}
      <div className="trail" aria-hidden="true">
        <div className="trail-fill" style={{ width: `${progress * 100}%` }} />
        <span className="trail-buddy" style={{ left: `${progress * 100}%` }}>🐘</span>
        <span className="trail-goal">🏁</span>
      </div>

      {/* Text window */}
      <div
        id="typing-window" data-mobile-reveal
        className={`type-window ${focused ? 'is-focused' : ''}`}
        onClick={() => inputRef.current?.focus()}
      >
        <input
          ref={inputRef}
          className="type-input"
          aria-label="Type the text shown"
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          defaultValue=""
          onChange={onChange}
          onKeyDown={onKeyDown}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
        <p className="type-text" aria-label={text}>
          {tokens.map(token => (
            <span key={token.start} className={token.chars === ' ' ? '' : 'type-word'}>
              {[...token.chars].map((char, offset) => {
                const i = token.start + offset
                let state = 'pending'
                if (i < typed.length) state = typed[i] === char ? 'right' : 'wrong'
                else if (i === typed.length && !finished) state = 'current'
                return (
                  <span key={i} className={`ch ch-${state} ${char === ' ' ? 'ch-space' : ''}`}>
                    {char}
                  </span>
                )
              })}
            </span>
          ))}
        </p>
        {!focused && !finished && (
          <div className="type-overlay">
            <KeyboardIcon size={18} /> Click here to start typing
          </div>
        )}
      </div>

      {/* Stats */}
      <dl className="stats">
        <div><dt>Speed</dt><dd>{wpm}<small> wpm</small></dd></div>
        <div><dt>Accuracy</dt><dd>{accuracy}<small>%</small></dd></div>
        <div><dt>Time</dt><dd>{Math.floor(elapsedMs / 1000)}<small>s</small></dd></div>
        <div><dt>Oops</dt><dd>{mistakes}</dd></div>
      </dl>

      {finished ? (
        <div id="typing-result" data-mobile-reveal tabIndex={-1} className="result animate-scaleIn" role="status">
          <div className="result-stars" aria-label={`${earned} of 3 stars`}>
            {[1, 2, 3].map(n => <span key={n} className={n <= earned ? 'on' : ''}>★</span>)}
          </div>
          <p className="text-2xl font-semibold"><span lang="ne">{cheer.ne}</span> <span className="muted text-base">{cheer.ro} {cheer.en}</span></p>
          <p className="muted">
            {wpm} words a minute with {accuracy}% accuracy.
            {earned < 3 && ' Go slowly and aim for fewer oops to earn three stars.'}
          </p>
          <div className="flex justify-center gap-2 pt-2">
            <button className="btn btn-secondary" onClick={() => { reset(); reveal('typing-window') }}><RotateCcw size={16} /> Try again</button>
            <button className="btn btn-primary" onClick={goNext}>Next <ArrowRight size={16} /></button>
          </div>
          <p className="text-xs muted">Press Enter for the next exercise</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-[1fr_auto] items-start">
          <div className="space-y-3">
            <Keyboard next={nextChar} />
            <p className="text-sm muted text-center" aria-live="polite">{fingerHint(nextChar)}</p>
          </div>
          <aside className="helper" aria-live="polite">
            <p className="text-xs uppercase tracking-wider muted">Word helper</p>
            {hint ? (
              <>
                <p lang="ne" className="text-3xl">{hint.ne}</p>
                <p className="font-semibold">{hint.ro}</p>
                <p className="muted text-sm">{hint.en}</p>
              </>
            ) : (
              <p className="muted text-sm">Nepali words show their meaning here.</p>
            )}
          </aside>
        </div>
      )}

      <p className="text-xs muted">
        Backspace fixes a mistake · Esc starts over · Your stars are saved on this device.
      </p>
    </div>
  )
}
