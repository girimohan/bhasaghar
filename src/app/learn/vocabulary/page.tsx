import type { Metadata } from 'next'
import VocabularyPage from '../../student/vocabulary/page'

export const metadata: Metadata = { title: 'Vocabulary' }

export default function LearnVocabulary() {
  return <VocabularyPage />
}
