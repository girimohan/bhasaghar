import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo/site'

export const metadata: Metadata = pageMetadata({
  title: 'Create a free account',
  description: 'Make a free BhasaGhar account as a student, parent or teacher. Follow 38 short Nepali lessons and keep your progress on every device.',
  path: '/register',
})

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  return children
}
