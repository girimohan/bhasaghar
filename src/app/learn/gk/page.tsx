import type { Metadata } from 'next'
import { GkQuizPage } from '@/components/quiz/GkQuizPage'
import { pageMetadata } from '@/lib/seo/site'
import { JsonLd, breadcrumbs, learningResource } from '@/lib/seo/JsonLd'

const TITLE = 'Nepal GK quiz: general knowledge about Nepal'
const DESCRIPTION = 'Hundreds of questions about Nepal\'s places, nature, history, festivals and people, in four levels from age 4 to adult. A free Nepal GK quiz.'

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: '/learn/gk' })

export default function GkQuizPageRoute() {
  return (
    <>
      <JsonLd data={[
        learningResource({ name: 'Nepal GK quiz', description: DESCRIPTION, path: '/learn/gk', type: 'Quiz', teaches: 'General knowledge about Nepal', quiz: true }),
        breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Explore', path: '/learn' }, { name: 'Nepal GK quiz', path: '/learn/gk' }]),
      ]} />
      <GkQuizPage />
    </>
  )
}
