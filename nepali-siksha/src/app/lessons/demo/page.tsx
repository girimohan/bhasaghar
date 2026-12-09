import Link from 'next/link'
import AlphabetPage from '../../student/alphabet/page'

export default function AlphabetDemo() {
  return <main>
    <nav aria-label="Demo navigation" className="mx-auto flex max-w-5xl items-center justify-between px-6 pt-5">
      <Link href="/" className="font-semibold">Nepali Siksha</Link>
      <Link href="/register?role=student" className="btn btn-primary">Create an account</Link>
    </nav>
    <AlphabetPage />
  </main>
}
