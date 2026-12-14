'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, type LucideIcon } from 'lucide-react'
import { StreakPill } from '@/components/engage/TodayPanel'
import { SiteFooter } from '@/components/SiteFooter'

export type NavItem = { icon: LucideIcon; label: string; href: string; badge?: string }
export type NavGroup = { title: string; items: NavItem[] }

function Brand() {
  return (
    <Link href="/" className="brand">
      <span className="brand-mark" lang="ne">भ</span>
      <span>BhasaGhar</span>
    </Link>
  )
}

/** Minimal app frame: a grouped sidebar on desktop, a slide-over menu on phones. */
export function AppShell({ groups, root, footer, toolsBase = '/learn', children }: {
  groups: NavGroup[]
  /** Where the site footer's tool links point. */
  toolsBase?: '/learn' | '/student'
  /** The section's home route, which is active only on an exact match. */
  root: string
  footer?: React.ReactNode
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [pathname])

  const isActive = (href: string) => href === root ? pathname === href : pathname.startsWith(href)

  const nav = (
    <nav className="side-nav" aria-label="Main">
      {groups.map(group => (
        <div key={group.title} className="side-group">
          <p className="side-title">{group.title}</p>
          {group.items.map(item => {
            const Icon = item.icon
            const active = isActive(item.href)
            return (
              <Link key={item.href} href={item.href} scroll onClick={() => { setOpen(false); if (pathname === item.href && window.matchMedia('(max-width: 1023px)').matches) window.scrollTo({ top: 0, behavior: 'instant' }) }} className={`side-link ${active ? 'active' : ''}`} aria-current={active ? 'page' : undefined}>
                <Icon size={17} strokeWidth={1.75} />
                <span>{item.label}</span>
                {item.badge && <span className="side-badge">{item.badge}</span>}
              </Link>
            )
          })}
        </div>
      ))}
    </nav>
  )

  return (
    <div className="shell">
      <aside className="shell-side">
        <div className="shell-brand"><Brand /><StreakPill /></div>
        {nav}
        {footer && <div className="shell-foot">{footer}</div>}
      </aside>

      <header className="shell-top">
        <Brand />
        <button className="btn btn-ghost p-2" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>
      {open && (
        <div className="shell-drawer" onClick={() => setOpen(false)}>
          <aside onClick={event => event.stopPropagation()}>
            {nav}
            {footer && <div className="shell-foot">{footer}</div>}
          </aside>
        </div>
      )}

      <main className="shell-main">
        {children}
        <SiteFooter base={toolsBase} />
      </main>
    </div>
  )
}
