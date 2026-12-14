import { publicMetadata } from '@/lib/seo'
import { ToolJsonLd } from '@/lib/seoJsonLd'
import { TypingPage } from '@/components/typing/TypingPage'

export const metadata = publicMetadata("/learn/typing")

export default function LearnTyping() {
  return <><ToolJsonLd path="/learn/typing" /><TypingPage /></>
}
