import { publicMetadata } from '@/lib/seo'
import { ToolJsonLd } from '@/lib/seoJsonLd'
import CulturePage from '../../student/culture/page'

export const metadata = publicMetadata("/learn/culture")

export default function LearnCulture() {
  return <><ToolJsonLd path="/learn/culture" /><CulturePage /></>
}
