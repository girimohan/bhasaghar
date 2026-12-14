import { Suspense } from 'react'
import { googleOAuthEnabled } from '@/lib/server/googleOAuth'
import LoginForm from './LoginForm'

export const dynamic = 'force-dynamic'
export default function LoginPage() {
  return <Suspense fallback={<p>Loading sign-in…</p>}><LoginForm googleEnabled={googleOAuthEnabled()} /></Suspense>
}
