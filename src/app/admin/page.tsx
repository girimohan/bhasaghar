'use client'

import { AccountData } from '@/components/AccountData'
import { getPlatformCounts } from '@/lib/supabase/queries'

export default function AdminDashboard() {
  return <section className="space-y-5"><h1 className="font-display text-3xl">Platform overview</h1>
    <AccountData load={getPlatformCounts}>{counts => <dl className="grid gap-4 sm:grid-cols-3">
      {Object.entries(counts).map(([label,count]) => <div className="card p-5" key={label}>
        <dt className="capitalize">{label}</dt><dd className="text-3xl font-bold">{count}</dd></div>)}</dl>}</AccountData></section>
}
