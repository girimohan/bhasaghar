import type { Metadata } from 'next'
import CulturePage from '../../student/culture/page'

export const metadata: Metadata = { title: 'Culture' }

export default function LearnCulture() {
  return <CulturePage />
}
