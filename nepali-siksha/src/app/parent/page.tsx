'use client'

import { AccountData } from '@/components/AccountData'
import { getFamily } from '@/lib/supabase/queries'

export default function ParentDashboard() {
  return <section className="space-y-4"><h1 className="font-display text-3xl">Family progress</h1>
    <AccountData load={getFamily}>{family => family.length ? family.map(({student_id, learner}) =>
      <article key={student_id} className="card p-5"><h2 className="font-bold">{learner.full_name}</h2>
        <p>{learner.student_profiles?.total_xp ?? 0} XP · {learner.student_profiles?.current_streak ?? 0} day streak</p></article>)
      : <p>No learners are linked to your account yet. Ask your programme administrator to connect your family.</p>}</AccountData>
  </section>
}
