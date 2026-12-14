import { Suspense } from 'react'
import { googleOAuthEnabled } from '@/lib/server/googleOAuth'
import RegistrationForm from './RegistrationForm'

export const dynamic = 'force-dynamic'
export default function RegisterPage() {
  return <Suspense fallback={<p>Loading registration…</p>}><RegistrationForm googleEnabled={googleOAuthEnabled()} /></Suspense>
}
