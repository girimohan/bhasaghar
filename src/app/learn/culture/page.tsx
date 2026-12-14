import { publicMetadata } from '@/lib/seo'
import CulturePage from '../../student/culture/page'

export const metadata = publicMetadata("/learn/culture")

export default function LearnCulture() {
  return <CulturePage />
}
