import { publicMetadata } from '@/lib/seo'
import { NepalHub } from '@/components/nepal/NepalHub'

export const metadata = publicMetadata("/learn/nepal")

export default function NepalPage() {
  return <NepalHub />
}
