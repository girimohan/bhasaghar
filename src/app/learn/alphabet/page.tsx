import { publicMetadata } from '@/lib/seo'
import { ToolJsonLd } from '@/lib/seoJsonLd'
import AlphabetPage from '../../student/alphabet/page'

export const metadata = publicMetadata("/learn/alphabet")

export default function LearnAlphabet() {
  return <><ToolJsonLd path="/learn/alphabet" /><AlphabetPage /></>
}
