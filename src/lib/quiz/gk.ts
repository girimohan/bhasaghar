// The Nepal general-knowledge bank: its own questions and topics, played with the
// same levels and round mechanics as the language quiz.
//
// Sources: facts were checked against open, freely licensed references, mainly
// Wikipedia (CC BY-SA) articles and their citations, plus news reports for recent
// events. Questions and explanations are written in our own words.

import { GK_LITTLE } from './gk-little'
import { GK_PRIMARY } from './gk-primary'
import { GK_JUNIOR } from './gk-junior'
import { GK_SENIOR } from './gk-senior'
import { GK_LITTLE_2 } from './gk-little-2'
import { GK_PRIMARY_2 } from './gk-primary-2'
import { GK_JUNIOR_2 } from './gk-junior-2'
import { GK_SENIOR_2 } from './gk-senior-2'
import type { QuizLevel, QuizTopic } from './levels'
import { QUIZ_LEVELS } from './levels'
import type { Question } from './types'

export const GK_QUESTIONS: Question[] = [
  ...GK_LITTLE, ...GK_LITTLE_2, ...GK_PRIMARY, ...GK_PRIMARY_2,
  ...GK_JUNIOR, ...GK_JUNIOR_2, ...GK_SENIOR, ...GK_SENIOR_2,
]

export const GK_TOPICS: QuizTopic[] = [
  { id: 'symbols', emoji: '🇳🇵', title: 'National symbols' },
  { id: 'geography', emoji: '🏔️', title: 'Geography' },
  { id: 'nature', emoji: '🦏', title: 'Nature & wildlife' },
  { id: 'history', emoji: '📜', title: 'History' },
  { id: 'culture', emoji: '🪔', title: 'Culture & festivals' },
  { id: 'heritage', emoji: '🛕', title: 'Heritage sites' },
  { id: 'people', emoji: '🧑‍🎓', title: 'People' },
  { id: 'civics', emoji: '🏛️', title: 'Country & government' },
  { id: 'science', emoji: '🔬', title: 'Science & economy' },
  { id: 'sports', emoji: '🏏', title: 'Sports' },
]

const GK_DETAIL: Record<string, string> = {
  little: 'Flag, animals, festivals and food, with pictures. Best with a grown-up reading along.',
  primary: 'National symbols, rivers and mountains, festivals, food and famous people.',
  junior: 'Provinces, parks and wildlife, heritage sites, history and sport.',
  senior: 'Constitution and government, modern history, literature, science and economy.',
}

export const GK_LEVELS: QuizLevel[] = QUIZ_LEVELS.map(level => ({ ...level, detail: GK_DETAIL[level.id] ?? level.detail }))
