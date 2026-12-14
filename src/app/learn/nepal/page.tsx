import type { Metadata } from 'next'
import { NepalHub } from '@/components/nepal/NepalHub'

export const metadata: Metadata = { title: 'Explore Nepal' }

export default function NepalPage() {
  return <NepalHub />
}
