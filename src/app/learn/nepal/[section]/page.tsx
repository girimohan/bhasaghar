import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { NepalSection } from '@/components/nepal/NepalPages'
import { NEPAL_SECTIONS, type NepalSlug } from '@/lib/nepal/sections'
import { pageMetadata } from '@/lib/seo/site'
import { JsonLd, breadcrumbs, learningResource } from '@/lib/seo/JsonLd'

type Params = { params: Promise<{ section: string }> }

export function generateStaticParams() {
  return NEPAL_SECTIONS.map(s => ({ section: s.slug }))
}

// What people search for, which is more specific than the section's short name.
const SEARCH_TITLES: Record<NepalSlug, string> = {
  anthem: 'Nepal national anthem for kids: Sayaun Thunga Phulka',
  map: 'Map of Nepal: 7 provinces and 77 districts',
  history: 'Nepal\'s 14 zones and 5 development regions',
  heroes: 'National heroes and famous Nepalis for kids',
  symbols: 'National symbols of Nepal and fast facts',
}

const describe = (detail: string) => `${detail} Free for kids, with games and no account needed.`

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { section } = await params
  const found = NEPAL_SECTIONS.find(s => s.slug === section)
  if (!found) return { title: 'Explore Nepal' }
  return pageMetadata({ title: SEARCH_TITLES[found.slug], description: describe(found.detail), path: `/learn/nepal/${found.slug}` })
}

export default async function NepalSectionPage({ params }: Params) {
  const { section } = await params
  const found = NEPAL_SECTIONS.find(s => s.slug === section)
  if (!found) notFound()
  const path = `/learn/nepal/${found.slug}`
  return (
    <>
      <JsonLd data={[
        learningResource({ name: found.title, description: describe(found.detail), path, type: 'Interactive guide', teaches: SEARCH_TITLES[found.slug] }),
        breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Explore Nepal', path: '/learn/nepal' }, { name: found.title, path }]),
      ]} />
      <NepalSection slug={found.slug} />
    </>
  )
}
