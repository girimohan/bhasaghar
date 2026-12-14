import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { NepalSection } from '@/components/nepal/NepalPages'
import { NEPAL_SECTIONS } from '@/lib/nepal/sections'

type Params = { params: Promise<{ section: string }> }

export function generateStaticParams() {
  return NEPAL_SECTIONS.map(s => ({ section: s.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { section } = await params
  return { title: NEPAL_SECTIONS.find(s => s.slug === section)?.title ?? 'Explore Nepal' }
}

export default async function NepalSectionPage({ params }: Params) {
  const { section } = await params
  const found = NEPAL_SECTIONS.find(s => s.slug === section)
  if (!found) notFound()
  return <NepalSection slug={found.slug} />
}
