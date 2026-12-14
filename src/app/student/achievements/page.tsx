'use client'

import { AccountData } from '@/components/AccountData'
import { BadgeShelf, TodayPanel } from '@/components/engage/TodayPanel'
import { getBadges } from '@/lib/actions'
import { useProgress } from '@/lib/engage/useProgress'

export default function AchievementsPage() {
  const progress = useProgress()
  return <section className="page !gap-6"><header className="page-head"><p className="eyebrow" lang="ne">पुरस्कार</p><h1>Your achievements</h1></header>
    <TodayPanel />
    <section className="space-y-3">
      <h2 className="section-title">Practice badges</h2>
      <p className="text-sm muted">Earned with games, quizzes and typing. Saved on this device.</p>
      {progress && <BadgeShelf progress={progress} />}
    </section>
    <section className="space-y-3">
      <h2 className="section-title">Lesson badges</h2>
      <AccountData load={getBadges}>{badges => badges.length ? badges.map(badge =>
        <article className="card p-5" key={badge.name_en}><h2>{badge.name_en} · {badge.name_ne}</h2><p>{badge.description}</p></article>)
        : <p>Complete your first starter lesson to earn a badge.</p>}</AccountData>
    </section></section>
}
