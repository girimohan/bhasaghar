'use client'

import { useRouter } from 'next/navigation'
import {
  Home, BookOpen, Type, Layers, Landmark, HelpCircle, Keyboard, Award, LogOut, Mountain,
} from 'lucide-react'
import { PortalAccess } from '@/components/PortalAccess'
import { AppShell, type NavGroup } from '@/components/AppShell'
import { Flag } from 'lucide-react'
import { signOut } from '@/lib/actions'

const GROUPS: NavGroup[] = [
  { title: 'Learn', items: [
    { icon: Home, label: 'Home', href: '/student' },
    { icon: BookOpen, label: 'Lessons', href: '/student/lessons' },
    { icon: Type, label: 'Alphabet', href: '/student/alphabet' },
    { icon: Layers, label: 'Vocabulary', href: '/student/vocabulary' },
    { icon: Landmark, label: 'Culture', href: '/student/culture' },
  ] },
  { title: 'Nepal', items: [
    { icon: Flag, label: 'Explore Nepal', href: '/student/nepal', badge: 'New' },
  ] },
  { title: 'Tools', items: [
    { icon: Keyboard, label: 'Typing tutor', href: '/student/typing', badge: 'New' },
    { icon: HelpCircle, label: 'Language quiz', href: '/student/quiz' },
    { icon: Mountain, label: 'Nepal GK quiz', href: '/student/gk', badge: 'New' },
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
        toolsBase="/student"
        footer={<button className="side-link w-full" onClick={handleSignOut}><LogOut size={17} strokeWidth={1.75} /> Sign out</button>}
      >
        {children}
      </AppShell>
    </PortalAccess>
  )
}
