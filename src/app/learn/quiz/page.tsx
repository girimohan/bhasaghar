import type { Metadata } from 'next'
import QuizPage from '../../student/quiz/page'

export const metadata: Metadata = { title: 'Quiz' }

export default function LearnQuiz() {
  return <QuizPage />
}
