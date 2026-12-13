import type { ChoiceQuestion, LevelId, OrderQuestion, TopicId } from './types'

type Extra = { show?: string; passage?: string; explain?: string }

/** A multiple-choice question. Put the correct option first. */
export function choice(level: LevelId, id: string, topic: TopicId, prompt: string, options: string[], extra: Extra = {}): ChoiceQuestion {
  return { id, level, topic, type: 'choice', prompt, options, ...extra }
}

/** A word-order question. Give the words in the correct order and the sentence's meaning. */
export function order(level: LevelId, id: string, topic: TopicId, meaning: string, words: string[], extra: Extra = {}): OrderQuestion {
  return { id, level, topic, type: 'order', prompt: `Put the words in order: “${meaning}”`, words, meaning, ...extra }
}
