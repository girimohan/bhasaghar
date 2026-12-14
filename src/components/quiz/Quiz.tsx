'use client'

import { useMobileReveal } from '@/lib/useMobileReveal'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, RotateCcw, X } from 'lucide-react'
import {
  QUESTIONS, QUIZ_LEVELS, QUIZ_TOPICS,
  type AnyTopicId, type LevelId, type Question, type QuizLevel, type QuizTopic,
} from '@/lib/quiz'
import { NeText } from './NeText'
import { recordActivity } from '@/lib/engage/progress'

const STORAGE_KEY = 'bhasaghar.quiz.v1'
const SESSION_SIZE = 10

/** What this device remembers: the last level, each question's latest result, and best stars per set. */
type Saved = { level?: LevelId; results: Record<string, 0 | 1>; stars: Record<string, number> }

function load(key: string): Saved {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? '{}') as Partial<Saved>
    return { level: saved.level, results: saved.results ?? {}, stars: saved.stars ?? {} }
  } catch {
    return { results: {}, stars: {} }
  }
}

function store(key: string, saved: Saved) {
  try { localStorage.setItem(key, JSON.stringify(saved)) } catch { /* storage unavailable */ }
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function starsFor(percent: number) {
  if (percent >= 90) return 3
  if (percent >= 70) return 2
  return 1
}

type Topic = AnyTopicId | 'all'
type Mode = 'practice' | 'mistakes'

/** A question as shown in this session: options and tiles already shuffled. */
type Item = { question: Question; options: string[]; tiles: { key: number; word: string }[] }

type Answer = { given: string; correct: boolean }

function prepare(question: Question): Item {
  if (question.type === 'choice') return { question, options: shuffle(question.options), tiles: [] }
  let tiles = shuffle(question.words.map((word, key) => ({ key, word })))
  // Never start an ordering question already solved.
  if (tiles.every((tile, i) => tile.word === question.words[i])) tiles = [...tiles.slice(1), tiles[0]]
  return { question, options: [], tiles }
}

const rightAnswer = (question: Question) => question.type === 'choice' ? question.options[0] : question.words.join(' ')

const CHEERS = [
  { ne: 'स्याबास!', en: 'Well done!' },
  { ne: 'राम्रो!', en: 'Nice!' },
  { ne: 'धेरै राम्रो!', en: 'Very good!' },
]

/** Which bank to play. Defaults to the language quiz; the GK quiz passes its own questions, topics and storage key. */
export type QuizProps = { questions?: Question[]; topics?: QuizTopic[]; levels?: QuizLevel[]; storageKey?: string }

export function Quiz({ questions = QUESTIONS, topics: topicList = QUIZ_TOPICS, levels = QUIZ_LEVELS, storageKey = STORAGE_KEY }: QuizProps = {}) {
  const reveal = useMobileReveal()
  const [saved, setSaved] = useState<Saved>({ results: {}, stars: {} })
  const [levelId, setLevelId] = useState<LevelId>('primary')
  const [topic, setTopic] = useState<Topic>('all')
  const [mode, setMode] = useState<Mode>('practice')
  const [phase, setPhase] = useState<'pick' | 'run' | 'done'>('pick')
  const [items, setItems] = useState<Item[]>([])
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Answer[]>([])
  const [placed, setPlaced] = useState<number[]>([])

  useEffect(() => {
    const data = load(storageKey)
    setSaved(data)
    if (data.level) setLevelId(data.level)
  }, [storageKey])

  const level = levels.find(l => l.id === levelId)!
  const levelQuestions = useMemo(() => questions.filter(q => q.level === levelId), [questions, levelId])
  const pool = useMemo(() => levelQuestions.filter(q => topic === 'all' || q.topic === topic), [levelQuestions, topic])
  const mistakes = pool.filter(q => saved.results[q.id] === 0)
  const setKey = `${levelId}:${topic}`

  function chooseLevel(id: LevelId) {
    setLevelId(id)
    setTopic('all')
    const next = { ...saved, level: id }
    setSaved(next)
    store(storageKey, next)
    reveal('quiz-topics', { block: 'nearest' })
  }

  function start(nextMode: Mode) {
    const source = nextMode === 'mistakes' ? mistakes : pool
    // Unseen questions first, then ones answered wrongly, then ones already right.
    const rank = (q: Question) => saved.results[q.id] === undefined ? 0 : saved.results[q.id] === 0 ? 1 : 2
    const ordered = shuffle(source).sort((a, b) => rank(a) - rank(b))
    setMode(nextMode)
    setItems(shuffle(ordered.slice(0, SESSION_SIZE)).map(prepare))
    setIndex(0); setAnswers([]); setPlaced([])
    setPhase('run')
    reveal('quiz-question', { focus: true })
  }

  const item = items[index] as Item | undefined
  const answer = answers[index] as Answer | undefined
  const score = answers.filter(a => a.correct).length
  let streak = 0
  let bestStreak = 0
  for (const a of answers) {
    streak = a.correct ? streak + 1 : 0
    bestStreak = Math.max(bestStreak, streak)
  }

  const submit = useCallback((given: string) => {
    if (!item || answers[index]) return
    const correct = given === rightAnswer(item.question)
    setAnswers(previous => [...previous, { given, correct }])
    reveal('quiz-feedback', { block: 'nearest' })
    setSaved(previous => {
      const next = { ...previous, results: { ...previous.results, [item.question.id]: correct ? 1 as const : 0 as const } }
      store(storageKey, next)
      return next
    })
  }, [item, answers, index, storageKey, reveal])

  const next = useCallback(() => {
    if (!answers[index]) return
    if (index < items.length - 1) { setIndex(index + 1); setPlaced([]); reveal('quiz-question', { focus: true }); return }
    const percent = Math.round((answers.filter(a => a.correct).length / items.length) * 100)
    if (mode === 'practice') {
      setSaved(previous => {
        const updated = { ...previous, stars: { ...previous.stars, [setKey]: Math.max(previous.stars[setKey] ?? 0, starsFor(percent)) } }
        store(storageKey, updated)
        return updated
      })
    }
    setPhase('done')
    reveal('quiz-result', { focus: true })
  }, [answers, index, items.length, mode, setKey, storageKey, reveal])

  // A finished round counts towards the daily streak, stars and badges.
  // GK question ids start with "gk-", which keeps the two quizzes' stars apart.
  useEffect(() => {
    if (phase !== 'done' || items.length === 0) return
    const percent = Math.round((answers.filter(a => a.correct).length / items.length) * 100)
    const bank = items[0].question.id.startsWith('gk-') ? 'gk' : 'language'
    recordActivity({ id: `quiz:${bank}:${mode}:${setKey}`, kind: 'quiz', stars: starsFor(percent), title: mode === 'mistakes' ? 'Mistakes practised' : 'Quiz round finished' })
  }, [phase, answers, items, mode, setKey])

  // Keyboard: 1–4 answers, Enter checks or moves on, Backspace takes back a tile.
  useEffect(() => {
    if (phase !== 'run' || !item) return
    function onKey(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      if (event.key === 'Enter') {
        event.preventDefault()
        if (answers[index]) next()
        else if (item!.question.type === 'order' && placed.length === item!.tiles.length) {
          submit(placed.map(key => item!.tiles.find(t => t.key === key)!.word).join(' '))
        }
        return
      }
      if (answers[index]) return
      const number = Number(event.key)
      if (item!.question.type === 'choice' && number >= 1 && number <= item!.options.length) submit(item!.options[number - 1])
      if (item!.question.type === 'order') {
        const free = item!.tiles.filter(t => !placed.includes(t.key))
        if (number >= 1 && number <= free.length) setPlaced(p => [...p, free[number - 1].key])
        if (event.key === 'Backspace') setPlaced(p => p.slice(0, -1))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [phase, item, answers, index, placed, next, submit])

  function changeSet() { setPhase('pick'); reveal('quiz-picker', { focus: true }) }

  // ── Pick a level and a topic ──────────────────────────────
  if (phase === 'pick') {
    const topics = topicList.filter(t => levelQuestions.some(q => q.topic === t.id))
    const mastered = (qs: Question[]) => qs.filter(q => saved.results[q.id] === 1).length
    return (
      <div id="quiz-picker" data-mobile-reveal tabIndex={-1} className="space-y-8">
        <section className="space-y-3">
          <h2 className="section-title">Who is playing?</h2>
          <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Level">
            {levels.map(l => {
              const qs = questions.filter(q => q.level === l.id)
              const done = mastered(qs)
              const active = l.id === levelId
              return (
                <button key={l.id} role="radio" aria-checked={active} className={`level-tile ${active ? 'is-active' : ''}`} onClick={() => chooseLevel(l.id)}>
                  <span className="flex items-center gap-2">
                    <span className="text-2xl" aria-hidden="true">{l.emoji}</span>
                    <strong>{l.title}</strong>
                    <span className="ml-auto text-xs muted">{l.ages}</span>
                  </span>
                  <span className="text-sm muted">{l.grades} · {l.detail}</span>
                  <span className="level-bar" aria-hidden="true"><span style={{ width: `${(done / qs.length) * 100}%` }} /></span>
                  <span className="text-xs muted">{done} of {qs.length} questions mastered</span>
                </button>
              )
            })}
          </div>
        </section>

        <section id="quiz-topics" data-mobile-reveal className="space-y-3">
          <h2 className="section-title">Topic</h2>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Topic">
            {[{ id: 'all' as Topic, emoji: '🎲', title: 'Mixed' }, ...topics].map(t => {
              const qs = t.id === 'all' ? levelQuestions : levelQuestions.filter(q => q.topic === t.id)
              const stars = saved.stars[`${levelId}:${t.id}`] ?? 0
              return (
                <button key={t.id} role="tab" aria-selected={topic === t.id} className={`chip ${topic === t.id ? 'chip-active' : ''}`} onClick={() => { setTopic(t.id); reveal('quiz-start', { block: 'nearest' }) }}>
                  <span aria-hidden="true" lang="ne">{t.emoji}</span>
                  <span>{t.title}</span>
                  <span className="chip-count">{mastered(qs)}/{qs.length}</span>
                  {stars > 0 && <span className="chip-stars" aria-label={`best ${stars} stars`}>{'★'.repeat(stars)}</span>}
                </button>
              )
            })}
          </div>
        </section>

        <div id="quiz-start" data-mobile-reveal className="flex flex-wrap items-center gap-3">
          <button className="btn btn-primary" onClick={() => start('practice')}>
            Start {Math.min(SESSION_SIZE, pool.length)} questions <ArrowRight size={16} />
          </button>
          {mistakes.length > 0 && (
            <button className="btn btn-secondary" onClick={() => start('mistakes')}>
              <RotateCcw size={16} /> Practise my mistakes ({mistakes.length})
            </button>
          )}
          <span className="text-sm muted">{level.emoji} {level.title} · {pool.length} questions in this set</span>
        </div>

        <p className="text-xs muted">
          New questions come first, then ones you missed. Progress is saved on this device.{' '}
          {Object.keys(saved.results).length > 0 && (
            <button className="underline" onClick={() => { if (window.confirm('Clear all quiz progress on this device?')) { const cleared = { level: levelId, results: {}, stars: {} }; setSaved(cleared); store(storageKey, cleared) } }}>
              Reset progress
            </button>
          )}
        </p>
      </div>
    )
  }

  // ── Results ──────────────────────────────────────────────
  if (phase === 'done') {
    const percent = Math.round((score / items.length) * 100)
    const earned = starsFor(percent)
    const cheer = CHEERS[score % CHEERS.length]
    const missed = items.filter((_, i) => !answers[i]?.correct)
    return (
      <div className="space-y-6">
        <div id="quiz-result" data-mobile-reveal tabIndex={-1} className="result animate-scaleIn" role="status">
          <div className="result-stars" aria-label={`${earned} of 3 stars`}>
            {[1, 2, 3].map(n => <span key={n} className={n <= earned ? 'on' : ''}>★</span>)}
          </div>
          <p className="text-2xl font-semibold">
            {earned >= 2 ? <><span lang="ne">{cheer.ne}</span> <span className="muted text-base">{cheer.en}</span></> : <>Keep going! <span lang="ne">अझै अभ्यास गरौँ।</span></>}
          </p>
          <p className="muted">{score} of {items.length} right ({percent}%). Best streak: {bestStreak}.</p>
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            <button className="btn btn-secondary" onClick={changeSet}><ArrowLeft size={16} /> Change set</button>
            {missed.length > 0 && <button className="btn btn-secondary" onClick={() => start('mistakes')}><RotateCcw size={16} /> Practise mistakes</button>}
            <button className="btn btn-primary" onClick={() => start('practice')}>Next {SESSION_SIZE} <ArrowRight size={16} /></button>
          </div>
        </div>

        {missed.length > 0 && (
          <section className="space-y-3">
            <h2 className="section-title">To review</h2>
            <div className="list">
              {missed.map(({ question }) => (
                <div key={question.id} className="list-row items-start">
                  <X size={16} className="mt-1 flex-none" style={{ color: '#C0262D' }} />
                  <div className="space-y-1">
                    <p className="font-medium"><NeText text={question.prompt} /></p>
                    <p className="text-sm">Answer: <strong><NeText text={rightAnswer(question)} /></strong></p>
                    {question.explain && <p className="text-sm muted"><NeText text={question.explain} /></p>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    )
  }

  // ── A question ───────────────────────────────────────────
  if (!item) return null
  const { question } = item
  const progress = (index + (answer ? 1 : 0)) / items.length
  const big = levelId === 'little'
  const freeTiles = item.tiles.filter(t => !placed.includes(t.key))
  const placedWords = placed.map(key => item.tiles.find(t => t.key === key)!.word)

  return (
    <div id="quiz-question" data-mobile-reveal tabIndex={-1} aria-label={`Question ${index + 1} of ${items.length}`} className={`space-y-5 ${big ? 'quiz-big' : ''}`}>
      <div className="flex flex-wrap items-center gap-2">
        <span className="chip"><span aria-hidden="true">{level.emoji}</span> {level.title}</span>
        <span className="chip">{mode === 'mistakes' ? 'Mistakes' : topic === 'all' ? 'Mixed' : topicList.find(t => t.id === topic)?.title}</span>
        <button className="btn btn-ghost btn-sm ml-auto" onClick={changeSet}><X size={16} /> Stop</button>
      </div>

      <div className="trail" aria-hidden="true">
        <div className="trail-fill" style={{ width: `${progress * 100}%` }} />
        <span className="trail-buddy" style={{ left: `${progress * 100}%` }}>🐘</span>
        <span className="trail-goal">🏁</span>
      </div>

      <div className="quiz-card" key={question.id}>
        {question.show && <p className="quiz-show"><NeText text={question.show} /></p>}
        {question.passage && <blockquote className="quiz-passage" lang="ne">{question.passage}</blockquote>}
        <h2 className="quiz-prompt"><NeText text={question.prompt} /></h2>

        {question.type === 'choice' ? (
          <div className={`quiz-options ${item.options.length > 3 ? 'sm:grid-cols-2' : ''}`}>
            {item.options.map((option, i) => {
              const isRight = option === question.options[0]
              const state = !answer ? '' : isRight ? 'is-right' : option === answer.given ? 'is-wrong' : 'is-dim'
              return (
                <button key={option} className={`quiz-opt ${state}`} disabled={!!answer} onClick={() => submit(option)}>
                  <span className="quiz-key" aria-hidden="true">{i + 1}</span>
                  <span className="flex-1"><NeText text={option} /></span>
                  {answer && isRight && <Check size={18} />}
                  {state === 'is-wrong' && <X size={18} />}
                </button>
              )
            })}
          </div>
        ) : (
          <div className="space-y-3">
            <div className={`quiz-line ${answer ? (answer.correct ? 'is-right' : 'is-wrong') : ''}`} aria-label="Your sentence">
              {placedWords.length === 0 && <span className="muted text-sm">Tap the words in order</span>}
              {placed.map((key, i) => (
                <button key={key} className="quiz-tile" lang="ne" disabled={!!answer} onClick={() => setPlaced(p => p.filter(k => k !== key))}>
                  {placedWords[i]}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {freeTiles.map((tile, i) => (
                <button key={tile.key} className="quiz-tile" disabled={!!answer} onClick={() => setPlaced(p => [...p, tile.key])}>
                  <span className="quiz-key" aria-hidden="true">{i + 1}</span>
                  <span lang="ne">{tile.word}</span>
                </button>
              ))}
            </div>
            {!answer && (
              <button className="btn btn-primary" disabled={placed.length !== item.tiles.length} onClick={() => submit(placedWords.join(' '))}>
                Check <Check size={16} />
              </button>
            )}
          </div>
        )}
      </div>

      {answer && (
        <div id="quiz-feedback" data-mobile-reveal className={`quiz-feedback animate-fadeIn ${answer.correct ? 'ok' : 'no'}`} role="status">
          <div className="flex-1 space-y-1">
            <p className="font-semibold">
              {answer.correct
                ? <><span lang="ne">{CHEERS[index % CHEERS.length].ne}</span> {CHEERS[index % CHEERS.length].en}</>
                : <>Not quite. The answer is <NeText text={rightAnswer(question)} />.</>}
            </p>
            {question.explain && <p className="text-sm"><NeText text={question.explain} /></p>}
          </div>
          <button className="btn btn-primary" onClick={next} autoFocus>
            {index < items.length - 1 ? 'Next' : 'See results'} <ArrowRight size={16} />
          </button>
        </div>
      )}

      <dl className="stats">
        <div><dt>Score</dt><dd>{score}<small>/{items.length}</small></dd></div>
        <div><dt>Streak</dt><dd>{streak}{streak >= 3 && <small> 🔥</small>}</dd></div>
        <div><dt>Question</dt><dd>{index + 1}<small>/{items.length}</small></dd></div>
        <div><dt>Accuracy</dt><dd>{answers.length ? Math.round((score / answers.length) * 100) : 100}<small>%</small></dd></div>
      </dl>

      <p className="text-xs muted">
        {question.type === 'choice'
          ? `Press 1–${item.options.length} to answer`
          : 'Press a word’s number to place it · Backspace takes the last word back · Enter checks'}
        {' · Enter for the next question · Your progress is saved on this device.'}
      </p>
    </div>
  )
}
