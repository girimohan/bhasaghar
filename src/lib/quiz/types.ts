// Types for the static quiz bank. Questions live in this folder as plain data,
// so the quiz works without an account or a database.

export type LevelId = 'little' | 'primary' | 'junior' | 'senior'

export type TopicId = 'letters' | 'words' | 'numbers' | 'phrases' | 'sentences' | 'reading' | 'culture'

/** Topics of the Nepal general-knowledge bank. `culture` is shared with the language bank. */
export type GkTopicId = 'symbols' | 'geography' | 'nature' | 'history' | 'culture' | 'heritage' | 'people' | 'civics' | 'science' | 'sports'

export type AnyTopicId = TopicId | GkTopicId

type Base = {
  /** Stable id: progress on this device is stored under it, so never reuse or rename one. */
  id: string
  level: LevelId
  topic: AnyTopicId
  /** The question, in English. Devanagari inside it is shown in the Nepali font. */
  prompt: string
  /** A big picture or Nepali word shown above the question. */
  show?: string
  /** A short reading passage shown above the question. */
  passage?: string
  /** Shown after answering: why the answer is right. */
  explain?: string
}

/** Multiple choice. Write the correct answer first: options are shuffled when shown. */
export type ChoiceQuestion = Base & { type: 'choice'; options: string[] }

/** Put the word tiles in order. Write the words in the correct order: they are shuffled when shown. */
export type OrderQuestion = Base & { type: 'order'; words: string[]; meaning: string }

export type Question = ChoiceQuestion | OrderQuestion
