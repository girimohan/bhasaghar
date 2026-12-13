'use client'

import { useState, useEffect, useCallback } from 'react'
import { CheckCircle, X, ArrowRight, Clock, Zap, RotateCcw } from 'lucide-react'

type Option = { id: string; text: string; text_ne?: string }
type Question = {
  id: string
  question_text: string
  question_ne?: string
  options: Option[]
  correct_answer: string
  explanation: string
  points: number
}

// Demo quiz data — replace with Supabase fetch
const DEMO_QUIZ: Question[] = [
  {
    id: 'q1',
    question_text: 'What does "नमस्ते" mean?',
    question_ne: '"नमस्ते" को अर्थ के हो?',
    options: [
      { id: 'a', text: 'Good night' },
      { id: 'b', text: 'Hello / Greetings' },
      { id: 'c', text: 'Thank you' },
      { id: 'd', text: 'Goodbye' },
    ],
    correct_answer: 'b',
    explanation: 'नमस्ते (Namaste) is the standard Nepali greeting, used at any time of day. It comes from Sanskrit meaning "I bow to the divine in you."',
    points: 1,
  },
  {
    id: 'q2',
    question_text: 'Which character is the Nepali vowel pronounced "aa"?',
    question_ne: 'कुन अक्षर "आ" उच्चारण हो?',
    options: [
      { id: 'a', text: 'अ', text_ne: 'a' },
      { id: 'b', text: 'इ', text_ne: 'i' },
      { id: 'c', text: 'आ', text_ne: 'aa' },
      { id: 'd', text: 'उ', text_ne: 'u' },
    ],
    correct_answer: 'c',
    explanation: 'आ is the second vowel in Devanagari. It sounds like the "a" in "father". अ sounds like the "a" in "about".',
    points: 1,
  },
  {
    id: 'q3',
    question_text: 'What is the Nepali word for "mother"?',
    question_ne: '"आमा" को अंग्रेजी अर्थ के हो?',
    options: [
      { id: 'a', text: 'बाबा', text_ne: 'baba' },
      { id: 'b', text: 'दिदी', text_ne: 'didi' },
      { id: 'c', text: 'आमा', text_ne: 'aama' },
      { id: 'd', text: 'हजुरआमा', text_ne: 'hajuraama' },
    ],
    correct_answer: 'c',
    explanation: 'आमा (aama) means mother. बाबा means father, दिदी means older sister, and हजुरआमा means grandmother.',
    points: 1,
  },
  {
    id: 'q4',
    question_text: 'Which word begins with the vowel आ (aa)?',
    options: [
      { id: 'a', text: 'अनार'  },
      { id: 'b', text: 'आमा' },
      { id: 'c', text: 'इनार' },
      { id: 'd', text: 'उखु'  },
    ],
    correct_answer: 'b',
    explanation: 'आमा (mother) begins with आ. अनार begins with अ, इनार with इ, and उखु with उ.',
    points: 1,
  },
  {
    id: 'q5',
    question_text: 'Which of the following means "thank you" in Nepali?',
    options: [
      { id: 'a', text: 'ठीक छ'      },
      { id: 'b', text: 'माफ गर्नुस्' },
      { id: 'c', text: 'कस्तो छ?'   },
      { id: 'd', text: 'धन्यवाद'    },
    ],
    correct_answer: 'd',
    explanation: 'धन्यवाद (dhanyabad) means thank you. ठीक छ means okay/fine, माफ गर्नुस् means sorry/excuse me, and कस्तो छ means how are you.',
    points: 1,
  },
]

const QUIZ_META = {
  title: 'Nepali Basics Quiz',
  titleNe: 'नेपाली आधारभूत प्रश्नोत्तरी',
  timeLimitSeconds: 120,
  passThreshold: 70,
  xpReward: 45,
}

type Phase = 'intro' | 'quiz' | 'review' | 'complete'

function ProgressDots({ total, current, answers }: { total: number; current: number; answers: Record<string, string> }) {
  return (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: total }).map((_, i) => {
        const answered = answers[DEMO_QUIZ[i]?.id]
        const isCurrent = i === current
        return (
          <div
            key={i}
            className="rounded-full transition-all duration-300"
            style={{
              width: isCurrent ? '24px' : '8px',
              height: '8px',
              background: answered
                ? (answered === DEMO_QUIZ[i].correct_answer ? '#22c55e' : '#ef4444')
                : isCurrent
                  ? 'var(--color-brand)'
                  : 'var(--color-border)',
            }}
          />
        )
      })}
    </div>
  )
}

