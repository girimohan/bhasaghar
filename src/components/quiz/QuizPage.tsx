import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Quiz } from './Quiz'
import { QUESTIONS } from '@/lib/quiz'

/** The language quiz. The Nepal GK quiz is a separate tool: see GkQuizPage. */
export function QuizPage({ gkHref = '/learn/gk' }: { gkHref?: string }) {
  return (
    <div className="page">
      <header className="page-head">
        <p className="eyebrow" lang="ne">भाषा प्रश्नोत्तरी</p>
        <h1>Language quiz</h1>
        <p className="muted">{QUESTIONS.length} questions on Nepali letters, words, phrases, sentences and reading, in four levels from first letters to grammar for teens and adults.</p>
        <p className="text-sm"><Link href={gkHref} className="underline">Looking for questions about Nepal itself? Try the Nepal GK quiz <ArrowRight size={14} className="inline" /></Link></p>
      </header>
      <Quiz />
    </div>
  )
}
