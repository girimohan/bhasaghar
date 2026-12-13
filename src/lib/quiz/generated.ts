// Questions built from the app's own Vocabulary and Alphabet data, so every
// answer matches what learners see in those chapters. Wrong options are picked
// with a fixed seed, so a question is the same on every visit.

import { VOCAB_DATA, type Vocab } from '@/lib/content/vocabulary'
import { VOWELS, CONSONANTS, NUMBERS } from '@/lib/content/alphabet'
import type { ChoiceQuestion, TopicId } from './types'

function seeded(text: string) {
  let h = 2166136261
  for (const char of text) h = Math.imul(h ^ char.codePointAt(0)!, 16777619)
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507)
    h = Math.imul(h ^ (h >>> 13), 3266489909)
    return ((h ^= h >>> 16) >>> 0) / 4294967296
  }
}

/** Picks `count` distinct items from `pool`, the same ones every time for the same seed. */
function pick<T>(pool: T[], count: number, seed: string): T[] {
  const random = seeded(seed)
  const copy = [...pool]
  const out: T[] = []
  while (out.length < count && copy.length) out.push(copy.splice(Math.floor(random() * copy.length), 1)[0])
  return out
}

const withRoman = (word: Vocab) => `${word.ne} (${word.ro})`

/** Pictures for the words little learners can recognise without reading. */
const PICTURES: Record<string, string> = {
  'कुकुर': '🐶', 'बिरालो': '🐱', 'गाई': '🐄', 'हात्ती': '🐘', 'बाघ': '🐯', 'माछा': '🐟',
  'रातो': '🔴', 'निलो': '🔵', 'हरियो': '🟢', 'पहेंलो': '🟡', 'सेतो': '⚪', 'कालो': '⚫',
  'हात': '✋', 'आँखा': '👁️', 'कान': '👂', 'नाक': '👃', 'मुख': '👄',
  'चिया': '🍵', 'मोमो': '🥟', 'पानी': '💧', 'भात': '🍚',
  'घाम': '☀️', 'हिउँ': '❄️', 'बादल': '☁️',
  'किताब': '📖', 'झोला': '🎒', 'कलम': '🖊️',
  'थाल': '🍽️', 'चम्चा': '🥄', 'जुत्ता': '👟',
}

function vocabQuestions(): ChoiceQuestion[] {
  const out: ChoiceQuestion[] = []
  const byCat = (cat: string) => VOCAB_DATA.filter(w => w.cat === cat)

  for (const word of VOCAB_DATA) {
    const sameCat = byCat(word.cat).filter(w => w.id !== word.id && w.en !== word.en)
    const pool = sameCat.length >= 3 ? sameCat : VOCAB_DATA.filter(w => w.id !== word.id && w.en !== word.en)
    const topic: TopicId = word.cat === 'numbers' ? 'numbers' : word.cat === 'greetings' ? 'phrases' : 'words'

    // Little learners: find the word for a picture.
    const picture = PICTURES[word.ne]
    if (picture) {
      const others = pick(pool.filter(w => PICTURES[w.ne]), 2, `little-${word.id}`)
      out.push({
        id: `g-little-pic-${word.id}`, level: 'little', topic, type: 'choice',
        show: picture,
        prompt: `Which word means “${word.en}”?`,
        options: [withRoman(word), ...others.map(withRoman)],
        explain: `${word.ne} (${word.ro}) means ${word.en}.`,
      })
    }

    // Primary reads Nepali and picks the English; upper primary recalls the Nepali.
    const wrong = pick(pool, 3, `ne-en-${word.id}`)
    out.push({
      id: `g-ne-en-${word.id}`, level: 'primary', topic, type: 'choice',
      show: word.ne,
      prompt: `What does ${word.ne} (${word.ro}) mean?`,
      options: [word.en, ...wrong.map(w => w.en)],
      explain: word.note ? `${word.ne} means ${word.en}. ${word.note}.` : `${word.ne} (${word.ro}) means ${word.en}.`,
    })
    const wrongNe = pick(pool, 3, `en-ne-${word.id}`)
    out.push({
      id: `g-en-ne-${word.id}`, level: 'junior', topic, type: 'choice',
      prompt: `How do you say “${word.en}” in Nepali?`,
      options: [word.ne, ...wrongNe.map(w => w.ne)],
      explain: `“${word.en}” is ${word.ne} (${word.ro}).`,
    })
  }
  return out
}

