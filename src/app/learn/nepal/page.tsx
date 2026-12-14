import { publicMetadata } from '@/lib/seo'
import { ToolJsonLd } from '@/lib/seoJsonLd'
import { NepalHub } from '@/components/nepal/NepalHub'

export const metadata = publicMetadata("/learn/nepal")

export default function NepalPage() {
  return <><ToolJsonLd path="/learn/nepal" /><NepalHub /></>
}
