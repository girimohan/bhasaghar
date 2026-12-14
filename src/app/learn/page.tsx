import { publicMetadata } from '@/lib/seo'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { CHAPTERS, TOOLS } from '@/lib/contents'
import { TodayPanel } from '@/components/engage/TodayPanel'

export const metadata = publicMetadata("/learn")

export default function LearnOverview() {
  return (
    <div className="page">
      <header className="page-head">
        <p className="eyebrow" lang="ne">सुरु गरौँ</p>
        <h1>Explore free Nepali learning tools</h1>
        <p className="muted">Everything here works without an account. Sign up to follow the lessons and keep your progress.</p>
      </header>

      <TodayPanel />

      <section className="space-y-3">
        <h2 className="section-title">Chapters</h2>
        <div className="list">
          {CHAPTERS.map(item => (
            <Link key={item.href} href={item.href} className="list-row">
              <span lang="ne" className="list-mark">{item.ne.slice(0, 1)}</span>
              <span className="flex-1"><strong>{item.title}</strong><span className="block muted text-sm">{item.detail}</span></span>
              <ArrowRight size={16} className="muted" />
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="section-title">Tools</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {TOOLS.map(tool => (
            <Link key={tool.href} href={tool.href} className="tile">
              <span className="text-2xl" aria-hidden="true">{tool.emoji}</span>
              <strong>{tool.title}</strong>
              <span className="muted text-sm">{tool.detail}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
