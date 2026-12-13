'use client'

import { AccountData } from '@/components/AccountData'
import { getBadges } from '@/lib/supabase/queries'

export default function AchievementsPage() {
  return <section className="space-y-4"><h1 className="font-display text-3xl">Your achievements</h1>
    <AccountData load={getBadges}>{badges => badges.length ? badges.map(badge =>
      <article className="card p-5" key={badge.name_en}><h2>{badge.name_en} · {badge.name_ne}</h2><p>{badge.description}</p></article>)
      : <p>Complete your first starter lesson to earn a badge.</p>}</AccountData></section>
}
