import type { Metadata } from 'next'
import { publicMetadata } from '@/lib/seo'
import { BrandLink } from '@/components/Brand'
import Link from 'next/link'
import AlphabetPage from '../../student/alphabet/page'

// The demo intentionally repeats the public alphabet tool; consolidate its search signals.
export const metadata: Metadata = publicMetadata('/learn/alphabet')

export default function AlphabetDemo() {
  return <main>
    <nav aria-label="Demo navigation" className="mx-auto flex max-w-5xl items-center justify-between px-6 pt-5">
      <BrandLink />
      <Link href="/register?role=student" className="btn btn-primary">Create an account</Link>
    </nav>
    <AlphabetPage />
  </main>
}
