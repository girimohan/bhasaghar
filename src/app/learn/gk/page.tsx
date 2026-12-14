import { publicMetadata } from '@/lib/seo'
import { GkQuizPage } from '@/components/quiz/GkQuizPage'

export const metadata = publicMetadata("/learn/gk")

export default function LearnGkQuiz() {
  return <GkQuizPage />
}
