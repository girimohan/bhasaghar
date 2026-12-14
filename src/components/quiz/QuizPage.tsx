'use client'

import { useEffect, useState } from 'react'
import { Quiz } from './Quiz'
import { GK_LEVELS, GK_QUESTIONS, GK_TOPICS, QUESTIONS } from '@/lib/quiz'

type Bank = 'language' | 'gk'

const BANKS: { id: Bank; emoji: string; title: string; ne: string; detail: string; count: number }[] = [
  { id: 'language', emoji: 'अ', title: 'Language quiz', ne: 'भाषा', detail: 'Letters, words, phrases, sentences and reading in Nepali.', count: QUESTIONS.length },
  { id: 'gk', emoji: '🇳🇵', title: 'Nepal GK quiz', ne: 'सामान्य ज्ञान', detail: 'General knowledge about Nepal: places, nature, history, festivals and people.', count: GK_QUESTIONS.length },
]

/** The quiz area: choose the language quiz or the Nepal general-knowledge quiz. ?quiz=gk opens the GK quiz. */
export function QuizPage() {
  const [bank, setBank] = useState<Bank>('language')

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('quiz') === 'gk') setBank('gk')
  }, [])

  function choose(next: Bank) {
    setBank(next)
    const url = new URL(window.location.href)
    if (next === 'gk') url.searchParams.set('quiz', 'gk')
    else url.searchParams.delete('quiz')
    window.history.replaceState(null, '', url)
  }

  return (
    <div className="page">
      <header className="page-head">
        <p className="eyebrow" lang="ne">प्रश्नोत्तरी</p>
        <h1>Practice quiz</h1>
        <p className="muted">
          {bank === 'gk'
            ? `${GK_QUESTIONS.length} questions about Nepal in four levels, from the flag and favourite festivals for little ones to history and government for teens and adults.`
            : `${QUESTIONS.length} questions in four levels, from first letters for little ones to reading and grammar for teens and adults.`}
        </p>
      </header>

      <div className="grid gap-3 sm:grid-cols-2 mb-8" role="tablist" aria-label="Quiz">
        {BANKS.map(b => (
          <button key={b.id} role="tab" aria-selected={bank === b.id} className={`level-tile ${bank === b.id ? 'is-active' : ''}`} onClick={() => choose(b.id)}>
            <span className="flex items-center gap-2">
              <span className="text-2xl" aria-hidden="true" lang={b.id === 'language' ? 'ne' : undefined}>{b.emoji}</span>
              <strong>{b.title}</strong>
              <span className="text-sm muted" lang="ne">{b.ne}</span>
              <span className="ml-auto text-xs muted">{b.count} questions</span>
            </span>
            <span className="text-sm muted">{b.detail}</span>
          </button>
        ))}
      </div>

      {bank === 'gk'
        ? <Quiz key="gk" questions={GK_QUESTIONS} topics={GK_TOPICS} levels={GK_LEVELS} storageKey="bhasaghar.gk.v1" />
        : <Quiz key="language" />}
    </div>
  )
}
