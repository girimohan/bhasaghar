import type { Metadata } from 'next'
import AlphabetPage from '../../student/alphabet/page'

export const metadata: Metadata = { title: 'Alphabet' }

export default function LearnAlphabet() {
  return <AlphabetPage />
}
