import type { AnyTopicId, ChoiceQuestion, LevelId, OrderQuestion } from './types'

type Extra = { show?: string; passage?: string; explain?: string }

/** A multiple-choice question. Put the correct option first. */
export function choice(level: LevelId, id: string, topic: AnyTopicId, prompt: string, options: string[], extra: Extra = {}): ChoiceQuestion {
  return { id, level, topic, type: 'choice', prompt, options, ...extra }
}

/** A word-order question. Give the words in the correct order and the sentence's meaning. */
export function order(level: LevelId, id: string, topic: AnyTopicId, meaning: string, words: string[], extra: Extra = {}): OrderQuestion {
  return { id, level, topic, type: 'order', prompt: `Put the words in order: “${meaning}”`, words, meaning, ...extra }
}

/** A general-knowledge question: the correct option first, then a short note on why. */
export function gk(level: LevelId, id: string, topic: AnyTopicId, prompt: string, options: string[], explain?: string, show?: string): ChoiceQuestion {
  return choice(level, `gk-${id}`, topic, prompt, options, { explain, show })
}
