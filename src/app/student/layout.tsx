'use client'

import { useRouter } from 'next/navigation'
import {
  Home, BookOpen, Type, Layers, Landmark, HelpCircle, Keyboard, Award, LogOut,
} from 'lucide-react'
import { PortalAccess } from '@/components/PortalAccess'
import { AppShell, type NavGroup } from '@/components/AppShell'
import { signOut } from '@/lib/supabase/queries'

const GROUPS: NavGroup[] = [
  { title: 'Learn', items: [
    { icon: Home, label: 'Home', href: '/student' },
    { icon: BookOpen, label: 'Lessons', href: '/student/lessons' },
    { icon: Type, label: 'Alphabet', href: '/student/alphabet' },
    { icon: Layers, label: 'Vocabulary', href: '/student/vocabulary' },
    { icon: Landmark, label: 'Culture', href: '/student/culture' },
  ] },
  { title: 'Tools', items: [
    { icon: Keyboard, label: 'Typing tutor', href: '/student/typing', badge: 'New' },
    { icon: HelpCircle, label: 'Practice quiz', href: '/student/quiz' },
  ] },
  { title: 'Progress', items: [
    { icon: Award, label: 'Achievements', href: '/student/achievements' },
  ] },
]

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  async function handleSignOut() {
    await signOut()
    router.push('/login')
  }
  return (
    <PortalAccess role="student">
      <AppShell
        groups={GROUPS}
        root="/student"
        footer={<button className="side-link w-full" onClick={handleSignOut}><LogOut size={17} strokeWidth={1.75} /> Sign out</button>}
      >
        {children}
      </AppShell>
    </PortalAccess>
  )
}
