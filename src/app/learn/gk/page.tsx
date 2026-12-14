import { publicMetadata } from '@/lib/seo'
import { ToolJsonLd } from '@/lib/seoJsonLd'
import { GkQuizPage } from '@/components/quiz/GkQuizPage'

export const metadata = publicMetadata("/learn/gk")

export default function LearnGkQuiz() {
  return <><ToolJsonLd path="/learn/gk" /><GkQuizPage /></>
}
