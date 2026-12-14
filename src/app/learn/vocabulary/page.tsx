import { publicMetadata } from '@/lib/seo'
import { ToolJsonLd } from '@/lib/seoJsonLd'
import VocabularyPage from '../../student/vocabulary/page'

export const metadata = publicMetadata("/learn/vocabulary")

export default function LearnVocabulary() {
  return <><ToolJsonLd path="/learn/vocabulary" /><VocabularyPage /></>
}
