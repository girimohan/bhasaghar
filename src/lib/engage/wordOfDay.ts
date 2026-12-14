import { VOCAB_DATA } from '@/lib/content/vocabulary'
import { localDay } from './progress'

/**
 * One vocabulary word per calendar day, the same for everyone on that date. Stepping by 37
 * (which shares no factor with the list length) visits every word before any repeats and
 * mixes the categories, so two days in a row rarely share a topic.
 */
export function wordOfDay(day = localDay()) {
  const [y, m, d] = day.split('-').map(Number)
  const dayNumber = Math.floor(Date.UTC(y, m - 1, d) / 86_400_000)
  const step = VOCAB_DATA.length % 37 === 0 ? 1 : 37
  return VOCAB_DATA[(dayNumber * step) % VOCAB_DATA.length]
}
