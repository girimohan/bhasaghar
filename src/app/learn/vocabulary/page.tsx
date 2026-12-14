import { publicMetadata } from '@/lib/seo'
import VocabularyPage from '../../student/vocabulary/page'

export const metadata = publicMetadata("/learn/vocabulary")

export default function LearnVocabulary() {
  return <VocabularyPage />
}
