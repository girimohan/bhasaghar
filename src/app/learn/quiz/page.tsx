import type { Metadata } from 'next'
import { QuizPage } from '@/components/quiz/QuizPage'
import { pageMetadata } from '@/lib/seo/site'
import { JsonLd, breadcrumbs, learningResource } from '@/lib/seo/JsonLd'

const TITLE = 'Nepali language quiz for kids and adults'
const DESCRIPTION = 'Hundreds of Nepali language questions on letters, words, numbers and sentences, in four levels from age 4 to adult. Free, no sign-up.'

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: '/learn/quiz' })

export default function QuizPageRoute() {
  return (
    <>
      <JsonLd data={[
        learningResource({ name: 'Nepali language quiz', description: DESCRIPTION, path: '/learn/quiz', type: 'Quiz', teaches: 'Nepali language: letters, words and sentences', quiz: true }),
        breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Explore', path: '/learn' }, { name: 'Nepali language quiz', path: '/learn/quiz' }]),
      ]} />
      <QuizPage />
    </>
  )
}
