'use client'

import { useState, useMemo } from 'react'
import { Pronunciation } from '@/components/Pronunciation'
import { Search, RotateCcw, Volume2, CheckCircle, X, ArrowRight, Filter } from 'lucide-react'

const CATEGORIES = ['all', 'family', 'greetings', 'food', 'colors', 'numbers', 'animals', 'body', 'nature', 'school', 'home']

const VOCAB_DATA = [
  // Family
  { id:'1', ne:'आमा',    ro:'aama',    en:'mother',          cat:'family',    level:'beginner', note: null },
  { id:'2', ne:'बाबा',   ro:'baba',    en:'father',          cat:'family',    level:'beginner', note: null },
  { id:'3', ne:'दाइ',    ro:'dai',     en:'older brother',   cat:'family',    level:'beginner', note: null },
  { id:'4', ne:'दिदी',   ro:'didi',    en:'older sister',    cat:'family',    level:'beginner', note: null },
  { id:'5', ne:'भाइ',    ro:'bhai',    en:'younger brother', cat:'family',    level:'beginner', note: null },
  { id:'6', ne:'बहिनी',  ro:'bahini',  en:'younger sister',  cat:'family',    level:'beginner', note: null },
  { id:'7', ne:'हजुरआमा',ro:'hajuraama',en:'grandmother',    cat:'family',    level:'beginner', note: null },
  { id:'8', ne:'हजुरबुबा',ro:'hajurbuwa',en:'grandfather',   cat:'family',    level:'beginner', note: null },
  // Greetings
  { id:'9',  ne:'नमस्ते',     ro:'namaste',      en:'hello / greetings', cat:'greetings', level:'beginner', note:'Palms pressed together, means "I bow to the divine in you"' },
  { id:'10', ne:'धन्यवाद',    ro:'dhanyabad',    en:'thank you',         cat:'greetings', level:'beginner', note: null },
  { id:'11', ne:'माफ गर्नुस्',ro:'maaf garnuhos',en:'excuse me / sorry', cat:'greetings', level:'beginner', note: null },
  { id:'12', ne:'ठीक छ',      ro:'thik chha',    en:'okay / fine',       cat:'greetings', level:'beginner', note: null },
  { id:'13', ne:'कस्तो छ?',   ro:'kasto chha?',  en:'how are you?',      cat:'greetings', level:'beginner', note: null },
  { id:'14', ne:'शुभ प्रभात', ro:'shubha prabhat',en:'good morning',     cat:'greetings', level:'beginner', note: null },
  // Food
  { id:'15', ne:'दाल',    ro:'daal',   en:'lentil soup',   cat:'food', level:'beginner', note:'Dal Bhat is Nepal\'s national dish, eaten twice daily' },
  { id:'16', ne:'भात',    ro:'bhaat',  en:'cooked rice',   cat:'food', level:'beginner', note: null },
  { id:'17', ne:'चिया',   ro:'chiya',  en:'tea',           cat:'food', level:'beginner', note:'Nepali chiya is spiced with milk and sugar' },
  { id:'18', ne:'मोमो',   ro:'momo',   en:'dumplings',     cat:'food', level:'beginner', note:'Nepal\'s most beloved street snack' },
  { id:'19', ne:'पानी',   ro:'paani',  en:'water',         cat:'food', level:'beginner', note: null },
  { id:'20', ne:'रोटी',   ro:'roti',   en:'flatbread',     cat:'food', level:'beginner', note: null },
  // Colors
  { id:'21', ne:'रातो',   ro:'rato',   en:'red',    cat:'colors', level:'beginner', note: null },
  { id:'22', ne:'निलो',   ro:'nilo',   en:'blue',   cat:'colors', level:'beginner', note: null },
  { id:'23', ne:'हरियो',  ro:'hariyo', en:'green',  cat:'colors', level:'beginner', note: null },
  { id:'24', ne:'पहेंलो', ro:'pahelo', en:'yellow', cat:'colors', level:'beginner', note: null },
  { id:'25', ne:'सेतो',   ro:'seto',   en:'white',  cat:'colors', level:'beginner', note: null },
  { id:'26', ne:'कालो',   ro:'kalo',   en:'black',  cat:'colors', level:'beginner', note: null },
  // Numbers
  { id:'27', ne:'एक',   ro:'ek',    en:'one',   cat:'numbers', level:'beginner', note: null },
  { id:'28', ne:'दुई',  ro:'dui',   en:'two',   cat:'numbers', level:'beginner', note: null },
  { id:'29', ne:'तीन',  ro:'tin',   en:'three', cat:'numbers', level:'beginner', note: null },
  { id:'30', ne:'चार',  ro:'char',  en:'four',  cat:'numbers', level:'beginner', note: null },
  { id:'31', ne:'पाँच', ro:'paanch',en:'five',  cat:'numbers', level:'beginner', note: null },
  { id:'32', ne:'छ',    ro:'chha',  en:'six',   cat:'numbers', level:'beginner', note: null },
  { id:'33', ne:'सात',  ro:'saat',  en:'seven', cat:'numbers', level:'beginner', note: null },
  { id:'34', ne:'आठ',   ro:'aath',  en:'eight', cat:'numbers', level:'beginner', note: null },
  { id:'35', ne:'नौ',   ro:'nau',   en:'nine',  cat:'numbers', level:'beginner', note: null },
  { id:'36', ne:'दस',   ro:'das',   en:'ten',   cat:'numbers', level:'beginner', note: null },
  // Animals
  { id:'37', ne:'कुकुर',  ro:'kukur',  en:'dog',      cat:'animals', level:'beginner', note: null },
  { id:'38', ne:'बिरालो', ro:'biralo', en:'cat',      cat:'animals', level:'beginner', note: null },
  { id:'39', ne:'गाई',    ro:'gai',    en:'cow',      cat:'animals', level:'beginner', note:'The cow is Nepal\'s national animal and is sacred in Hinduism' },
  { id:'40', ne:'हात्ती', ro:'haatti', en:'elephant', cat:'animals', level:'beginner', note: null },
  { id:'41', ne:'बाघ',    ro:'baagh',  en:'tiger',    cat:'animals', level:'beginner', note: null },
  { id:'42', ne:'माछा',   ro:'macha',  en:'fish',     cat:'animals', level:'beginner', note: null },
  // Body
  { id:'43', ne:'हात',   ro:'haat',   en:'hand',    cat:'body', level:'beginner', note: null },
  { id:'44', ne:'आँखा',  ro:'aankha', en:'eye',     cat:'body', level:'beginner', note: null },
  { id:'45', ne:'कान',   ro:'kaan',   en:'ear',     cat:'body', level:'beginner', note: null },
  { id:'46', ne:'नाक',   ro:'naak',   en:'nose',    cat:'body', level:'beginner', note: null },
  { id:'47', ne:'मुख',   ro:'mukh',   en:'mouth',   cat:'body', level:'beginner', note: null },
  { id:'48', ne:'टाउको', ro:'tauko',  en:'head',    cat:'body', level:'beginner', note: null },
  { id:'49', ne:'घाम', ro:'ghaam', en:'sunshine', cat:'nature', level:'beginner', note: null },
  { id:'50', ne:'हिउँ', ro:'hiũ', en:'snow', cat:'nature', level:'beginner', note: null },
  { id:'51', ne:'बादल', ro:'baadal', en:'cloud', cat:'nature', level:'beginner', note: null },
  { id:'52', ne:'हावा', ro:'haawaa', en:'wind', cat:'nature', level:'beginner', note: null },
  { id:'53', ne:'किताब', ro:'kitaab', en:'book', cat:'school', level:'beginner', note: null },
  { id:'54', ne:'झोला', ro:'jholaa', en:'bag', cat:'school', level:'beginner', note: null },
  { id:'55', ne:'कलम', ro:'kalam', en:'pen', cat:'school', level:'beginner', note: null },
  { id:'56', ne:'कापी', ro:'kaapi', en:'notebook', cat:'school', level:'beginner', note: null },
  { id:'57', ne:'थाल', ro:'thaal', en:'plate', cat:'home', level:'beginner', note: null },
  { id:'58', ne:'चम्चा', ro:'chamchaa', en:'spoon', cat:'home', level:'beginner', note: null },
  { id:'59', ne:'टोपी', ro:'topi', en:'hat', cat:'home', level:'beginner', note: null },
  { id:'60', ne:'जुत्ता', ro:'juttaa', en:'shoes', cat:'home', level:'beginner', note: null },
]

type Vocab = typeof VOCAB_DATA[0]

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
            <div className="nepali-text text-6xl font-bold text-white mb-2">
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
        <div className="flex gap-3 animate-fadeIn">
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
  }
  function handleLearn() {
    setSessionScore(s => ({ ...s, learning: s.learning + 1 }))
    setCardIndex(i => i + 1)
  }

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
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
              onClick={() => setMode(m.key as 'browse' | 'flashcard')}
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
              onClick={() => { setCategory(cat); setCardIndex(0) }}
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
        <>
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
                      <div className="nepali-text text-3xl font-bold" style={{ color: 'var(--color-text)' }}>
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
        </>
      ) : (
        /* Flashcard mode */
        <div className="max-w-md mx-auto">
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
                onClick={() => { setKnown(new Set()); setCardIndex(0); setSessionScore({ known: 0, learning: 0 }) }}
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
