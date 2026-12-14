'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { Eye, EyeOff, ArrowRight, ArrowLeft, Check } from 'lucide-react'
import { signUp } from '@/lib/actions'
import { GoogleAuthButton } from '@/components/GoogleAuthButton'
import { googleErrorMessage, googleRole } from '@/lib/googleAuth'

const ROLES = [
  {
    id: 'student',
    label: 'Student',
    labelNe: 'विद्यार्थी',
    emoji: '🎒',
    desc: 'I want to learn Nepali',
  },
  {
    id: 'parent',
    label: 'Parent',
    labelNe: 'अभिभावक',
    emoji: '👨‍👩‍👧',
    desc: 'I want to monitor my child',
  },
  {
    id: 'teacher',
    label: 'Teacher',
    labelNe: 'शिक्षक',
    emoji: '📖',
    desc: 'I want to manage a classroom',
  },
]

export default function RegistrationForm({ googleEnabled }: { googleEnabled: boolean }) {
  const [message, setMessage] = useState('')
  const router = useRouter()
  const params = useSearchParams()
  const defaultRole = googleRole(params.get('role')) ?? 'student'
  const googleError = googleErrorMessage(params.get('google_error'))

  const [step, setStep] = useState(googleError ? 2 : 1)
  const [role, setRole] = useState(defaultRole)
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (password.length < 8) {
      setMessage('Password must be at least 8 characters')
      return
    }
    setMessage('')
    setLoading(true)
    try {
      const result = await signUp(email, password, fullName, role)
      if (!result.ok) throw new Error(result.error)
      router.replace('/' + result.value.role)
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Registration failed'
      setMessage(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--color-bg)' }}>
      {/* Left panel */}
      <div
        className="hidden lg:flex lg:w-5/12 xl:w-1/2 flex-col justify-between p-12 relative overflow-hidden"
        style={{ background: 'linear-gradient(160deg, #003893, #001a4d)' }}
      >
        <div className="absolute inset-0 pointer-events-none">
          {['अ', 'आ', 'इ', 'ई', 'उ', 'ए', 'ओ'].map((c, i) => (
            <span lang="ne"
              key={i}
              className="absolute nepali-text font-bold pointer-events-none select-none"
              style={{
                fontSize: `${3 + (i % 3)}rem`,
                color: `rgba(232,184,75,${0.04 + (i % 3) * 0.02})`,
                top: `${8 + (i * 13) % 75}%`,
                left: `${5 + (i * 14) % 80}%`,
              }}
            >
              {c}
            </span>
          ))}
        </div>

        <div className="relative">
          <Link href="/" className="flex items-center gap-2.5 text-white">
            <div lang="ne"
              className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-base nepali-text"
              style={{ background: 'rgba(232,184,75,0.2)', color: '#E8B84B' }}
            >
              न
            </div>
            <div>
              <div className="font-display font-bold text-lg text-white">BhasaGhar</div>
              <div lang="ne" className="nepali-text text-xs" style={{ color: 'rgba(232,184,75,0.8)' }}>भाषाघर</div>
            </div>
          </Link>
        </div>

        <div className="relative">
          <div lang="ne" className="nepali-text text-5xl font-bold mb-4" style={{ color: '#E8B84B' }}>
            सुरु गर्नुहोस्!
          </div>
          <h2 className="font-display text-4xl font-bold text-white mb-4">
            Begin your journey
          </h2>
          <p className="text-lg" style={{ color: 'rgba(255,255,255,0.65)' }}>
            Join diaspora families keeping the Nepali language alive — one lesson at a time.
          </p>
          <div className="mt-8 space-y-3">
            {['Free to start — no credit card needed', 'Everyday vocabulary flashcards', 'Progress tracking and streaks', 'Parent and teacher dashboards'].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div
                  className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(232,184,75,0.2)' }}
                >
                  <Check size={11} style={{ color: '#E8B84B' }} />
                </div>
                <span className="text-sm" style={{ color: 'rgba(255,255,255,0.75)' }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>
          भाषाघर · BhasaGhar
        </div>
      </div>

      {/* Right panel - form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm mb-8 transition-colors hover:opacity-70"
            style={{ color: 'var(--color-text-muted)' }}
          >
            <ArrowLeft size={15} />
            Back to home
          </Link>

          {/* Progress */}
          <div className="flex items-center gap-2 mb-8">
            {[1, 2].map(s => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{
                    background: step >= s ? 'var(--color-brand)' : 'var(--color-border)',
                    color: step >= s ? 'white' : 'var(--color-text-muted)',
                  }}
                >
                  {step > s ? <Check size={13} /> : s}
                </div>
                <span className="text-xs font-medium" style={{ color: step >= s ? 'var(--color-brand)' : 'var(--color-text-muted)' }}>
                  {s === 1 ? 'Choose role' : 'Your details'}
                </span>
                {s < 2 && <div className="w-8 h-px" style={{ background: step > s ? 'var(--color-brand)' : 'var(--color-border)' }} />}
              </div>
            ))}
          </div>

          {step === 1 ? (
            <>
              <div className="mb-8">
                <h1 className="font-display text-3xl font-bold mb-2" style={{ color: 'var(--color-text)' }}>
                  I am a...
                </h1>
                <p style={{ color: 'var(--color-text-muted)' }}>
                  Choose your role to get the right experience.
                </p>
              </div>

              <div className="space-y-3 mb-8">
                {ROLES.map(r => (
                  <button
                    key={r.id}
                    onClick={() => setRole(googleRole(r.id) ?? 'student')}
                    className="w-full flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all"
                    style={{
                      background: role === r.id ? 'rgba(212,131,26,0.06)' : 'white',
                      borderColor: role === r.id ? 'var(--color-brand)' : 'var(--color-border)',
                    }}
                  >
                    <div className="text-3xl">{r.emoji}</div>
                    <div className="flex-1">
                      <div className="font-bold" style={{ color: 'var(--color-text)' }}>
                        {r.label}
                        <span lang="ne" className="nepali-text text-sm ml-2 font-normal" style={{ color: 'var(--color-brand)' }}>
                          {r.labelNe}
                        </span>
                      </div>
                      <div className="text-sm" style={{ color: 'var(--color-text-muted)' }}>{r.desc}</div>
                    </div>
                    <div
                      className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0"
                      style={{
                        borderColor: role === r.id ? 'var(--color-brand)' : 'var(--color-border)',
                        background: role === r.id ? 'var(--color-brand)' : 'transparent',
                      }}
                    >
                      {role === r.id && <Check size={12} color="white" />}
                    </div>
                  </button>
                ))}
              </div>

              <button
                className="btn btn-primary w-full py-3 text-base rounded-xl justify-center"
                onClick={() => setStep(2)}
              >
                Continue
                <ArrowRight size={17} />
              </button>
            </>
          ) : (
            <>
              <div className="mb-8">
                <button
                  onClick={() => setStep(1)}
                  className="flex items-center gap-1.5 text-sm mb-3 hover:opacity-70"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  <ArrowLeft size={14} />
                  Change role
                </button>
                <h1 className="font-display text-3xl font-bold mb-2" style={{ color: 'var(--color-text)' }}>
                  Create account
                </h1>
                <p style={{ color: 'var(--color-text-muted)' }}>
                  Already have one?{' '}
                  <Link href="/login" className="font-semibold underline" style={{ color: 'var(--color-brand)' }}>
                    Sign in
                  </Link>
                </p>
              </div>

              {role === 'student' && <p className="text-sm muted mb-4">Children, ask a parent or guardian to help you create your account.</p>}
              {googleError && <p role="alert" className="text-sm mb-4" style={{ color: 'var(--color-crimson)' }}>{googleError}</p>}
              {googleEnabled && <GoogleAuthButton mode="register" role={role} />}
              <form onSubmit={handleSubmit} className="space-y-5">
                {message && <p role="status">{message}</p>}
                <div>
                  <label className="label" htmlFor="name">Full name</label>
                  <input
                    id="name"
                    type="text"
                    className="input"
                    placeholder="Your full name"
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    required
                    autoComplete="name"
                  />
                </div>

                <div>
                  <label className="label" htmlFor="email">Email address</label>
                  <input
                    id="email"
                    type="email"
                    className="input"
                    placeholder="you@example.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    autoComplete="email"
                  />
                </div>

                <div>
                  <label className="label" htmlFor="password">
                    Password
                    <span className="font-normal text-xs ml-1" style={{ color: 'var(--color-text-muted)' }}>
                      (min. 8 characters)
                    </span>
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      type={showPass ? 'text' : 'password'}
                      className="input pr-11"
                      placeholder="Create a password"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      required
                      minLength={8}
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded"
                      style={{ color: 'var(--color-text-muted)' }}
                      aria-label={showPass ? "Hide password" : "Show password"}
                  onClick={() => setShowPass(!showPass)}
                    >
                      {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-full py-3 text-base rounded-xl justify-center"
                  disabled={loading}
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                      Creating account...
                    </span>
                  ) : (
                    <>
                      Create account
                      <ArrowRight size={17} />
                    </>
                  )}
                </button>

                
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
