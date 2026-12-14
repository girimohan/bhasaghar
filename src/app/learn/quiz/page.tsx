import { publicMetadata } from '@/lib/seo'
import { QuizPage } from '@/components/quiz/QuizPage'

export const metadata = publicMetadata("/learn/quiz")

export default function LearnQuiz() {
  return <QuizPage />
}
