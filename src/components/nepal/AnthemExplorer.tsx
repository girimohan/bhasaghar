'use client'

import { useMobileReveal } from '@/lib/useMobileReveal'

import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Eye, EyeOff, Pause, Play, RotateCcw } from 'lucide-react'
import { Pronunciation } from '@/components/Pronunciation'
import { ANTHEM, ANTHEM_FACTS, ANTHEM_TIPS } from '@/lib/nepal/anthem'
import { recordActivity } from '@/lib/engage/progress'
import { MiniQuiz, OrderGame, pick } from './games'

type Tab = 'learn' | 'along' | 'order' | 'missing'

export function AnthemExplorer() {
  const reveal = useMobileReveal()
  const [tab, setTab] = useState<Tab>('learn')
  function chooseTab(next: Tab) { setTab(next); reveal('nepal-anthem-activity', { focus: true }) }
  return (
    <div className="space-y-5">
      <dl className="facts">
        {ANTHEM_FACTS.map(f => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
      </dl>
      <div className="tabs" role="tablist">
        {([['learn', '📖 Line by line'], ['along', '🎤 Read along'], ['order', '🔢 Put in order'], ['missing', '🧩 Missing word']] as const).map(([id, label]) => (
          <button key={id} role="tab" aria-selected={tab === id} className={`chip ${tab === id ? 'chip-active' : ''}`} onClick={() => chooseTab(id)}>{label}</button>
        ))}
      </div>
      <div id="nepal-anthem-activity" data-mobile-reveal tabIndex={-1} role="tabpanel">
      {tab === 'learn' && <LineByLine />}
      {tab === 'along' && <ReadAlong />}
      {tab === 'order' && (
        <div className="space-y-3">
          <p className="muted">Tap the eight lines in the order they are sung.</p>
          <OrderGame id="nepal:anthem:order" title="Anthem lines in order" items={ANTHEM.map(l => l.ne)} ne onDone={() => chooseTab('learn')} />
        </div>
      )}
      {tab === 'missing' && (
        <MiniQuiz
          id="nepal:anthem:missing" title="Missing words found" onDone={() => chooseTab('learn')}
          make={() => pick(ANTHEM, 6).map(line => {
            const inLine = line.words.filter(([w]) => line.ne.includes(w))
            const [word] = inLine[Math.floor(Math.random() * inLine.length)]
            const others = ANTHEM.flatMap(l => l.words.map(([w]) => w)).filter(w => w !== word && !line.ne.includes(w))
            return {
              prompt: <span lang="ne" className="quiz-passage block">{line.ne.replace(word, '_____')}</span>,
              options: [word, ...pick(others, 3)],
              answer: word,
              neOptions: true,
              explain: <>“{line.en}”</>,
            }
          })}
        />
      )}
      </div>
      <ul className="tips">
        {ANTHEM_TIPS.map(tip => <li key={tip}>{tip}</li>)}
      </ul>
    </div>
  )
}

function LineByLine() {
  const reveal = useMobileReveal()
  const [index, setIndex] = useState(0)
  const [showRoman, setShowRoman] = useState(true)
  const [showMeaning, setShowMeaning] = useState(false)
  const [hide, setHide] = useState(false)
  const [revealed, setRevealed] = useState<Set<number>>(new Set())
  const [seen, setSeen] = useState<Set<number>>(new Set([0]))
  const line = ANTHEM[index]

  function go(to: number) {
    setIndex(to)
    reveal('anthem-line-card', { block: 'nearest' })
    setRevealed(new Set())
    const next = new Set(seen).add(to)
    setSeen(next)
    if (next.size === ANTHEM.length && seen.size < ANTHEM.length) {
      recordActivity({ id: 'nepal:anthem:lines', kind: 'nepal', stars: 1, maxStars: 1, title: 'You read every line of the anthem' })
    }
  }

  const words = line.ne.split(' ')
  return (
    <div className="space-y-4">
      <div className="line-dots" aria-label="Lines">
        {ANTHEM.map((_, i) => (
          <button key={i} aria-label={`Line ${i + 1}`} aria-current={i === index} className={`${i === index ? 'is-active' : ''} ${seen.has(i) ? 'is-seen' : ''}`} onClick={() => go(i)}>{i + 1}</button>
        ))}
      </div>
      <article id="anthem-line-card" data-mobile-reveal className="anthem-card" key={index}>
        <p className="text-xs muted">Line {index + 1} of {ANTHEM.length}</p>
        <p className="anthem-line" lang="ne">
          {words.map((w, i) => {
            const hidden = hide && i % 2 === 1 && !revealed.has(i)
            return (
              <span key={i}>
                {hidden
                  ? <button className="blank" onClick={() => setRevealed(new Set(revealed).add(i))} aria-label="Reveal word">{'＿'.repeat(Math.max(2, Math.min(4, w.length / 2)))}</button>
                  : <span className={hide && i % 2 === 1 ? 'is-revealed' : ''}>{w}</span>}
                {i < words.length - 1 ? ' ' : ''}
              </span>
            )
          })}
        </p>
        {showRoman && <p className="anthem-ro">{line.ro}</p>}
        {showMeaning && <p className="anthem-en">“{line.en}”</p>}
        <div className="flex flex-wrap items-center gap-2">
          <Pronunciation text={line.ne} />
          <button className="chip" onClick={() => setShowRoman(v => !v)}>{showRoman ? <EyeOff size={14} /> : <Eye size={14} />} Roman letters</button>
          <button className="chip" onClick={() => setShowMeaning(v => !v)}>{showMeaning ? <EyeOff size={14} /> : <Eye size={14} />} Meaning</button>
          <button className={`chip ${hide ? 'chip-active' : ''}`} onClick={() => { setHide(v => !v); setRevealed(new Set()) }}>🙈 Hide words to practise</button>
        </div>
        <div className="glossary">
          {line.words.map(([ne, en]) => <span key={ne}><b lang="ne">{ne}</b> {en}</span>)}
        </div>
      </article>
      <div className="flex justify-between">
        <button className="btn btn-secondary" disabled={index === 0} onClick={() => go(index - 1)}><ArrowLeft size={16} /> Back</button>
        <button className="btn btn-primary" disabled={index === ANTHEM.length - 1} onClick={() => go(index + 1)}>Next line <ArrowRight size={16} /></button>
      </div>
    </div>
  )
}

const PACES = [{ id: 'slow', label: '🐢 Slow', ms: 1000 }, { id: 'steady', label: '🚶 Steady', ms: 700 }, { id: 'quick', label: '🐇 Quick', ms: 480 }]
const WORDS = ANTHEM.map(l => l.ne.split(' '))
const TOTAL = WORDS.reduce((n, w) => n + w.length, 0)

/** Highlights the anthem word by word at a chosen pace, like karaoke, so learners can read or sing along. */
function ReadAlong() {
  const [pace, setPace] = useState(PACES[0])
  const [position, setPosition] = useState(-1)
  const [playing, setPlaying] = useState(false)
  const [meaning, setMeaning] = useState(true)
  const lineRefs = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    if (!playing) return
    if (position >= TOTAL) {
      setPlaying(false)
      recordActivity({ id: 'nepal:anthem:along', kind: 'nepal', stars: 1, maxStars: 1, title: 'You read along with the anthem' })
      return
    }
    const timer = window.setTimeout(() => setPosition(p => p + 1), position < 0 ? 300 : pace.ms)
    return () => window.clearTimeout(timer)
  }, [playing, position, pace])

  let count = 0
  const lineStarts = WORDS.map(words => { const start = count; count += words.length; return start })
  const currentLine = position < 0 ? -1 : lineStarts.filter(start => position >= start).length - 1
  useEffect(() => {
    if (playing && currentLine >= 0) lineRefs.current[currentLine]?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [currentLine, playing])

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <button className="btn btn-primary" onClick={() => { if (position >= TOTAL) setPosition(-1); setPlaying(p => !p) }}>
          {playing ? <><Pause size={16} /> Pause</> : <><Play size={16} /> {position < 0 || position >= TOTAL ? 'Start' : 'Continue'}</>}
        </button>
        <button className="btn btn-ghost" onClick={() => { setPlaying(false); setPosition(-1) }}><RotateCcw size={16} /> Restart</button>
        <span className="flex gap-1 ml-auto">
          {PACES.map(p => <button key={p.id} className={`chip ${pace.id === p.id ? 'chip-active' : ''}`} onClick={() => setPace(p)}>{p.label}</button>)}
        </span>
        <button className="chip" onClick={() => setMeaning(m => !m)}>{meaning ? <EyeOff size={14} /> : <Eye size={14} />} Meaning</button>
      </div>
      <div className="game-progress"><span style={{ width: `${Math.max(0, Math.min(1, position / TOTAL)) * 100}%` }} /></div>
      <ol className="along">
        {WORDS.map((words, li) => (
          <li key={li} ref={el => { lineRefs.current[li] = el }} className={li === currentLine ? 'is-current' : ''}>
            <p lang="ne" className="along-ne">
              {words.map((w, wi) => {
                const at = lineStarts[li] + wi
                return <span key={wi} className={at < position ? 'is-read' : at === position ? 'is-now' : ''}>{w}{wi < words.length - 1 ? ' ' : ''}</span>
              })}
            </p>
            <p className="along-ro">{ANTHEM[li].ro}</p>
            {meaning && <p className="along-en">{ANTHEM[li].en}</p>}
          </li>
        ))}
      </ol>
      <p className="text-xs muted">Tip: play the official recording on a speaker and follow the words here. Start slow, then speed up as you learn the words.</p>
    </div>
  )
}
