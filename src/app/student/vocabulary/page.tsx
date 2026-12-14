'use client'

import { useMobileReveal } from '@/lib/useMobileReveal'

import { useState, useMemo } from 'react'
import { Pronunciation } from '@/components/Pronunciation'
import { Search, RotateCcw, Volume2, CheckCircle, X, ArrowRight, Filter } from 'lucide-react'

import { CATEGORIES, VOCAB_DATA, type Vocab } from '@/lib/content/vocabulary'

function FlashCard({ word, onKnow, onLearn }: { word: Vocab; onKnow: () => void; onLearn: () => void }) {
  const [flipped, setFlipped] = useState(false)

  return (
    <div className="flex flex-col items-center gap-6">
      {/* The flip card */}
      <div
        className={`vocab-flip-card w-full max-w-sm h-56 ${flipped ? 'flipped' : ''}`}
        onClick={() => setFlipped(!flipped)}
        style={{ cursor: 'pointer' }}
      >
        <div className="vocab-flip-inner">
          {/* Front — English */}
          <div className="vocab-flip-front shadow-card flex-col text-center">
            <div className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--color-text-muted)' }}>
              What is this in Nepali?
            </div>
            <div className="font-display text-4xl font-bold mb-2" style={{ color: 'var(--color-text)' }}>
              {word.en}
            </div>
            <div
              className="badge-pill badge-pill-brand text-xs capitalize"
              style={{ marginTop: 'auto' }}
            >
              {word.cat}
            </div>
            <div className="text-xs mt-3" style={{ color: 'var(--color-text-muted)' }}>
              Tap to reveal →
            </div>
          </div>
          {/* Back — Nepali */}
          <div className="vocab-flip-back flex-col text-center">
            <div className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'rgba(255,255,255,0.6)' }}>
              {word.en}
            </div>
            <div lang="ne" className="nepali-text text-6xl font-bold text-white mb-2">
              {word.ne}
            </div>
            <div className="font-mono text-xl text-white opacity-80 mb-2">/{word.ro}/</div>
            {word.note && (
              <div
                className="text-xs mt-2 px-3 py-2 rounded-xl"
                style={{ background: 'rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.85)' }}
              >
                💡 {word.note}
              </div>
            )}
            <Pronunciation text={word.ne} />
          </div>
        </div>
      </div>

      {flipped && (
        <div className="flex flex-wrap justify-center gap-3 animate-fadeIn">
          <button
            onClick={() => { setFlipped(false); onLearn() }}
            className="btn btn-danger flex-1 gap-2"
          >
            <X size={16} />
            Still learning
          </button>
          <button
            onClick={() => { setFlipped(false); onKnow() }}
            className="btn btn-primary flex-1 gap-2"
          >
            <CheckCircle size={16} />
            I know this!
          </button>
        </div>
      )}
    </div>
  )
}

