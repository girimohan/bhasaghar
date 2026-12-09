'use client'

import { useState } from 'react'
import Link from 'next/link'
import { PortalAccess } from '@/components/PortalAccess'
import { usePathname, useRouter } from 'next/navigation'
import {
  LayoutDashboard, Users, ClipboardList, BookOpen,
  BarChart2, Settings, LogOut, Menu, X, Bell
} from 'lucide-react'
import { signOut } from '@/lib/supabase/queries'

const NAV = [
  { icon: LayoutDashboard, label: 'Dashboard',   href: '/teacher' },
]

export default function TeacherLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [mobileOpen, setMobileOpen] = useState(false)

  async function handleSignOut() {
    await signOut()
    router.push('/login')
  }

  const Sidebar = () => (
    <div className="flex flex-col h-full">
      <div className="p-5 border-b" style={{ borderColor: 'var(--color-border)' }}>
        <Link href="/" className="flex items-center gap-2.5">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold nepali-text"
            style={{ background: 'linear-gradient(135deg, #003893, #001a4d)' }}
          >
            न
          </div>
          <div>
            <div className="font-display font-bold" style={{ color: 'var(--color-text)' }}>Nepali Siksha</div>
            <div className="text-xs font-medium" style={{ color: '#003893' }}>Teacher Portal</div>
          </div>
        </Link>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {NAV.map(item => {
          const Icon = item.icon
          const active = pathname === item.href || (item.href !== '/teacher' && pathname.startsWith(item.href))
          return (
            <Link
              key={item.href}
              href={item.href} onClick={() => setMobileOpen(false)}
              className={`sidebar-nav-item ${active ? 'active' : ''}`}
              style={active ? { color: '#003893', background: 'rgba(0,56,147,0.08)' } : {}}
            >
              <Icon size={19} />
              {item.label}
            </Link>
          )
        })}
      </nav>

      <div className="p-3 border-t space-y-0.5" style={{ borderColor: 'var(--color-border)' }}>
        
        <button className="sidebar-nav-item w-full text-left" onClick={handleSignOut}>
          <LogOut size={19} />
          Sign out
        </button>
      </div>
    </div>
  )

  return (
    <PortalAccess role="teacher"><div className="dashboard-grid">
      <aside className="sidebar hidden lg:flex">
        <Sidebar />
      </aside>

      {/* Mobile header */}
      <div
        className="lg:hidden fixed top-0 left-0 right-0 z-50 h-14 flex items-center justify-between px-4 border-b"
        style={{ background: 'white', borderColor: 'var(--color-border)' }}
      >
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold nepali-text text-sm"
            style={{ background: 'linear-gradient(135deg, #003893, #001a4d)' }}>
            न
          </div>
          <span className="font-display font-bold" style={{ color: 'var(--color-text)' }}>Teacher Portal</span>
        </Link>
        <button className="btn btn-ghost p-2" aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40" onClick={() => setMobileOpen(false)}>
          <div className="absolute inset-0 bg-black/20" />
          <aside className="absolute left-0 top-14 bottom-0 w-72 bg-white shadow-xl overflow-y-auto"
            onClick={e => e.stopPropagation()}>
            <Sidebar />
          </aside>
        </div>
      )}

      <main className="min-h-screen overflow-x-hidden lg:pt-0 pt-14" style={{ background: 'var(--color-bg)' }}>
        {children}
      </main>
    </div></PortalAccess>
  )
}