function TimerBar({ seconds, total }: { seconds: number; total: number }) {
  const pct = (seconds / total) * 100
  const color = pct > 50 ? '#22c55e' : pct > 25 ? '#f59e0b' : '#ef4444'
  return (
    <div className="flex items-center gap-2">
      <Clock size={14} style={{ color, flexShrink: 0 }} />
      <div className="flex-1 progress-bar" style={{ height: '6px' }}>
        <div
          className="h-full rounded-full transition-all duration-1000 ease-linear"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
      <span className="text-sm font-bold tabular-nums" style={{ color, minWidth: '28px', textAlign: 'right' }}>
        {seconds}s
      </span>
    </div>
  )
}

export default function QuizPage() {
  const [phase, setPhase] = useState<Phase>('intro')
  const [questionIdx, setQuestionIdx] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [selected, setSelected] = useState<string | null>(null)
  const [revealed, setRevealed] = useState(false)
  const [timeLeft, setTimeLeft] = useState(QUIZ_META.timeLimitSeconds)
  const [timeTaken, setTimeTaken] = useState(0)

  const question = DEMO_QUIZ[questionIdx]
  const isLast = questionIdx === DEMO_QUIZ.length - 1

  const score = Object.entries(answers).reduce((s, [qid, ans]) => {
    const q = DEMO_QUIZ.find(q => q.id === qid)
    return s + (q?.correct_answer === ans ? q.points : 0)
  }, 0)
  const maxScore = DEMO_QUIZ.reduce((s, q) => s + q.points, 0)
  const pct = Math.round((score / maxScore) * 100)
  const passed = pct >= QUIZ_META.passThreshold

  // Timer
  useEffect(() => {
    if (phase !== 'quiz') return
    if (timeLeft <= 0) { setPhase('complete'); return }
    const t = setInterval(() => {
      setTimeLeft(p => p - 1)
      setTimeTaken(p => p + 1)
    }, 1000)
    return () => clearInterval(t)
  }, [phase, timeLeft])

  function handleSelect(optionId: string) {
    if (revealed) return
    setSelected(optionId)
  }

  function handleReveal() {
    if (!selected) return
    setRevealed(true)
    setAnswers(prev => ({ ...prev, [question.id]: selected }))
  }

  const handleNext = useCallback(() => {
    setSelected(null)
    setRevealed(false)
    if (isLast) {
      setPhase('complete')
    } else {
      setQuestionIdx(i => i + 1)
    }
  }, [isLast])

  function handleRestart() {
    setPhase('intro')
    setQuestionIdx(0)
    setAnswers({})
    setSelected(null)
    setRevealed(false)
    setTimeLeft(QUIZ_META.timeLimitSeconds)
    setTimeTaken(0)
  }

  // ── INTRO ──────────────────────────────────────────────────
  if (phase === 'intro') {
    return (
      <div className="p-6 max-w-2xl mx-auto">
        <div className="card p-8 text-center space-y-6 animate-scaleIn">
          <div className="text-5xl">📝</div>
          <div>
            <div className="nepali-text text-2xl font-bold mb-1" style={{ color: 'var(--color-brand)' }}>
              {QUIZ_META.titleNe}
            </div>
            <h1 className="font-display text-3xl font-bold" style={{ color: 'var(--color-text)' }}>
              {QUIZ_META.title}
            </h1>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Questions', value: DEMO_QUIZ.length, icon: '❓' },
              { label: 'Time Limit', value: `${QUIZ_META.timeLimitSeconds}s`, icon: '⏱️' },
              { label: 'Format', value: 'Practice', icon: '?' },
            ].map((s, i) => (
              <div key={i} className="p-4 rounded-2xl" style={{ background: 'var(--color-bg)', border: '1px solid var(--color-border)' }}>
                <div className="text-2xl mb-1">{s.icon}</div>
                <div className="font-display text-xl font-bold" style={{ color: 'var(--color-text)' }}>{s.value}</div>
                <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{s.label}</div>
              </div>
            ))}
          </div>

          <div
            className="rounded-xl p-4 text-left text-sm"
            style={{ background: 'rgba(212,131,26,0.06)', border: '1px solid rgba(212,131,26,0.2)' }}
          >
            <p style={{ color: 'var(--color-text)' }}>
              <strong>Instructions:</strong> Read each question carefully and select the best answer.
              After selecting, click <em>Check Answer</em> to see if you are correct. You need{' '}
              <strong>{QUIZ_META.passThreshold}%</strong> to pass.
            </p>
          </div>

          <button
            className="btn btn-primary w-full py-3.5 text-base rounded-xl justify-center"
            onClick={() => setPhase('quiz')}
          >
            Start Quiz
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    )
  }

  // ── COMPLETE ────────────────────────────────────────────────
  if (phase === 'complete') {
    return (
      <div className="p-6 max-w-2xl mx-auto">
        <div className="card p-8 text-center space-y-6 animate-scaleIn">
          <div className="text-6xl animate-celebrate">{passed ? '🎉' : '💪'}</div>

          <div>
            <h1 className="font-display text-3xl font-bold mb-2" style={{ color: 'var(--color-text)' }}>
              {passed ? 'Quiz Passed!' : 'Keep Practising!'}
            </h1>
            <p style={{ color: 'var(--color-text-muted)' }}>
              {passed
                ? 'Great work! You have demonstrated solid understanding.'
                : `You scored ${pct}%. You need ${QUIZ_META.passThreshold}% to pass. Try again!`}
            </p>
          </div>

          {/* Score ring */}
          <div className="flex justify-center">
            <div className="relative w-32 h-32">
              <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                <circle cx="60" cy="60" r="50" fill="none" stroke="var(--color-border)" strokeWidth="10" />
                <circle
                  cx="60" cy="60" r="50" fill="none"
                  stroke={passed ? '#22c55e' : '#ef4444'}
                  strokeWidth="10"
                  strokeDasharray={`${2 * Math.PI * 50}`}
                  strokeDashoffset={`${2 * Math.PI * 50 * (1 - pct / 100)}`}
                  strokeLinecap="round"
                  style={{ transition: 'stroke-dashoffset 1s ease' }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-3xl font-bold" style={{ color: 'var(--color-text)' }}>{pct}%</span>
                <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{score}/{maxScore} pts</span>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="p-3 rounded-xl" style={{ background: 'rgba(34,197,94,0.08)' }}>
              <div className="font-bold text-xl" style={{ color: '#15803d' }}>
                {Object.values(answers).filter((ans, i) => ans === DEMO_QUIZ[i]?.correct_answer).length}
              </div>
              <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Correct</div>
            </div>
            <div className="p-3 rounded-xl" style={{ background: 'rgba(239,68,68,0.08)' }}>
              <div className="font-bold text-xl" style={{ color: '#dc2626' }}>
                {DEMO_QUIZ.length - Object.values(answers).filter((ans, i) => ans === DEMO_QUIZ[i]?.correct_answer).length}
              </div>
              <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Incorrect</div>
            </div>
            <div className="p-3 rounded-xl" style={{ background: 'rgba(212,131,26,0.08)' }}>
              <div className="font-bold text-xl" style={{ color: 'var(--color-brand)' }}>{timeTaken}s</div>
              <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Time taken</div>
            </div>
          </div>



          <div className="flex gap-3">
            <button onClick={handleRestart} className="btn btn-secondary flex-1 justify-center gap-2">
              <RotateCcw size={15} />
              Try Again
            </button>
            <button onClick={() => setPhase('review')} className="btn btn-primary flex-1 justify-center gap-2">
              Review Answers
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
    )
  }

  // ── REVIEW ──────────────────────────────────────────────────
  if (phase === 'review') {
    return (
      <div className="p-6 max-w-2xl mx-auto space-y-4">
        <div className="flex items-center justify-between mb-2">
          <h1 className="font-display text-2xl font-bold" style={{ color: 'var(--color-text)' }}>
            Answer Review
          </h1>
          <button onClick={handleRestart} className="btn btn-secondary text-sm gap-2">
            <RotateCcw size={14} />
            Try Again
          </button>
        </div>

        {DEMO_QUIZ.map((q, i) => {
          const given = answers[q.id]
          const correct = q.correct_answer
          const isRight = given === correct
          return (
            <div
              key={q.id}
              className="card p-5"
              style={{ borderLeft: `4px solid ${isRight ? '#22c55e' : '#ef4444'}` }}
            >
              <div className="flex items-start gap-3 mb-4">
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold text-white"
                  style={{ background: isRight ? '#22c55e' : '#ef4444' }}
                >
                  {isRight ? <CheckCircle size={14} /> : <X size={14} />}
                </div>
                <div>
                  <div className="font-semibold" style={{ color: 'var(--color-text)' }}>{q.question_text}</div>
                  {q.question_ne && (
                    <div className="nepali-text text-sm mt-0.5" style={{ color: 'var(--color-text-muted)' }}>{q.question_ne}</div>
                  )}
                </div>
              </div>

              <div className="space-y-2 mb-4">
                {q.options.map(opt => {
                  const isCorrect = opt.id === correct
                  const isSelected = opt.id === given
                  return (
                    <div
                      key={opt.id}
                      className="flex items-center gap-3 p-3 rounded-xl text-sm"
                      style={{
                        background: isCorrect
                          ? 'rgba(34,197,94,0.1)'
                          : isSelected && !isCorrect
                            ? 'rgba(239,68,68,0.1)'
                            : 'var(--color-bg)',
                        border: `1.5px solid ${isCorrect ? '#22c55e' : isSelected && !isCorrect ? '#ef4444' : 'var(--color-border)'}`,
                        color: 'var(--color-text)',
                      }}
                    >
                      <div
                        className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{
                          background: isCorrect ? '#22c55e' : isSelected && !isCorrect ? '#ef4444' : 'var(--color-border)',
                        }}
                      >
                        {isCorrect
                          ? <CheckCircle size={12} color="white" />
                          : isSelected && !isCorrect
                            ? <X size={12} color="white" />
                            : null}
                      </div>
                      <span className="nepali-text text-lg font-bold mr-1">{opt.text}</span>
                      {opt.text_ne && <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>({opt.text_ne})</span>}
                    </div>
                  )
                })}
              </div>

              <div
                className="rounded-xl p-3 text-sm"
                style={{ background: 'rgba(212,131,26,0.06)', color: 'var(--color-text)' }}
              >
                <span className="font-semibold">💡 Explanation: </span>
                {q.explanation}
              </div>
            </div>
          )
        })}
      </div>
    )
  }

  // ── QUIZ ────────────────────────────────────────────────────
  return (
    <div className="p-6 max-w-2xl mx-auto">
      {/* Header */}
      <div className="mb-6 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-bold" style={{ color: 'var(--color-text)' }}>{QUIZ_META.title}</div>
            <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
              Question {questionIdx + 1} of {DEMO_QUIZ.length}
            </div>
          </div>
          <div className="xp-pill">Practice quiz</div>
        </div>
        <ProgressDots total={DEMO_QUIZ.length} current={questionIdx} answers={answers} />
        <TimerBar seconds={timeLeft} total={QUIZ_META.timeLimitSeconds} />
      </div>

      {/* Question card */}
      <div className="card p-7 mb-4 animate-fadeInUp">
        {question.question_ne && (
          <div className="nepali-text text-xl font-bold mb-2" style={{ color: 'var(--color-brand)' }}>
            {question.question_ne}
          </div>
        )}
        <h2 className="font-display text-2xl font-bold mb-6" style={{ color: 'var(--color-text)' }}>
          {question.question_text}
        </h2>

        <div className="space-y-3">
          {question.options.map(opt => {
            let state: 'default' | 'selected' | 'correct' | 'incorrect' = 'default'
            if (revealed) {
              if (opt.id === question.correct_answer) state = 'correct'
              else if (opt.id === selected) state = 'incorrect'
            } else if (opt.id === selected) {
              state = 'selected'
            }

            return (
              <button
                key={opt.id}
                onClick={() => handleSelect(opt.id)}
                disabled={revealed}
                className={`quiz-option ${state}`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 border-2 transition-all"
                    style={{
                      borderColor: state === 'correct' ? '#22c55e' : state === 'incorrect' ? '#ef4444' : state === 'selected' ? 'var(--color-brand)' : 'var(--color-border)',
                      background: state === 'correct' ? '#22c55e' : state === 'incorrect' ? '#ef4444' : state === 'selected' ? 'var(--color-brand)' : 'transparent',
                      color: state !== 'default' ? 'white' : 'var(--color-text-muted)',
                    }}
                  >
                    {state === 'correct' ? <CheckCircle size={14} /> : state === 'incorrect' ? <X size={14} /> : opt.id.toUpperCase()}
                  </div>
                  <div>
                    <span className="nepali-text text-lg font-bold">{opt.text}</span>
                    {opt.text_ne && (
                      <span className="ml-2 text-sm" style={{ color: 'var(--color-text-muted)' }}>
                        /{opt.text_ne}/
                      </span>
                    )}
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        {/* Explanation */}
        {revealed && (
          <div
            className="mt-5 rounded-xl p-4 animate-fadeIn text-sm leading-relaxed"
            style={{
              background: answers[question.id] === question.correct_answer ? 'rgba(34,197,94,0.08)' : 'rgba(239,68,68,0.06)',
              border: `1px solid ${answers[question.id] === question.correct_answer ? 'rgba(34,197,94,0.3)' : 'rgba(239,68,68,0.2)'}`,
              color: 'var(--color-text)',
            }}
          >
            <div className="font-bold mb-1">
              {answers[question.id] === question.correct_answer ? '✅ Correct!' : '❌ Not quite.'}
            </div>
            {question.explanation}
          </div>
        )}
      </div>

      {/* Action button */}
      <div className="flex justify-end">
        {!revealed ? (
          <button
            onClick={handleReveal}
            disabled={!selected}
            className="btn btn-primary px-8 py-3 text-base rounded-xl"
            style={{ opacity: selected ? 1 : 0.5, cursor: selected ? 'pointer' : 'not-allowed' }}
          >
            Check Answer
          </button>
        ) : (
          <button onClick={handleNext} className="btn btn-primary px-8 py-3 text-base rounded-xl">
            {isLast ? 'See Results' : 'Next Question'}
            <ArrowRight size={17} />
          </button>
        )}
      </div>
    </div>
  )
}
