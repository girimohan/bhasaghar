import type { Metadata } from 'next'
import { TypingPage } from '@/components/typing/TypingPage'
import { pageMetadata } from '@/lib/seo/site'
import { JsonLd, breadcrumbs, learningResource } from '@/lib/seo/JsonLd'

const TITLE = 'Typing tutor for kids with Nepali words'
const DESCRIPTION = 'Learn to touch type one keyboard row at a time, then type Nepali words and short stories. Earn stars as you go. Free, in your browser.'

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: '/learn/typing' })

export default function TypingPageRoute() {
  return (
    <>
      <JsonLd data={[
        learningResource({ name: 'Typing tutor', description: DESCRIPTION, path: '/learn/typing', type: 'Practice tool', teaches: 'Touch typing and Nepali words' }),
        breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Explore', path: '/learn' }, { name: 'Typing tutor', path: '/learn/typing' }]),
      ]} />
      <TypingPage />
    </>
  )
}
