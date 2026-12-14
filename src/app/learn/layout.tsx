'use client'

import Link from 'next/link'
import { Compass, Type, Layers, Landmark, HelpCircle, Keyboard, BookOpen, Mountain } from 'lucide-react'
import { AppShell, type NavGroup } from '@/components/AppShell'
import { Flag } from 'lucide-react'

const GROUPS: NavGroup[] = [
  { title: 'Explore', items: [
    { icon: Compass, label: 'Overview', href: '/learn' },
    { icon: Type, label: 'Alphabet', href: '/learn/alphabet' },
    { icon: Layers, label: 'Vocabulary', href: '/learn/vocabulary' },
    { icon: Landmark, label: 'Culture', href: '/learn/culture' },
  ] },
  { title: 'Nepal', items: [
    { icon: Flag, label: 'Explore Nepal', href: '/learn/nepal', badge: 'New' },
  ] },
  { title: 'Tools', items: [
    { icon: Keyboard, label: 'Typing tutor', href: '/learn/typing', badge: 'New' },
    { icon: HelpCircle, label: 'Language quiz', href: '/learn/quiz' },
    { icon: Mountain, label: 'Nepal GK quiz', href: '/learn/gk', badge: 'New' },
  ] },
  { title: 'With an account', items: [
    { icon: BookOpen, label: '38 lessons', href: '/register?role=student' },
  ] },
]

export default function LearnLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell
      groups={GROUPS}
      root="/learn"
      footer={<div className="grid gap-2">
        <Link href="/register" className="btn btn-primary w-full">Create a free account</Link>
        <Link href="/login" className="btn btn-ghost w-full">Sign in</Link>
      </div>}
    >
      {children}
    </AppShell>
  )
}
