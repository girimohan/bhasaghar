'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { GoogleAuthButton } from '@/components/GoogleAuthButton'
import { googleErrorMessage } from '@/lib/googleAuth'
import { Eye, EyeOff, ArrowRight, ArrowLeft } from 'lucide-react'
import { signIn } from '@/lib/actions'

export default function LoginForm({ googleEnabled }: { googleEnabled: boolean }) {
  const [message, setMessage] = useState('')
  const router = useRouter()
  const params = useSearchParams()
  const googleError = googleErrorMessage(params.get('google_error'))
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setMessage('')
    setLoading(true)
    try {
      const result = await signIn(email, password)
      if (!result.ok) throw new Error(result.error)
      router.replace('/' + result.value.role)
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Sign in failed'
      setMessage(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="min-h-screen flex"
      style={{ background: 'var(--color-bg)' }}
    >
      {/* Left panel */}
      <div
        className="hidden lg:flex lg:w-5/12 xl:w-1/2 flex-col justify-between p-12 relative overflow-hidden"
        style={{ background: 'linear-gradient(160deg, #3a1608, #1a0a00)' }}
      >
        <div className="absolute inset-0 pointer-events-none">
          {['क', 'ख', 'ग', 'अ', 'म', 'न', 'स', 'र', 'प', 'ह'].map((c, i) => (
            <span lang="ne"
              key={i}
              className="absolute nepali-text font-bold pointer-events-none select-none"
              style={{
                fontSize: `${2 + (i % 3)}rem`,
                color: `rgba(232,184,75,${0.04 + (i % 4) * 0.02})`,
                top: `${5 + (i * 9) % 85}%`,
                left: `${5 + (i * 11) % 85}%`,
                transform: `rotate(${-15 + i * 6}deg)`,
              }}
            >
              {c}
            </span>
          ))}
        </div>

        <div className="relative">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-white group"
          >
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
            स्वागत छ!
          </div>
          <h2 className="font-display text-4xl font-bold text-white mb-4">
            Welcome back
          </h2>
          <p className="text-lg" style={{ color: 'rgba(255,255,255,0.65)' }}>
            Continue your Nepali language journey. Your progress, streak, and badges are waiting.
          </p>
        </div>

        <div className="relative flex items-center gap-4">
          <div
            className="px-4 py-3 rounded-xl text-sm"
            style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.7)' }}
          >
            <span lang="ne" className="nepali-text text-lg block" style={{ color: '#E8B84B' }}>नमस्ते</span>
            <span>Hello in Nepali</span>
          </div>
          <div
            className="px-4 py-3 rounded-xl text-sm"
            style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.7)' }}
          >
            <span lang="ne" className="nepali-text text-lg block" style={{ color: '#E8B84B' }}>धन्यवाद</span>
            <span>Thank you</span>
          </div>
        </div>
      </div>

      {/* Right panel - form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="mb-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm mb-8 transition-colors hover:opacity-70"
              style={{ color: 'var(--color-text-muted)' }}
            >
              <ArrowLeft size={15} />
              Back to home
            </Link>
          </div>

          <div className="mb-8">
            <h1 className="font-display text-3xl font-bold mb-2" style={{ color: 'var(--color-text)' }}>
              Sign in
            </h1>
            <p style={{ color: 'var(--color-text-muted)' }}>
              Don&apos;t have an account?{' '}
              <Link href="/register" className="font-semibold underline" style={{ color: 'var(--color-brand)' }}>
                Create one free
              </Link>
            </p>
          </div>

          {googleError && <p role="alert" className="mb-4 text-sm" style={{ color: 'var(--color-crimson)' }}>{googleError}</p>}
          {googleEnabled && <GoogleAuthButton mode="login" />}
          <form onSubmit={handleSubmit} className="space-y-5">
            {message && <p role="status">{message}</p>}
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
              <div className="flex items-center justify-between mb-1.5">
                <label className="label mb-0" htmlFor="password">Password</label>
                <Link
                  href="/forgot-password"
                  className="text-xs font-medium hover:underline"
                  style={{ color: 'var(--color-brand)' }}
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input
                  id="password"
                  type={showPass ? 'text' : 'password'}
                  className="input pr-11"
                  placeholder="Enter your password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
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
                  Signing in...
                </span>
              ) : (
                <>
                  Sign in
                  <ArrowRight size={17} />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t text-center" style={{ borderColor: 'var(--color-border)' }}>
            
          </div>
        </div>
      </div>
    </div>
  )
}
