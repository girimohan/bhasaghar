import Link from 'next/link'
import { SiteFooter } from '@/components/SiteFooter'

/** Simple public frame for the pages about the site: About, Contact and Privacy. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="landing">
      <header className="landing-nav">
        <Link href="/" className="brand">
          <span className="brand-mark" lang="ne">भ</span>
          <span>BhasaGhar</span>
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          <Link href="/classes" className="nav-link hidden md:inline-flex">Live classes</Link>
          <Link href="/learn" className="nav-link hidden sm:inline-flex">Explore</Link>
          <Link href="/login" className="nav-link">Sign in</Link>
          <Link href="/register" className="btn btn-primary btn-sm">Start free</Link>
        </nav>
      </header>
      <main className="prose-page">{children}</main>
      <SiteFooter />
    </div>
  )
}
