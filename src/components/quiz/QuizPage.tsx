import { Quiz } from './Quiz'
import { QUESTIONS } from '@/lib/quiz'

export function QuizPage() {
  return (
    <div className="page">
      <header className="page-head">
        <p className="eyebrow" lang="ne">प्रश्नोत्तरी</p>
        <h1>Practice quiz</h1>
        <p className="muted">{QUESTIONS.length} questions in four levels, from first letters for little ones to reading and grammar for teens and adults.</p>
      </header>
      <Quiz />
    </div>
  )
}