export default function VocabularyPage() {
  const reveal = useMobileReveal()
  const [mode, setMode] = useState<'browse' | 'flashcard'>('browse')
  const [category, setCategory] = useState('all')
  const [search, setSearch] = useState('')
  const [cardIndex, setCardIndex] = useState(0)
  const [known, setKnown] = useState(new Set<string>())
  const [sessionScore, setSessionScore] = useState({ known: 0, learning: 0 })

  const filtered = useMemo(() => {
    let data = VOCAB_DATA
    if (category !== 'all') data = data.filter(v => v.cat === category)
    if (search) {
      const q = search.toLowerCase()
      data = data.filter(v =>
        v.ne.includes(search) ||
        v.ro.toLowerCase().includes(q) ||
        v.en.toLowerCase().includes(q)
      )
    }
    return data
  }, [category, search])

  const flashcardDeck = useMemo(() =>
    filtered.filter(v => !known.has(v.id)),
    [filtered, known]
  )

  const currentCard = flashcardDeck[cardIndex % Math.max(flashcardDeck.length, 1)]

  function handleKnow() {
    setKnown(prev => new Set([...prev, currentCard.id]))
    setSessionScore(s => ({ ...s, known: s.known + 1 }))
    setCardIndex(i => i + 1)
    reveal('vocab-activity')
  }
  function handleLearn() {
    setSessionScore(s => ({ ...s, learning: s.learning + 1 }))
    setCardIndex(i => i + 1)
    reveal('vocab-activity')
  }

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <div className="badge-pill badge-pill-brand inline-flex mb-2 text-xs">शब्दकोश</div>
        <h1 className="font-display text-3xl font-bold" style={{ color: 'var(--color-text)' }}>
          Vocabulary
        </h1>
        <p className="text-sm mt-1" style={{ color: 'var(--color-text-muted)' }}>
          {VOCAB_DATA.length} words · {known.size} learned this session · {VOCAB_DATA.length - known.size} remaining
        </p>
      </div>

      {/* Mode switcher */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex gap-1 p-1 rounded-xl" style={{ background: 'var(--color-border)' }}>
          {[
            { key: 'browse', label: '📋 Browse' },
            { key: 'flashcard', label: '🃏 Flashcards' },
          ].map(m => (
            <button
              key={m.key}
              onClick={() => { setMode(m.key as 'browse' | 'flashcard'); reveal('vocab-activity') }}
              className="px-4 py-2 rounded-lg text-sm font-semibold transition-all"
              style={{
                background: mode === m.key ? 'white' : 'transparent',
                color: mode === m.key ? 'var(--color-text)' : 'var(--color-text-muted)',
                boxShadow: mode === m.key ? 'var(--shadow-sm)' : 'none',
              }}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* Category filter */}
        <div className="flex items-center gap-2 flex-wrap">
          <Filter size={14} style={{ color: 'var(--color-text-muted)' }} />
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => { setCategory(cat); setCardIndex(0); reveal('vocab-activity', { block: 'nearest' }) }}
              className="badge-pill text-xs capitalize transition-all"
              style={{
                background: category === cat ? 'var(--color-brand)' : 'var(--color-card)',
                color: category === cat ? 'white' : 'var(--color-text-muted)',
                border: `1.5px solid ${category === cat ? 'var(--color-brand)' : 'var(--color-border)'}`,
                cursor: 'pointer',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {mode === 'browse' ? (
        <div id="vocab-activity" data-mobile-reveal className="space-y-6">
          {/* Search */}
          <div className="relative max-w-sm">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--color-text-muted)' }} />
            <input
              type="text"
              className="input pl-9 py-2.5 text-sm"
              placeholder="Search words..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          {/* Word grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 stagger-children">
            {filtered.map(word => {
              const isKnown = known.has(word.id)
              return (
                <div
                  key={word.id}
                  className="card p-4 cursor-pointer group"
                  style={{
                    borderLeft: `3px solid ${isKnown ? 'var(--color-brand)' : 'var(--color-border)'}`,
                  }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div lang="ne" className="nepali-text text-3xl font-bold" style={{ color: 'var(--color-text)' }}>
                        {word.ne}
                      </div>
                      <div className="font-mono text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
                        /{word.ro}/
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1.5">
                      <span className="font-semibold text-sm" style={{ color: 'var(--color-text)' }}>
                        {word.en}
                      </span>
                      {isKnown && (
                        <div className="flex items-center gap-1 text-xs" style={{ color: 'var(--color-brand)' }}>
                          <CheckCircle size={12} />
                          learned
                        </div>
                      )}
                    </div>
                  </div>
                  {word.note && (
                    <div
                      className="mt-3 pt-3 text-xs leading-relaxed border-t"
                      style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-muted)' }}
                    >
                      💡 {word.note}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <div className="text-4xl mb-3">📚</div>
              <p style={{ color: 'var(--color-text-muted)' }}>No words found</p>
            </div>
          )}
        </div>
      ) : (
        /* Flashcard mode */
        <div id="vocab-activity" data-mobile-reveal className="max-w-md mx-auto">
          {flashcardDeck.length === 0 ? (
            <div className="card p-10 text-center">
              <div className="text-5xl mb-4">🎉</div>
              <h3 className="font-display text-2xl font-bold mb-2" style={{ color: 'var(--color-text)' }}>
                All done!
              </h3>
              <p className="mb-6" style={{ color: 'var(--color-text-muted)' }}>
                You have learned all {filtered.length} words in this category.
              </p>
              <button
                onClick={() => { setKnown(new Set()); setCardIndex(0); setSessionScore({ known: 0, learning: 0 }); reveal('vocab-activity') }}
                className="btn btn-secondary gap-2"
              >
                <RotateCcw size={16} />
                Reset and Practice Again
              </button>
            </div>
          ) : (
            <>
              {/* Session progress */}
              <div className="flex items-center justify-between mb-4">
                <div className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                  Card {Math.min(cardIndex + 1, flashcardDeck.length)} of {flashcardDeck.length}
                </div>
                <div className="flex gap-3 text-sm font-semibold">
                  <span style={{ color: '#22c55e' }}>✓ {sessionScore.known}</span>
                  <span style={{ color: '#ef4444' }}>✗ {sessionScore.learning}</span>
                </div>
              </div>
              <div className="progress-bar mb-6">
                <div
                  className="progress-bar-fill"
                  style={{ width: `${((cardIndex % flashcardDeck.length) / flashcardDeck.length) * 100}%` }}
                />
              </div>

              <FlashCard
                word={currentCard}
                onKnow={handleKnow}
                onLearn={handleLearn}
              />

              <p className="text-center text-xs mt-4" style={{ color: 'var(--color-text-muted)' }}>
                Tap the card to reveal the Nepali word, then rate yourself honestly.
              </p>
            </>
          )}
        </div>
      )}
    </div>
  )
}
