import type { Metadata } from 'next'
import { PRIVATE_PAGE } from '@/lib/seo/site'

export const metadata: Metadata = { ...PRIVATE_PAGE, title: 'Forgot your password' }

export default function PasswordLayout({ children }: { children: React.ReactNode }) {
  return children
}
