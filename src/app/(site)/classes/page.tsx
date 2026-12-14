import type { Metadata } from 'next'
import Link from 'next/link'
import { CalendarDays, Clock, Users, Video } from 'lucide-react'
import { TrialForm } from './TrialForm'
import { pageMetadata } from '@/lib/seo/site'

export const metadata: Metadata = pageMetadata({
  title: 'Live online Nepali classes for kids',
  description: 'Small, live online Nepali classes for diaspora children aged 6–9. Request a free introductory class from BhasaGhar.',
  path: '/classes',
})

const weeks = [
  { ne: 'नमस्ते', title: 'Say hello', description: 'Greetings, introducing yourself and everyday polite words.' },
  { ne: 'एक, दुई', title: 'Count and play', description: 'Numbers, colours and familiar objects through games.' },
  { ne: 'परिवार', title: 'My family', description: 'Family words and simple sentences to use at home.' },
  { ne: 'मेरो दिन', title: 'Talk about my day', description: 'Daily routines, short questions and speaking practice.' },
]

export default function ClassesPage() {
  return (
    <>
      <p className="eyebrow" lang="ne">नेपाली बोलौँ, सिकौँ!</p>
      <h1>Help your child speak Nepali with confidence.</h1>
      <p className="prose-lead">Live online classes for Nepali children growing up abroad. Learn through conversation, stories, games and simple practice at home.</p>
      <div className="card p-5 mt-6 space-y-4" style={{ background: 'var(--color-soft)' }}>
        <span className="text-sm font-semibold">January 2027 pilot · Beginners aged 6–9</span>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <span className="flex items-center gap-2"><Users size={18} aria-hidden="true" /> Up to 5 children</span>
          <span className="flex items-center gap-2"><Clock size={18} aria-hidden="true" /> 45 min per week</span>
          <span className="flex items-center gap-2"><Video size={18} aria-hidden="true" /> Live on Google Meet</span>
          <span className="flex items-center gap-2"><CalendarDays size={18} aria-hidden="true" /> 4 weekly lessons</span>
        </div>
        <div className="card p-4">
          <div className="font-display font-bold text-3xl">€30 <span className="text-sm font-normal muted">/ 4 lessons per child</span></div>
          <div className="muted text-sm mt-1">First 25-minute introductory class is free. No subscription or obligation.</div>
        </div>
        <a href="#trial" className="btn btn-primary w-full" style={{ textDecoration: 'none' }}>Request a free trial</a>
        <p className="muted text-sm">Times are arranged around participating families. Registration is an expression of interest, not a confirmed seat.</p>
      </div>

      <h2>What we&apos;ll learn together</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {weeks.map((week, index) => (
          <div className="card p-4" key={week.title}>
            <span className="muted text-xs">WEEK {index + 1}</span>
            <div className="nepali-text text-xl font-bold mt-1" lang="ne">{week.ne}</div>
            <strong>{week.title}</strong>
            <p className="muted text-sm">{week.description}</p>
          </div>
        ))}
      </div>
      <p className="mt-4">Children can practise between classes using BhasaGhar&apos;s <Link href="/learn">free learning tools</Link>. Parents will receive a short progress update after the four-lesson course.</p>

      <h2 id="trial" className="scroll-mt-6">Request your free introductory class</h2>
      <p>Parents and guardians: tell us a little about your child&apos;s current Nepali level and your availability. We&apos;ll contact you with the proposed times.</p>
      <TrialForm />

      <h2>Good to know</h2>
      <div className="space-y-2">
        <details className="card p-4"><summary className="font-semibold cursor-pointer">Does my child need to read Nepali already?</summary><p className="mt-2 text-sm">No. This beginner class starts with listening and speaking. English explanations can be used when helpful.</p></details>
        <details className="card p-4"><summary className="font-semibold cursor-pointer">How do online lessons work?</summary><p className="mt-2 text-sm">A parent receives a private Google Meet invitation. Children need a device with audio and internet, and a grown-up nearby to help. Classes are not recorded.</p></details>
        <details className="card p-4"><summary className="font-semibold cursor-pointer">When and how do I pay?</summary><p className="mt-2 text-sm">There is nothing to pay for the trial. If you choose to join the course after the trial, we will confirm the dates and payment instructions by email before you commit.</p></details>
      </div>
      <p className="muted text-sm mt-5">Have another question? <Link href="/contact">Contact BhasaGhar</Link>.</p>
    </>
  )
}
