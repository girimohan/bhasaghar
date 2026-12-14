import { publicMetadata } from '@/lib/seo'
import AlphabetPage from '../../student/alphabet/page'

export const metadata = publicMetadata("/learn/alphabet")

export default function LearnAlphabet() {
  return <AlphabetPage />
}
