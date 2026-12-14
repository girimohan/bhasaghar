import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo/site'

export const metadata: Metadata = pageMetadata({
  title: 'Sign in',
  description: 'Sign in to BhasaGhar to carry on with your Nepali lessons, streak and progress. Students, parents and teachers all sign in here.',
  path: '/login',
})

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children
}
