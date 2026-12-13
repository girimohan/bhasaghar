// Practice passages for the typing tutor.
// Levels start on the home row and finish with short romanized Nepali sentences,
// so children practise the keyboard and the app's vocabulary at the same time.

export type WordHint = { ro: string; ne: string; en: string }

export type Passage = { id: string; text: string }

export type Level = {
  id: string
  emoji: string
  title: string
  subtitle: string
  tip: string
  passages: Passage[]
}

export const WORD_HINTS: WordHint[] = [
  { ro: 'namaste', ne: 'नमस्ते', en: 'hello' },
  { ro: 'dhanyabad', ne: 'धन्यवाद', en: 'thank you' },
  { ro: 'aama', ne: 'आमा', en: 'mother' },
  { ro: 'baba', ne: 'बाबा', en: 'father' },
  { ro: 'dai', ne: 'दाइ', en: 'older brother' },
  { ro: 'didi', ne: 'दिदी', en: 'older sister' },
  { ro: 'bhai', ne: 'भाइ', en: 'younger brother' },
  { ro: 'bahini', ne: 'बहिनी', en: 'younger sister' },
  { ro: 'hajuraama', ne: 'हजुरआमा', en: 'grandmother' },
  { ro: 'hajurbuwa', ne: 'हजुरबुबा', en: 'grandfather' },
  { ro: 'daal', ne: 'दाल', en: 'lentil soup' },
  { ro: 'bhaat', ne: 'भात', en: 'cooked rice' },
  { ro: 'chiya', ne: 'चिया', en: 'tea' },
  { ro: 'momo', ne: 'मोमो', en: 'dumplings' },
  { ro: 'paani', ne: 'पानी', en: 'water' },
  { ro: 'roti', ne: 'रोटी', en: 'flatbread' },
  { ro: 'rato', ne: 'रातो', en: 'red' },
  { ro: 'nilo', ne: 'निलो', en: 'blue' },
  { ro: 'hariyo', ne: 'हरियो', en: 'green' },
  { ro: 'seto', ne: 'सेतो', en: 'white' },
  { ro: 'kalo', ne: 'कालो', en: 'black' },
  { ro: 'ek', ne: 'एक', en: 'one' },
  { ro: 'dui', ne: 'दुई', en: 'two' },
  { ro: 'tin', ne: 'तीन', en: 'three' },
  { ro: 'char', ne: 'चार', en: 'four' },
  { ro: 'kukur', ne: 'कुकुर', en: 'dog' },
  { ro: 'biralo', ne: 'बिरालो', en: 'cat' },
  { ro: 'gai', ne: 'गाई', en: 'cow' },
  { ro: 'haatti', ne: 'हात्ती', en: 'elephant' },
  { ro: 'baagh', ne: 'बाघ', en: 'tiger' },
  { ro: 'macha', ne: 'माछा', en: 'fish' },
  { ro: 'kitaab', ne: 'किताब', en: 'book' },
  { ro: 'kalam', ne: 'कलम', en: 'pen' },
  { ro: 'topi', ne: 'टोपी', en: 'hat' },
  { ro: 'ghaam', ne: 'घाम', en: 'sunshine' },
  { ro: 'baadal', ne: 'बादल', en: 'cloud' },
  { ro: 'ma', ne: 'म', en: 'I' },
  { ro: 'mero', ne: 'मेरो', en: 'my' },
  { ro: 'naam', ne: 'नाम', en: 'name' },
  { ro: 'ho', ne: 'हो', en: 'is' },
  { ro: 'ra', ne: 'र', en: 'and' },
  { ro: 'saathi', ne: 'साथी', en: 'friend' },
  { ro: 'kasto', ne: 'कस्तो', en: 'how' },
  { ro: 'chha', ne: 'छ', en: 'is' },
  { ro: 'thik', ne: 'ठीक', en: 'fine' },
  { ro: 'chhu', ne: 'छु', en: 'am' },
  { ro: 'hun', ne: 'हुन्', en: 'are' },
  { ro: 'sita', ne: 'सीता', en: 'Sita (a name)' },
  { ro: 'khanchhu', ne: 'खान्छु', en: 'I eat' },
  { ro: 'manparchha', ne: 'मनपर्छ', en: 'I like it' },
]

const hintIndex = new Map(WORD_HINTS.map(hint => [hint.ro, hint]))

export function hintFor(word: string): WordHint | undefined {
  return hintIndex.get(word.toLowerCase().replace(/[^a-z]/g, ''))
}

export const LEVELS: Level[] = [
  {
    id: 'home-row',
    emoji: '🏠',
    title: 'Home row',
    subtitle: 'a s d f · j k l ;',
    tip: 'Rest your fingers on the home row. Feel the little bumps on F and J.',
    passages: [
      { id: 'home-1', text: 'aaa sss ddd fff jjj kkk lll' },
      { id: 'home-2', text: 'asdf jkl asdf jkl fjfj dkdk slsl' },
      { id: 'home-3', text: 'a sad lad; a dad; all fall; ask dad' },
      { id: 'home-4', text: 'flask salad; lad asks dad; a fall sale' },
    ],
  },
  {
    id: 'top-row',
    emoji: '⛰️',
    title: 'Top row',
    subtitle: 'q w e r t y u i o p',
    tip: 'Reach up from the home row, then come back home after each key.',
    passages: [
      { id: 'top-1', text: 'eee rrr ttt yyy uuu iii ooo' },
      { id: 'top-2', text: 'we are here; your tie; the red door' },
      { id: 'top-3', text: 'a pretty kite flies up high over the tree' },
    ],
  },
  {
    id: 'bottom-row',
    emoji: '🌱',
    title: 'Bottom row',
    subtitle: 'z x c v b n m',
    tip: 'Curl your fingers down gently. Keep your wrists still.',
    passages: [
      { id: 'bottom-1', text: 'ccc vvv bbb nnn mmm' },
      { id: 'bottom-2', text: 'a cab; a van; my mom can come' },
      { id: 'bottom-3', text: 'the brave cub ran back to the cave' },
    ],
  },
  {
    id: 'nepali-words',
    emoji: '🙏',
    title: 'Nepali words',
    subtitle: 'namaste · aama · momo',
    tip: 'Type Nepali words in English letters. Watch the helper to learn what each word means.',
    passages: [
      { id: 'words-1', text: 'namaste aama baba dai didi bhai bahini' },
      { id: 'words-2', text: 'daal bhaat chiya momo paani roti' },
      { id: 'words-3', text: 'kukur biralo gai haatti baagh macha' },
      { id: 'words-4', text: 'rato nilo hariyo seto kalo ek dui tin char' },
    ],
  },
  {
    id: 'nepali-sentences',
    emoji: '⭐',
    title: 'Little sentences',
    subtitle: 'Capitals and full stops',
    tip: 'Use the Shift key with your other hand for capital letters.',
    passages: [
      { id: 'sentences-1', text: 'Namaste! Mero naam Sita ho.' },
      { id: 'sentences-2', text: 'Ma momo khanchhu. Dhanyabad, aama!' },
      { id: 'sentences-3', text: 'Kukur ra biralo saathi hun.' },
      { id: 'sentences-4', text: 'Kasto chha? Ma thik chhu, dhanyabad.' },
    ],
  },
]

export function findPassage(id: string) {
  for (const level of LEVELS) {
    const index = level.passages.findIndex(passage => passage.id === id)
    if (index >= 0) return { level, passage: level.passages[index], index }
  }
  return null
}
