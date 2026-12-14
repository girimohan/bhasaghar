import type { Metadata } from 'next'
import VocabularyPage from '../../student/vocabulary/page'
import { pageMetadata } from '@/lib/seo/site'
import { JsonLd, breadcrumbs, learningResource } from '@/lib/seo/JsonLd'

const TITLE = 'Nepali words for kids: vocabulary flashcards'
const DESCRIPTION = 'Learn everyday Nepali words for family, food, colours, numbers and animals with flashcards and sound. Free for children and beginners.'

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: '/learn/vocabulary' })

export default function VocabularyPageRoute() {
  return (
    <>
      <JsonLd data={[
        learningResource({ name: 'Nepali vocabulary', description: DESCRIPTION, path: '/learn/vocabulary', type: 'Flashcards', teaches: 'Everyday Nepali vocabulary' }),
        breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Explore', path: '/learn' }, { name: 'Nepali vocabulary', path: '/learn/vocabulary' }]),
      ]} />
      <VocabularyPage />
    </>
  )
}
