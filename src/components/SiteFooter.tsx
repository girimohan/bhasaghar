import Link from 'next/link'

/** Site-wide footer: the mission, the tools and the pages about the site. */
export function SiteFooter({ base = '/learn' }: {
  /** Where tool links point: the public /learn area, or /student for signed-in learners. */
  base?: '/learn' | '/student'
}) {
  const tools = [
    { label: 'Typing tutor', href: `${base}/typing` },
    { label: 'Language quiz', href: `${base}/quiz` },
    { label: 'Nepal GK quiz', href: `${base}/gk` },
    { label: 'Explore Nepal', href: `${base}/nepal` },
  ]
  const site = [
    { label: 'Live classes', href: '/classes' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Privacy', href: '/privacy' },
  ]
  return (
    <footer className="site-foot">
      <div className="site-foot-grid">
        <div className="site-foot-mission">
          <Link href="/" className="brand">
            <span className="brand-mark" lang="ne">भ</span>
            <span>BhasaGhar</span>
          </Link>
          <p className="muted text-sm">
            Helping Nepali children around the world read, write and love their language with free practice and optional live classes.
          </p>
        </div>
        <nav aria-label="Tools">
          <p className="section-title">Tools</p>
          <ul>{tools.map(link => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}</ul>
        </nav>
        <nav aria-label="About BhasaGhar">
          <p className="section-title">BhasaGhar</p>
          <ul>{site.map(link => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}</ul>
        </nav>
      </div>
      <div className="site-foot-base">
        <span>© {new Date().getFullYear()} BhasaGhar</span>
        <span lang="ne">नेपाली भाषा, घरैमा</span>
      </div>
    </footer>
  )
}
