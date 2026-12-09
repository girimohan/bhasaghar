'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import {
  BookOpen, Star, Users, Award, ArrowRight, Play,
  Globe, Heart, Zap, CheckCircle, ChevronRight, Menu, X
} from 'lucide-react'

const FEATURES = [
  {
    icon: BookOpen,
    title: 'Structured Curriculum',
    titleNe: 'व्यवस्थित पाठ्यक्रम',
    desc: 'Learn letters and counting, then practise everyday Nepali at the dinner table, at school, and on family calls.',
    color: 'bg-amber-50 text-amber-700 border-amber-200',
    iconBg: 'bg-amber-100',
  },
  {
    icon: Zap,
    title: 'Interactive Learning',
    titleNe: 'अन्तरक्रियात्मक सिकाइ',
    desc: 'Quizzes, flashcards, and an alphabet explorer that make learning engaging and effective.',
    color: 'bg-rose-50 text-rose-700 border-rose-200',
    iconBg: 'bg-rose-100',
  },
  {
    icon: Globe,
    title: 'Cultural Connection',
    titleNe: 'सांस्कृतिक जडान',
    desc: 'Stories, festivals, proverbs, and traditions that connect diaspora children to their Nepali heritage.',
    color: 'bg-blue-50 text-blue-700 border-blue-200',
    iconBg: 'bg-blue-100',
  },
  {
    icon: Users,
    title: 'Teacher & Parent Tools',
    titleNe: 'शिक्षक र अभिभावक उपकरण',
    desc: 'Teachers can create classrooms. Parents can follow the progress of linked learners.',
    color: 'bg-green-50 text-green-700 border-green-200',
    iconBg: 'bg-green-100',
  },
  {
    icon: Award,
    title: 'Badges & Streaks',
    titleNe: 'पुरस्कार र लगातारता',
    desc: 'A gamified system with XP, streak counters, and achievement badges that motivate daily practice.',
    color: 'bg-purple-50 text-purple-700 border-purple-200',
    iconBg: 'bg-purple-100',
  },
  {
    icon: Heart,
    title: 'Built for Diaspora',
    titleNe: 'प्रवासीहरूका लागि',
    desc: 'Lessons taught in English, with Nepali script and romanization, designed specifically for heritage learners abroad.',
    color: 'bg-orange-50 text-orange-700 border-orange-200',
    iconBg: 'bg-orange-100',
  },
]

