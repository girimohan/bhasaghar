import type { Metadata } from 'next'
import { isPublicSeoPath, publicMetadata } from '@/lib/seo'
import { ToolJsonLd } from '@/lib/seoJsonLd'
import { notFound } from 'next/navigation'
import { NepalSection } from '@/components/nepal/NepalPages'
import { NEPAL_SECTIONS } from '@/lib/nepal/sections'

type Params = { params: Promise<{ section: string }> }

export function generateStaticParams() {
  return NEPAL_SECTIONS.map(s => ({ section: s.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { section } = await params
  const path = '/learn/nepal/' + section
  return NEPAL_SECTIONS.some(s => s.slug === section) && isPublicSeoPath(path)
    ? publicMetadata(path)
    : { title: 'Page not found', robots: { index: false, follow: false } }
}

export default async function NepalSectionPage({ params }: Params) {
  const { section } = await params
  const found = NEPAL_SECTIONS.find(s => s.slug === section)
  if (!found) notFound()
  const path = '/learn/nepal/' + found.slug
  return <>{isPublicSeoPath(path) && <ToolJsonLd path={path} />}<NepalSection slug={found.slug} /></>
}
