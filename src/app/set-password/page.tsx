import { BrandLink } from '@/components/Brand'
import type { Metadata } from 'next'
import Link from 'next/link'
import { resetTokenIsValid } from '@/lib/server/passwordReset'
import SetPasswordForm from './SetPasswordForm'

// The token is in the address: keep it out of the Referer header sent to other sites.
export const metadata: Metadata = { title: 'Choose a new password', referrer: 'no-referrer', robots: { index: false, follow: false } }
export const dynamic = 'force-dynamic'

export default async function SetPassword({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await searchParams
  const valid = typeof token === 'string' && token.length > 0 && token.length < 200 && await resetTokenIsValid(token)
  return <main className="max-w-md mx-auto p-6 mt-12"><div className="mb-6"><BrandLink /></div><h1 className="font-display text-3xl mb-5">Choose a new password</h1>
    {valid
      ? <SetPasswordForm token={token} />
      : <div className="card p-5 space-y-3">
          <p>This reset link has expired or was already used.</p>
          <p><Link href="/forgot-password" className="underline">Ask for a new link</Link></p>
        </div>}
    <p className="mt-4"><Link href="/login">Back to sign in</Link></p></main>
}
