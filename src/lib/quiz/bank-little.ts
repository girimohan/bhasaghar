// Little learners (ages 4–6). Short, picture-led questions a grown-up can read aloud.
// Write the correct option first; options are shuffled when shown.

import type { Question } from './types'
import { choice } from './helpers'

const L = 'little' as const

export const LITTLE: Question[] = [
  // Phrases
  choice(L, 'l-hello-grandma', 'phrases', 'You meet Grandma. What do you say?', ['नमस्ते (namaste)', 'धन्यवाद (dhanyabad)', 'शुभ रात्रि (shubha raatri)'], {
    show: '👵', explain: 'नमस्ते (namaste) is how we say hello, with our hands pressed together.' }),
  choice(L, 'l-thank-you', 'phrases', 'Someone gives you a present. What do you say?', ['धन्यवाद (dhanyabad)', 'नमस्ते (namaste)', 'हुन्छ (hunchha)'], {
    show: '🎁', explain: 'धन्यवाद (dhanyabad) means thank you.' }),
  choice(L, 'l-good-night', 'phrases', 'It is bedtime. What do you say?', ['शुभ रात्रि (shubha raatri)', 'शुभ प्रभात (shubha prabhat)', 'नमस्ते (namaste)'], {
    show: '🌙', explain: 'शुभ रात्रि (shubha raatri) means good night.' }),
  choice(L, 'l-good-morning', 'phrases', 'You just woke up. What do you say?', ['शुभ प्रभात (shubha prabhat)', 'शुभ रात्रि (shubha raatri)', 'धन्यवाद (dhanyabad)'], {
    show: '🌅', explain: 'शुभ प्रभात (shubha prabhat) means good morning.' }),
  choice(L, 'l-okay', 'phrases', 'Your friend says “Let’s play!” How do you say “Okay!”?', ['हुन्छ! (hunchha)', 'नमस्ते (namaste)', 'शुभ रात्रि (shubha raatri)'], {
    show: '⚽', explain: 'हुन्छ! (hunchha) means okay, yes, let’s do it.' }),
  choice(L, 'l-water-please', 'phrases', 'You are thirsty. Which word do you ask for?', ['पानी (paani)', 'भात (bhaat)', 'किताब (kitaab)'], {
    show: '💧', explain: 'पानी (paani) means water. मलाई पानी दिनुहोस् means “Please give me water.”' }),
  choice(L, 'l-milk', 'words', 'Which word means milk?', ['दूध (dudh)', 'पानी (paani)', 'चिया (chiya)'], {
    show: '🥛', explain: 'दूध (dudh) means milk.' }),
  choice(L, 'l-apple', 'words', 'Which word means apple?', ['स्याउ (syaau)', 'केरा (keraa)', 'मोमो (momo)'], {
    show: '🍎', explain: 'स्याउ (syaau) means apple. केरा (keraa) is a banana.' }),
  choice(L, 'l-banana', 'words', 'Which word means banana?', ['केरा (keraa)', 'स्याउ (syaau)', 'दाल (daal)'], {
    show: '🍌', explain: 'केरा (keraa) means banana.' }),
  choice(L, 'l-mother', 'words', 'Which word means mother?', ['आमा (aama)', 'बाबा (baba)', 'दिदी (didi)'], {
    show: '👩', explain: 'आमा (aama) means mother. बाबा (baba) means father.' }),
  choice(L, 'l-father', 'words', 'Which word means father?', ['बाबा (baba)', 'आमा (aama)', 'भाइ (bhai)'], {
    show: '👨', explain: 'बाबा (baba) means father.' }),
  choice(L, 'l-grandma', 'words', 'Which word means grandmother?', ['हजुरआमा (hajuraama)', 'आमा (aama)', 'बहिनी (bahini)'], {
    show: '👵', explain: 'हजुरआमा (hajuraama) means grandmother.' }),

  // Counting with pictures
  choice(L, 'l-count-3', 'numbers', 'How many apples?', ['तीन (tin)', 'दुई (dui)', 'पाँच (paanch)'], {
    show: '🍎🍎🍎', explain: 'One, two, three: एक, दुई, तीन. There are तीन (three).' }),
  choice(L, 'l-count-2', 'numbers', 'How many stars?', ['दुई (dui)', 'एक (ek)', 'चार (char)'], {
    show: '⭐⭐', explain: 'There are दुई (two) stars.' }),
  choice(L, 'l-count-1', 'numbers', 'How many elephants?', ['एक (ek)', 'तीन (tin)', 'दुई (dui)'], {
    show: '🐘', explain: 'There is एक (one) elephant.' }),
  choice(L, 'l-count-4', 'numbers', 'How many flowers?', ['चार (char)', 'तीन (tin)', 'पाँच (paanch)'], {
    show: '🌼🌼🌼🌼', explain: 'There are चार (four) flowers.' }),
  choice(L, 'l-count-5', 'numbers', 'How many fish?', ['पाँच (paanch)', 'चार (char)', 'छ (chha)'], {
    show: '🐟🐟🐟🐟🐟', explain: 'There are पाँच (five) fish.' }),
  choice(L, 'l-count-6', 'numbers', 'How many balls?', ['छ (chha)', 'पाँच (paanch)', 'सात (saat)'], {
    show: '⚽⚽⚽⚽⚽⚽', explain: 'There are छ (six) balls.' }),
  choice(L, 'l-after-one', 'numbers', 'What comes after एक (one)?', ['दुई (dui)', 'तीन (tin)', 'चार (char)'], {
    explain: 'एक, दुई, तीन: one, two, three.' }),

  // Culture
  choice(L, 'l-tihar-lamps', 'culture', 'At which festival do we light lots of little oil lamps?', ['तिहार (Tihar)', 'दशैँ (Dashain)', 'नयाँ वर्ष (New Year)'], {
    show: '🪔', explain: 'At तिहार (Tihar) homes glow with दियो (oil lamps) and marigold garlands.' }),
  choice(L, 'l-tika', 'culture', 'At Dashain, what do elders put on your forehead as a blessing?', ['टीका (tika)', 'टोपी (topi)', 'माला (mala)'], {
    show: '🔴', explain: 'Elders give टीका (tika) and jamara to younger family members at Dashain.' }),
  choice(L, 'l-momo', 'culture', 'Which yummy dumplings do lots of people in Nepal love?', ['मोमो (momo)', 'रोटी (roti)', 'चिया (chiya)'], {
    show: '🥟', explain: 'मोमो (momo) are Nepal’s favourite dumplings.' }),
  choice(L, 'l-tihar-dog', 'culture', 'During Tihar, one day is for thanking dogs. Which word is dog?', ['कुकुर (kukur)', 'बिरालो (biralo)', 'गाई (gai)'], {
    show: '🐕', explain: 'Tihar honours crows, dogs (कुकुर), cows and oxen, and brothers.' }),
  choice(L, 'l-marigold', 'culture', 'Which flower makes the orange Tihar garlands?', ['सयपत्री (marigold)', 'गुलाफ (rose)', 'कमल (lotus)'], {
    show: '🌼', explain: 'सयपत्री (saypatri) is the marigold, threaded into Tihar garlands.' }),
]
