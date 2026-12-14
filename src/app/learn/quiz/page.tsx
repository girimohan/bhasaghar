import type { Metadata } from 'next'
import { QuizPage } from '@/components/quiz/QuizPage'

export const metadata: Metadata = { title: 'Language quiz' }

export default function LearnQuiz() {
  return <QuizPage />
}