const ALPHABET_PREVIEW = [
  { char: 'अ', roman: 'a', meaning: 'vowel' },
  { char: 'आ', roman: 'aa', meaning: 'vowel' },
  { char: 'क', roman: 'ka', meaning: 'consonant' },
  { char: 'ख', roman: 'kha', meaning: 'consonant' },
  { char: 'ग', roman: 'ga', meaning: 'consonant' },
  { char: 'घ', roman: 'gha', meaning: 'consonant' },
  { char: 'न', roman: 'na', meaning: 'consonant' },
  { char: 'म', roman: 'ma', meaning: 'consonant' },
  { char: 'र', roman: 'ra', meaning: 'consonant' },
  { char: 'स', roman: 'sa', meaning: 'consonant' },
  { char: 'ह', roman: 'ha', meaning: 'consonant' },
  { char: 'प', roman: 'pa', meaning: 'consonant' },
]

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeChar, setActiveChar] = useState<number | null>(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="min-h-screen" style={{ background: 'var(--color-bg)' }}>
      {/* ── NAV ── */}
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? 'rgba(255,251,245,0.95)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--color-border)' : 'none',
        }}
      >
        <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-sm"
              style={{ background: 'linear-gradient(135deg, #DC143C, #D4831A)' }}
            >
              न
            </div>
            <div>
              <span className="font-display font-bold text-lg" style={{ color: 'var(--color-text)' }}>
                Nepali Siksha
              </span>
              <span
                className="nepali-text text-xs block leading-none -mt-0.5"
                style={{ color: 'var(--color-text-muted)' }}
              >
                नेपाली शिक्षा
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {['Alphabet', 'For Parents', 'For Teachers'].map((item) => (
              <Link
                key={item}
                href={item === 'Alphabet' ? '#alphabet' : '/register?role=' + (item === 'For Parents' ? 'parent' : 'teacher')}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-amber-50"
                style={{ color: 'var(--color-text-muted)' }}
              >
                {item}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link href="/login" className="btn btn-ghost text-sm">
              Sign in
            </Link>
            <Link href="/register" className="btn btn-primary text-sm">
              Start Free
              <ArrowRight size={15} />
            </Link>
          </div>

          <button
            className="md:hidden btn btn-ghost p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t" style={{ borderColor: 'var(--color-border)' }}>
            <div className="px-6 py-4 flex flex-col gap-2">
              {['Alphabet', 'For Parents', 'For Teachers'].map((item) => (
                <Link key={item} href={item === 'Alphabet' ? '#alphabet' : '/register?role=' + (item === 'For Parents' ? 'parent' : 'teacher')} onClick={() => setMobileMenuOpen(false)} className="py-2.5 font-medium text-sm" style={{ color: 'var(--color-text)' }}>
                  {item}
                </Link>
              ))}
              <div className="pt-2 flex flex-col gap-2 border-t mt-2" style={{ borderColor: 'var(--color-border)' }}>
                <Link href="/login" className="btn btn-secondary w-full justify-center">Sign in</Link>
                <Link href="/register" className="btn btn-primary w-full justify-center">Start Free</Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* ── HERO ── */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        {/* Background decoration */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 70% 20%, rgba(220,20,60,0.06) 0%, transparent 60%), radial-gradient(ellipse at 20% 80%, rgba(232,184,75,0.08) 0%, transparent 50%)' }}
        />
        {/* Floating Devanagari characters */}
        {['क', 'ख', 'ग', 'अ', 'म', 'न', 'स', 'र'].map((c, i) => (
          <span
            key={i}
            className="absolute nepali-text text-4xl font-bold pointer-events-none select-none animate-float"
            style={{
              color: `rgba(212,131,26,${0.04 + (i % 3) * 0.02})`,
              top: `${10 + (i * 11) % 70}%`,
              left: `${5 + (i * 13) % 90}%`,
              animationDelay: `${i * 0.8}s`,
              animationDuration: `${5 + (i % 3)}s`,
            }}
          >
            {c}
          </span>
        ))}

        <div className="relative max-w-4xl mx-auto text-center">
          {/* Tagline pill */}
          <div className="inline-flex items-center gap-2 badge-pill badge-pill-brand mb-6 text-sm px-4 py-1.5">
            <Star size={13} fill="currentColor" />
            <span>Built for Nepali diaspora children worldwide</span>
          </div>

          <h1
            className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6"
            style={{ color: 'var(--color-text)' }}
          >
            Learn Nepali,
            <br />
            <span
              className="nepali-text"
              style={{
                background: 'linear-gradient(135deg, #DC143C, #D4831A)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              नेपाली सिक्नुहोस्
            </span>
          </h1>

          <p
            className="text-xl md:text-2xl max-w-2xl mx-auto mb-10 leading-relaxed"
            style={{ color: 'var(--color-text-muted)' }}
          >
            An interactive language platform for Nepali diaspora children.
            Master the Devanagari script, build vocabulary, and stay connected
            to your culture — wherever in the world you are.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register" className="btn btn-primary text-base px-7 py-3.5 rounded-xl">
              Start Learning Free
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/lessons/demo"
              className="btn btn-secondary text-base px-7 py-3.5 rounded-xl flex items-center gap-2"
            >
              <Play size={16} fill="currentColor" style={{ color: 'var(--color-brand)' }} />
              Try the Alphabet Explorer
            </Link>
          </div>

        </div>
      </section>

      {/* ── ALPHABET PREVIEW ── */}
      <section id="alphabet" className="py-16 px-6" style={{ background: 'white' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <div className="badge-pill badge-pill-brand inline-flex mb-3 text-xs">वर्णमाला</div>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-3" style={{ color: 'var(--color-text)' }}>
              The Devanagari Alphabet
            </h2>
            <p style={{ color: 'var(--color-text-muted)' }}>
              Select a letter to see its name in Roman script.
            </p>
          </div>

          <div className="grid grid-cols-6 md:grid-cols-12 gap-3 mb-8">
            {ALPHABET_PREVIEW.map((item, i) => (
              <button
                key={i}
                className={`alphabet-card ${activeChar === i ? 'mastered' : ''}`}
                onClick={() => setActiveChar(activeChar === i ? null : i)}
              >
                <span className="char">{item.char}</span>
                <span className="roman">{item.roman}</span>
              </button>
            ))}
          </div>

          {activeChar !== null && (
            <div
              className="p-5 rounded-2xl flex items-center gap-4 animate-scaleIn"
              style={{ background: 'rgba(212,131,26,0.06)', border: '1.5px solid rgba(212,131,26,0.2)' }}
            >
              <div
                className="w-16 h-16 rounded-xl flex items-center justify-center nepali-text text-4xl font-bold flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, rgba(220,20,60,0.1), rgba(212,131,26,0.1))', color: 'var(--color-text)' }}
              >
                {ALPHABET_PREVIEW[activeChar].char}
              </div>
              <div>
                <div className="font-bold text-lg" style={{ color: 'var(--color-text)' }}>
                  Pronounced: <span className="font-mono">/{ALPHABET_PREVIEW[activeChar].roman}/</span>
                </div>
                <div className="text-sm capitalize" style={{ color: 'var(--color-text-muted)' }}>
                  Type: {ALPHABET_PREVIEW[activeChar].meaning}
                </div>
                <div className="text-sm mt-1" style={{ color: 'var(--color-text-muted)' }}>
                  Open the explorer below to practise this letter.
                </div>
              </div>
            </div>
          )}

          <div className="text-center mt-8">
            <Link href="/lessons/demo" className="btn btn-primary">
              Explore letters and example words →
            </Link>
          </div>
        </div>
      </section>



      {/* ── FEATURES ── */}
      <section className="py-20 px-6" id="features">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4" style={{ color: 'var(--color-text)' }}>
              Everything you need to
              <br />
              <span style={{ color: 'var(--color-brand)' }}>raise bilingual children</span>
            </h2>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--color-text-muted)' }}>
              A complete platform for students, parents, and teachers — not just flashcards.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
            {FEATURES.map((f, i) => {
              const Icon = f.icon
              return (
                <div key={i} className="card p-6">
                  <div className={`w-11 h-11 rounded-xl ${f.iconBg} flex items-center justify-center mb-4`}>
                    <Icon size={22} style={{ color: 'var(--color-brand)' }} />
                  </div>
                  <h3 className="font-display text-lg font-bold mb-1" style={{ color: 'var(--color-text)' }}>
                    {f.title}
                  </h3>
                  <p className="nepali-text text-xs mb-3" style={{ color: 'var(--color-brand)' }}>
                    {f.titleNe}
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                    {f.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── ROLES SECTION ── */}
      <section className="py-20 px-6" style={{ background: 'white' }}>
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-4xl font-bold text-center mb-12" style={{ color: 'var(--color-text)' }}>
            A platform for everyone
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                role: 'Students',
                roleNe: 'विद्यार्थी',
                emoji: '🎒',
                color: '#DC143C',
                features: ['Starter lessons', 'Quizzes and vocabulary flashcards', 'Saved lesson progress'],
                cta: 'Start as Student',
                href: '/register?role=student',
              },
              {
                role: 'Parents',
                roleNe: 'अभिभावक',
                emoji: '👨‍👩‍👧',
                color: '#D4831A',
                features: ['Linked learner profiles', 'Lesson XP and streaks'],
                cta: 'Start as Parent',
                href: '/register?role=parent',
              },
              {
                role: 'Teachers',
                roleNe: 'शिक्षक',
                emoji: '📖',
                color: '#003893',
                features: ['Create a classroom', 'View your classrooms'],
                cta: 'Start as Teacher',
                href: '/register?role=teacher',
              },
            ].map((role, i) => (
              <div
                key={i}
                className="card p-7 flex flex-col"
                style={{ borderTop: `3px solid ${role.color}` }}
              >
                <div className="text-4xl mb-4">{role.emoji}</div>
                <h3 className="font-display text-2xl font-bold mb-0.5" style={{ color: 'var(--color-text)' }}>
                  {role.role}
                </h3>
                <p className="nepali-text text-sm mb-5" style={{ color: role.color }}>
                  {role.roleNe}
                </p>
                <ul className="space-y-2.5 mb-8 flex-1">
                  {role.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2.5 text-sm" style={{ color: 'var(--color-text)' }}>
                      <CheckCircle size={16} className="flex-shrink-0 mt-0.5" style={{ color: role.color }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href={role.href}
                  className="btn text-sm py-2.5 justify-center"
                  style={{
                    background: role.color,
                    color: 'white',
                    boxShadow: `0 2px 12px ${role.color}33`,
                  }}
                >
                  {role.cta}
                  <ChevronRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* ── CTA ── */}
      <section className="py-20 px-6">
        <div
          className="max-w-3xl mx-auto text-center p-12 rounded-3xl relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #3a1608, #1a0a00)' }}
        >
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            {['क', 'ख', 'न', 'म', 'स'].map((c, i) => (
              <span
                key={i}
                className="absolute nepali-text text-6xl font-bold"
                style={{
                  top: `${10 + i * 18}%`,
                  left: `${5 + i * 20}%`,
                  color: '#E8B84B',
                  transform: `rotate(${-20 + i * 10}deg)`,
                }}
              >
                {c}
              </span>
            ))}
          </div>
          <div className="relative">
            <div className="nepali-text text-4xl font-bold mb-3" style={{ color: '#E8B84B' }}>
              नेपाली शिक्षामा स्वागत छ
            </div>
            <h2 className="font-display text-3xl font-bold text-white mb-4">
              Welcome to Nepali Siksha
            </h2>
            <p className="text-lg mb-8" style={{ color: 'rgba(255,255,255,0.7)' }}>
              Start your child&apos;s Nepali language journey today. Free to begin, structured to succeed.
            </p>
            <Link
              href="/register"
              className="btn text-base px-8 py-3.5 rounded-xl inline-flex"
              style={{
                background: 'linear-gradient(135deg, #E8B84B, #D4831A)',
                color: 'white',
                boxShadow: '0 4px 20px rgba(232,184,75,0.4)',
              }}
            >
              Create Free Account
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer
        className="py-10 px-6 border-t"
        style={{ borderColor: 'var(--color-border)', background: 'white' }}
      >
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm"
              style={{ background: 'linear-gradient(135deg, #DC143C, #D4831A)' }}
            >
              न
            </div>
            <div>
              <div className="font-display font-bold" style={{ color: 'var(--color-text)' }}>Nepali Siksha</div>
              <div className="nepali-text text-xs" style={{ color: 'var(--color-text-muted)' }}>नेपाली शिक्षा</div>
            </div>
          </div>
          <div className="flex gap-6 text-sm" style={{ color: 'var(--color-text-muted)' }}>
                        <Link href="#alphabet" className="hover:text-amber-600 transition-colors">Alphabet</Link>
                                  </div>
          <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
            © 2025 Nepali Siksha. Made with <Heart size={11} className="inline" style={{ color: '#DC143C' }} /> for the Nepali diaspora.
          </div>
        </div>
      </footer>
    </div>
  )
}
