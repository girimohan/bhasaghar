import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Quiz } from './Quiz'
import { GK_LEVELS, GK_QUESTIONS, GK_TOPICS } from '@/lib/quiz'

/** The Nepal general-knowledge quiz: its own tool, with its own bank and saved progress. */
export function GkQuizPage({ languageHref = '/learn/quiz' }: { languageHref?: string }) {
  return (
    <div className="page gk-theme">
      <header className="page-head gk-head">
        <p className="eyebrow" lang="ne">नेपाल सामान्य ज्ञान</p>
        <h1>Nepal GK quiz</h1>
        <p className="muted">
          {GK_QUESTIONS.length} questions about Nepal itself: mountains and rivers, wildlife, history, festivals,
          heritage sites, famous people and how the country is run. Four levels, from little learners to adults.
        </p>
        <p className="gk-strip" aria-hidden="true">🏔️ 🦏 🛕 🪔 📜 🇳🇵 🏏 🌺</p>
        <p className="text-sm"><Link href={languageHref} className="underline">Practising Nepali words and grammar? Go to the Language quiz <ArrowRight size={14} className="inline" /></Link></p>
      </header>
      <Quiz questions={GK_QUESTIONS} topics={GK_TOPICS} levels={GK_LEVELS} storageKey="bhasaghar.gk.v1" />
    </div>
  )
}
