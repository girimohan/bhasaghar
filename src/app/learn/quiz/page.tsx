import { publicMetadata } from '@/lib/seo'
import { ToolJsonLd } from '@/lib/seoJsonLd'
import { QuizPage } from '@/components/quiz/QuizPage'

export const metadata = publicMetadata("/learn/quiz")

export default function LearnQuiz() {
  return <><ToolJsonLd path="/learn/quiz" /><QuizPage /></>
}
