'use client'

import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { AnthemExplorer } from './AnthemExplorer'
import { HistoryExplorer } from './HistoryExplorer'
import { MapExplorer } from './MapExplorer'
import { PeopleExplorer } from './PeopleExplorer'
import { SymbolsExplorer } from './SymbolsExplorer'
import { useBase } from './games'
import { NEPAL_SECTIONS, type NepalSlug as Slug } from '@/lib/nepal/sections'
import { NepalHead as Head } from './NepalHub'




const PAGES: Record<Slug, { body: () => JSX.Element; intro: string }> = {
  anthem: { body: AnthemExplorer, intro: 'Nepal\'s national anthem since 2007. Learn what each line means, then test yourself.' },
  map: { body: MapExplorer, intro: 'Tap a province to zoom in, tap a district to see its headquarters, then play to earn stars.' },
  history: { body: HistoryExplorer, intro: 'Older maps and books use zones and development regions. See how they fit with today\'s provinces.' },
  heroes: { body: PeopleExplorer, intro: 'Meet the people Nepal remembers, from the Buddha to the first Nepali woman on Everest.' },
  symbols: { body: SymbolsExplorer, intro: 'The symbols that stand for Nepal, and a few facts worth knowing.' },
}

export function NepalSection({ slug }: { slug: Slug }) {
  const base = useBase()
  const section = NEPAL_SECTIONS.find(s => s.slug === slug)!
  const { body: Body, intro } = PAGES[slug]
  const index = NEPAL_SECTIONS.findIndex(s => s.slug === slug)
  const next = NEPAL_SECTIONS[(index + 1) % NEPAL_SECTIONS.length]
  return (
    <div className="page">
      <div>
        <Link href={`${base}/nepal`} className="btn btn-ghost btn-sm -ml-3"><ArrowLeft size={15} /> Explore Nepal</Link>
        <Head ne={section.ne} title={section.title}>{intro}</Head>
      </div>
      <Body />
      <Link href={`${base}/nepal/${next.slug}`} className="list-row list">
        <span className="text-2xl" aria-hidden="true">{next.emoji}</span>
        <span className="flex-1"><span className="block text-xs muted">Next</span><strong>{next.title}</strong></span>
        <ArrowRight size={16} className="muted" />
      </Link>
    </div>
  )
}
