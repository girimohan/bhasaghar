// The quiz bank: generated questions from the app's word and letter lists,
// plus hand-written questions for each level.

import { GENERATED } from './generated'
import { LITTLE } from './bank-little'
import { PRIMARY } from './bank-primary'
import { JUNIOR } from './bank-junior'
import { SENIOR } from './bank-senior'
import { MORE } from './bank-more'
import type { LevelId, Question, TopicId } from './types'

export * from './types'
export { QUIZ_LEVELS, QUIZ_TOPICS, type QuizLevel, type QuizTopic } from './levels'
export { GK_QUESTIONS, GK_TOPICS, GK_LEVELS } from './gk'

export const QUESTIONS: Question[] = [...LITTLE, ...PRIMARY, ...JUNIOR, ...SENIOR, ...MORE, ...GENERATED]

export function questionsFor(level: LevelId, topic?: TopicId) {
  return QUESTIONS.filter(q => q.level === level && (!topic || q.topic === topic))
}
