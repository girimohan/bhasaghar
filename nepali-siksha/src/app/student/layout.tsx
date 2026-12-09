'use client'

import { useState } from 'react'
import Link from 'next/link'
import { PortalAccess } from '@/components/PortalAccess'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard, BookOpen, Type, Layers, Award, Settings,
  Bell, LogOut, Menu, X, Flame, Star, ChevronRight
} from 'lucide-react'
import { signOut } from '@/lib/supabase/queries'
import { useRouter } from 'next/navigation'

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: 'Dashboard',     href: '/student' },
  { icon: BookOpen,        label: 'Lessons',       href: '/student/lessons' },
  { icon: Type,            label: 'Alphabet',      href: '/student/alphabet' },
  { icon: Layers,          label: 'Vocabulary',    href: '/student/vocabulary' },
  { icon: BookOpen, label: 'Practice quiz', href: '/student/quiz' },
  { icon: BookOpen, label: 'Culture', href: '/student/culture' },
  { icon: Award,           label: 'Achievements',  href: '/student/achievements' },
]

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [mobileOpen, setMobileOpen] = useState(false)

  async function handleSignOut() {
    await signOut()
    router.push('/login')
  }

  return (
    <PortalAccess role="student"><div className="dashboard-grid">
      {/* ── SIDEBAR (desktop) ── */}
      <aside className="sidebar hidden lg:flex">
        <div className="p-5 border-b" style={{ borderColor: 'var(--color-border)' }}>
          <Link href="/" className="flex items-center gap-2.5">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-sm nepali-text"
              style={{ background: 'linear-gradient(135deg, #DC143C, #D4831A)' }}
            >
              न
            </div>
            <div>
              <div className="font-display font-bold text-base" style={{ color: 'var(--color-text)' }}>
                Nepali Siksha
              </div>
              <div className="nepali-text text-xs" style={{ color: 'var(--color-text-muted)' }}>
                नेपाली शिक्षा
              </div>
            </div>
          </Link>
        </div>

        {/* Nav items */}
        <nav className="flex-1 px-3 space-y-0.5">
          {NAV_ITEMS.map(item => {
            const Icon = item.icon
            const active = pathname === item.href || (item.href !== '/student' && pathname.startsWith(item.href))
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`sidebar-nav-item ${active ? 'active' : ''}`}
              >
                <Icon size={19} />
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Bottom */}
        <div className="p-3 border-t space-y-0.5" style={{ borderColor: 'var(--color-border)' }}>
          
          <button className="sidebar-nav-item w-full text-left" onClick={handleSignOut}>
            <LogOut size={19} />
            Sign out
          </button>
        </div>
      </aside>

      {/* ── MOBILE TOPBAR ── */}
      <div
        className="lg:hidden fixed top-0 left-0 right-0 z-50 h-14 flex items-center justify-between px-4 border-b"
        style={{ background: 'white', borderColor: 'var(--color-border)' }}
      >
        <Link href="/" className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm nepali-text"
            style={{ background: 'linear-gradient(135deg, #DC143C, #D4831A)' }}
          >
            न
          </div>
          <span className="font-display font-bold" style={{ color: 'var(--color-text)' }}>Nepali Siksha</span>
        </Link>
        <div className="flex items-center gap-2">
          
          <button className="btn btn-ghost p-2" aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40" onClick={() => setMobileOpen(false)}>
          <div className="absolute inset-0 bg-black/20" />
          <aside
            className="absolute left-0 top-14 bottom-0 w-72 shadow-xl overflow-y-auto"
            style={{ background: 'white' }}
            onClick={e => e.stopPropagation()}
          >
            <nav className="p-3 space-y-0.5 mt-2">
              {NAV_ITEMS.map(item => {
                const Icon = item.icon
                const active = pathname === item.href
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`sidebar-nav-item ${active ? 'active' : ''}`}
                    onClick={() => setMobileOpen(false)}
                  >
                    <Icon size={19} />
                    {item.label}
                  </Link>
                )
              })}
            <button className="sidebar-nav-item" onClick={handleSignOut}>Sign out</button>
            </nav>
          </aside>
        </div>
      )}

      {/* ── MAIN CONTENT ── */}
      <main
        className="min-h-screen overflow-x-hidden lg:pt-0 pt-14"
        style={{ background: 'var(--color-bg)' }}
      >
        {children}
      </main>
    </div></PortalAccess>
  )
}
