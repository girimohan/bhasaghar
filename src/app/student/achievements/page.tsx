'use client'

import { AccountData } from '@/components/AccountData'
import { getBadges } from '@/lib/supabase/queries'

export default function AchievementsPage() {
  return <section className="page !gap-4"><header className="page-head"><p className="eyebrow" lang="ne">पुरस्कार</p><h1>Your achievements</h1></header>
    <AccountData load={getBadges}>{badges => badges.length ? badges.map(badge =>
      <article className="card p-5" key={badge.name_en}><h2>{badge.name_en} · {badge.name_ne}</h2><p>{badge.description}</p></article>)
      : <p>Complete your first starter lesson to earn a badge.</p>}</AccountData></section>
}
