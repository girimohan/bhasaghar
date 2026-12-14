import { publicMetadata } from '@/lib/seo'
import { TypingPage } from '@/components/typing/TypingPage'

export const metadata = publicMetadata("/learn/typing")

export default function LearnTyping() {
  return <TypingPage />
}
