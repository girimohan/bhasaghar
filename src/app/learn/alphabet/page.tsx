import type { Metadata } from 'next'
import AlphabetPage from '../../student/alphabet/page'
import { pageMetadata } from '@/lib/seo/site'
import { JsonLd, breadcrumbs, learningResource } from '@/lib/seo/JsonLd'

const TITLE = 'Nepali alphabet (Devanagari) for kids'
const DESCRIPTION = 'Learn every Nepali vowel and consonant with its sound and an example word, then practise. Free, with no account needed.'

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: '/learn/alphabet' })

export default function AlphabetPageRoute() {
  return (
    <>
      <JsonLd data={[
        learningResource({ name: 'Nepali alphabet', description: DESCRIPTION, path: '/learn/alphabet', type: 'Interactive lesson', teaches: 'The Nepali Devanagari alphabet' }),
        breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Explore', path: '/learn' }, { name: 'Nepali alphabet', path: '/learn/alphabet' }]),
      ]} />
      <AlphabetPage />
    </>
  )
}