function letterQuestions(): ChoiceQuestion[] {
  const out: ChoiceQuestion[] = []

  // Little learners: find each vowel by its sound.
  const vowels = VOWELS.filter(v => v.char !== 'अं')
  for (const vowel of vowels) {
    const others = pick(vowels.filter(v => v.char !== vowel.char), 2, `little-vowel-${vowel.char}`)
    out.push({
      id: `g-little-vowel-${vowel.roman}`, level: 'little', topic: 'letters', type: 'choice',
      prompt: `Find the letter that says “${vowel.roman}”, like the ${vowel.mnemonic}.`,
      options: [vowel.char, ...others.map(v => v.char)],
      explain: `${vowel.char} says “${vowel.roman}”. It begins ${vowel.example} (${vowel.meaning}).`,
    })
  }

  // Primary: every consonant by its sound, against letters of the same family.
  for (const letter of CONSONANTS) {
    const family = CONSONANTS.filter(c => c.char !== letter.char && c.roman !== letter.roman)
    const near = family.filter(c => c.group === letter.group)
    const wrong = pick(near.length >= 3 ? near : family, 3, `consonant-${letter.char}`)
    out.push({
      id: `g-consonant-${letter.char.codePointAt(0)}`, level: 'primary', topic: 'letters', type: 'choice',
      prompt: `Which letter makes the sound “${letter.roman}” (${letter.mnemonic})?`,
      options: [letter.char, ...wrong.map(c => c.char)],
      explain: `${letter.char} is “${letter.roman}”.${letter.example && letter.example.startsWith(letter.char) ? ` It begins ${letter.example} (${letter.meaning}).` : ''}`,
    })
  }

  // Primary: which word begins with a letter. Only words that really start with it.
  const starters = [...VOWELS, ...CONSONANTS].filter(l => l.example && l.example.startsWith(l.char) && l.char !== 'अं')
  for (const letter of starters) {
    const wrong = pick(starters.filter(l => l.example![0] !== letter.example![0]), 3, `starts-${letter.char}`)
    out.push({
      id: `g-starts-${letter.char.codePointAt(0)}`, level: 'primary', topic: 'letters', type: 'choice',
      show: letter.char,
      prompt: `Which word begins with ${letter.char} (${letter.roman})?`,
      options: [`${letter.example} (${letter.meaning})`, ...wrong.map(l => `${l.example} (${l.meaning})`)],
      explain: `${letter.example} means ${letter.meaning} and begins with ${letter.char}.`,
    })
  }
  return out
}

const NUMBER_WORDS = ['', 'एक', 'दुई', 'तीन', 'चार', 'पाँच', 'छ', 'सात', 'आठ', 'नौ']

function numberQuestions(): ChoiceQuestion[] {
  const out: ChoiceQuestion[] = []
  const digits = NUMBERS.filter(n => n.roman !== '0')
  for (const digit of digits) {
    const value = Number(digit.roman)
    const wrong = pick(digits.filter(d => d.char !== digit.char), 3, `digit-${value}`)
    // Little learners: read a Nepali digit.
    out.push({
      id: `g-little-digit-${value}`, level: 'little', topic: 'numbers', type: 'choice',
      show: digit.char,
      prompt: `Which number is this?`,
      options: [String(value), ...wrong.map(d => d.roman)],
      explain: `${digit.char} is ${value}, said ${NUMBER_WORDS[value]}.`,
    })
    // Primary: match the digit to its word.
    out.push({
      id: `g-digit-word-${value}`, level: 'primary', topic: 'numbers', type: 'choice',
      show: digit.char,
      prompt: `Which word goes with the number ${digit.char}?`,
      options: [NUMBER_WORDS[value], ...wrong.map(d => NUMBER_WORDS[Number(d.roman)])],
      explain: `${digit.char} (${value}) is ${NUMBER_WORDS[value]}.`,
    })
  }
  return out
}

export const GENERATED: ChoiceQuestion[] = [...vocabQuestions(), ...letterQuestions(), ...numberQuestions()]
