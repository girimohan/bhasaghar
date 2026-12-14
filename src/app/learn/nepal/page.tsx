import type { Metadata } from 'next'
import { NepalHub } from '@/components/nepal/NepalHub'
import { pageMetadata } from '@/lib/seo/site'
import { JsonLd, breadcrumbs, learningResource } from '@/lib/seo/JsonLd'

const TITLE = 'Explore Nepal: map, anthem, history and heroes'
const DESCRIPTION = 'An interactive guide to Nepal for kids: the national anthem line by line, a map of all 7 provinces and 77 districts, heroes and national symbols, with games.'

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: '/learn/nepal' })

export default function NepalHubRoute() {
  return (
    <>
      <JsonLd data={[
        learningResource({ name: 'Explore Nepal', description: DESCRIPTION, path: '/learn/nepal', type: 'Interactive guide', teaches: 'Nepal\'s geography, history, anthem and national symbols' }),
        breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Explore', path: '/learn' }, { name: 'Explore Nepal', path: '/learn/nepal' }]),
      ]} />
      <NepalHub />
    </>
  )
}
