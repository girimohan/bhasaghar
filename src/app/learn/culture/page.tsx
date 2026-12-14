import type { Metadata } from 'next'
import CulturePage from '../../student/culture/page'
import { pageMetadata } from '@/lib/seo/site'
import { JsonLd, breadcrumbs, learningResource } from '@/lib/seo/JsonLd'

const TITLE = 'Nepali culture and festivals for kids'
const DESCRIPTION = 'Discover Dashain, Tihar, Nepali food and family traditions, each with the key Nepali words. Short, friendly reads for children.'

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: '/learn/culture' })

export default function CulturePageRoute() {
  return (
    <>
      <JsonLd data={[
        learningResource({ name: 'Nepali culture', description: DESCRIPTION, path: '/learn/culture', type: 'Reading', teaches: 'Nepali festivals, food and traditions' }),
        breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Explore', path: '/learn' }, { name: 'Nepali culture', path: '/learn/culture' }]),
      ]} />
      <CulturePage />
    </>
  )
}
