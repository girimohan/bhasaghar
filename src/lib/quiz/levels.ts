import type { AnyTopicId, LevelId } from './types'

export type QuizLevel = {
  id: LevelId
  emoji: string
  title: string
  ages: string
  grades: string
  detail: string
}

export const QUIZ_LEVELS: QuizLevel[] = [
  { id: 'little', emoji: '🌱', title: 'Little learners', ages: 'Ages 4–6', grades: 'Pre-school & KG', detail: 'Pictures, first letters, colours and counting. Best with a grown-up reading along.' },
  { id: 'primary', emoji: '🌿', title: 'Primary', ages: 'Ages 7–9', grades: 'Grades 1–3', detail: 'Every letter, everyday words, numbers to ten and first phrases.' },
  { id: 'junior', emoji: '🌳', title: 'Upper primary', ages: 'Ages 10–12', grades: 'Grades 4–6', detail: 'Full sentences, places and weather, short stories and festivals.' },
  { id: 'senior', emoji: '🏔️', title: 'Teens & adults', ages: 'Ages 13+', grades: 'Grade 7 and up', detail: 'Respectful forms, past tense, retelling, longer reading and culture.' },
]

export type QuizTopic = { id: AnyTopicId; emoji: string; title: string }

export const QUIZ_TOPICS: QuizTopic[] = [
  { id: 'letters', emoji: 'अ', title: 'Letters' },
  { id: 'words', emoji: '📚', title: 'Words' },
  { id: 'numbers', emoji: '१', title: 'Numbers' },
  { id: 'phrases', emoji: '💬', title: 'Phrases' },
  { id: 'sentences', emoji: '🧩', title: 'Sentences' },
  { id: 'reading', emoji: '📖', title: 'Reading' },
  { id: 'culture', emoji: '🪔', title: 'Culture' },
]
