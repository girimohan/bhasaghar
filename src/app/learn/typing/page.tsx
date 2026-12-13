import type { Metadata } from 'next'
import { TypingPage } from '@/components/typing/TypingPage'

export const metadata: Metadata = { title: 'Typing tutor' }

export default function LearnTyping() {
  return <TypingPage />
}
