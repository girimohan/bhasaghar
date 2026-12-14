import type { Metadata } from 'next'
import { GkQuizPage } from '@/components/quiz/GkQuizPage'

export const metadata: Metadata = { title: 'Nepal GK quiz' }

export default function LearnGkQuiz() {
  return <GkQuizPage />
}
