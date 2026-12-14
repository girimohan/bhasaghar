import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { CHAPTERS, TOOLS } from '@/lib/contents'
import { SiteFooter } from '@/components/SiteFooter'
import { SITE_DESCRIPTION, pageMetadata } from '@/lib/seo/site'
import { JsonLd, organization, website } from '@/lib/seo/JsonLd'

export const metadata: Metadata = pageMetadata({
  title: 'BhasaGhar: Learn Nepali online for kids',
  description: SITE_DESCRIPTION,
  path: '/',
  absoluteTitle: true,
})

const ROLES = [
  { title: 'Students', detail: 'Follow the lessons, earn XP and keep a daily streak.', href: '/register?role=student' },
  { title: 'Parents', detail: 'See the progress of the children linked to you.', href: '/register?role=parent' },
  { title: 'Teachers', detail: 'Create classrooms for your Nepali class.', href: '/register?role=teacher' },
]

export default function HomePage() {
  return (
    <div className="landing">
      <JsonLd data={[organization(), website()]} />
      <header className="landing-nav">
        <Link href="/" className="brand">
          <span className="brand-mark" lang="ne">भ</span>
          <span>BhasaGhar</span>
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          <Link href="/learn" className="nav-link hidden sm:inline-flex">Explore</Link>
          <Link href="/learn/typing" className="nav-link hidden sm:inline-flex">Typing tutor</Link>
          <Link href="/classes" className="nav-link hidden md:inline-flex">Live classes</Link>
          <Link href="/about" className="nav-link hidden lg:inline-flex">About</Link>
          <Link href="/login" className="nav-link">Sign in</Link>
          <Link href="/register" className="btn btn-primary btn-sm">Start free</Link>
        </nav>
      </header>

      <main>
        <section className="hero">
          <p className="eyebrow" lang="ne">भाषाघर</p>
          <h1>Learn Nepali, <br className="hidden sm:block" />one letter at a time.</h1>
          <p className="hero-sub">
            Short lessons, an alphabet explorer, flashcards and a typing tutor
            for Nepali children growing up around the world.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/learn" className="btn btn-primary">Start exploring <ArrowRight size={16} /></Link>
            <Link href="/learn/typing" className="btn btn-secondary">⌨️ Try the typing tutor</Link>
            <Link href="/classes" className="btn btn-secondary">Live Nepali classes <ArrowRight size={16} /></Link>
          </div>
          <p className="hero-letters" lang="ne" aria-hidden="true" data-letters="अ आ इ ई उ क ख ग घ" />
        </section>

        <section className="landing-section" aria-labelledby="live-class-offer">
          <div className="card p-5 sm:p-6 grid gap-3" style={{ background: 'var(--color-soft)' }}>
            <p className="eyebrow" lang="ne">सँगै सिकौँ!</p>
            <h2 id="live-class-offer" className="font-display text-2xl font-bold">Live Nepali classes for kids</h2>
            <p className="muted text-sm">Small online groups for ages 6–9, one lesson per week. Try a free introductory class, then join four lessons for €30 per child.</p>
            <div><Link href="/classes" className="btn btn-primary">Find out more <ArrowRight size={16} /></Link></div>
          </div>
        </section>

        <section className="landing-section">
          <h2 className="section-title">Inside</h2>
          <div className="list">
            {CHAPTERS.map(item => (
              <Link key={item.href} href={item.href} className="list-row">
                <span lang="ne" className="list-mark" aria-hidden="true">{item.ne.slice(0, 1)}</span>
                <span className="flex-1"><strong>{item.title}</strong> <span lang="ne" className="muted text-sm">{item.ne}</span>
                  <span className="block muted text-sm">{item.detail}</span></span>
                <ArrowRight size={16} className="muted" />
              </Link>
            ))}
          </div>
        </section>

        <section className="landing-section">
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

        <section className="landing-section">
          <h2 className="section-title">For families and classrooms</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {ROLES.map(role => (
              <Link key={role.title} href={role.href} className="tile">
                <strong>{role.title}</strong>
                <span className="muted text-sm">{role.detail}</span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
