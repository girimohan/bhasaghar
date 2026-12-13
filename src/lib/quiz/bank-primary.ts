// Primary (ages 7–9, grades 1–3). Everyday phrases from the family lessons,
// counting, first sentences and festival basics. Correct option first.

import type { Question } from './types'
import { choice, order } from './helpers'

const P = 'primary' as const

export const PRIMARY: Question[] = [
  // Phrases (from "Nepali with my family")
  choice(P, 'p-how-are-you', 'phrases', 'How do you ask “How are you?”', ['कस्तो छ?', 'कहाँ छ?', 'के हो?', 'ठीक छ।'], {
    explain: 'कस्तो छ? (kasto chha?) means “How are you?” ठीक छ means “It’s fine.”' }),
  choice(P, 'p-sorry', 'phrases', 'What does माफ गर्नुस् (maaf garnus) mean?', ['Excuse me / sorry', 'Thank you', 'Good morning', 'Let’s play'], {
    explain: 'माफ गर्नुस् is a polite “excuse me” or “sorry”.' }),
  choice(P, 'p-my-name', 'phrases', 'What does मेरो नाम माया हो। mean?', ['My name is Maya.', 'Where is Maya?', 'Maya is my sister.', 'This is Maya’s bag.'], {
    explain: 'मेरो (mero) = my, नाम (naam) = name, हो (ho) = is.' }),
  choice(P, 'p-your-name', 'phrases', 'You want to ask an adult their name. What do you say?', ['तपाईंको नाम के हो?', 'मेरो नाम के हो?', 'किताब कहाँ छ?', 'कस्तो छ?'], {
    explain: 'तपाईंको नाम के हो? (Tapaainko naam ke ho?) means “What is your name?” तपाईं is the polite “you”.' }),
  choice(P, 'p-im-well', 'phrases', 'Grandma asks तपाईंलाई कस्तो छ? You feel well. What do you answer?', ['मलाई सन्चै छ।', 'मलाई पानी दिनुहोस्।', 'मेरो नाम हो।', 'शुभ रात्रि।'], {
    explain: 'मलाई सन्चै छ। (Malaai sanchai chha.) means “I am well.”' }),
  choice(P, 'p-water-please', 'phrases', 'Which sentence means “Please give me water”?', ['मलाई पानी दिनुहोस्।', 'मलाई पानी मन पर्छ।', 'पानी कहाँ छ?', 'आज पानी परेको छ।'], {
    explain: 'मलाई पानी दिनुहोस्। (Malaai paani dinuhos.) asks politely for water.' }),
  choice(P, 'p-milk-swap', 'phrases', 'In मलाई पानी दिनुहोस्, which word do you change to ask for milk?', ['पानी → दूध', 'मलाई → दूध', 'दिनुहोस् → दूध', 'You add दूध at the end'], {
    explain: 'Keep the sentence and swap पानी (water) for दूध (milk): मलाई दूध दिनुहोस्।' }),
  choice(P, 'p-play-together', 'phrases', 'What does सँगै खेलौँ। (Sangai khelaũ.) mean?', ['Let’s play together.', 'Let’s eat together.', 'I am playing alone.', 'Where is the ball?'], {
    explain: 'सँगै (sangai) = together, खेलौँ (khelaũ) = let’s play.' }),
  choice(P, 'p-tell-story', 'phrases', 'What does एउटा कथा सुनाउनुहोस्। mean?', ['Please tell me a story.', 'I read a story.', 'Where is the storybook?', 'Good night, Grandma.'], {
    explain: 'कथा (kathaa) = story. सुनाउनुहोस् politely asks someone to tell it.' }),
  choice(P, 'p-hello-grandma-call', 'phrases', 'You call Grandma. Which is the best way to start?', ['नमस्ते हजुरआमा!', 'शुभ रात्रि हजुरआमा!', 'हजुरआमा कहाँ छ?', 'धन्यवाद हजुरआमा!'], {
    explain: 'नमस्ते हजुरआमा! (Namaste hajuraamaa!) means “Hello, Grandma!”' }),
  choice(P, 'p-i-like-dalbhat', 'phrases', 'What does मलाई दालभात मन पर्छ। mean?', ['I like rice and lentils.', 'I want water.', 'I am eating momo.', 'Dal bhat is hot.'], {
    explain: 'मलाई … मन पर्छ means “I like …”. Put any food in the middle.' }),
  choice(P, 'p-this-my-bag', 'phrases', 'What does यो मेरो झोला हो। mean?', ['This is my bag.', 'Where is my bag?', 'That is your bag.', 'My bag is big.'], {
    explain: 'यो (yo) = this, मेरो (mero) = my, झोला (jholaa) = bag.' }),

  // Sentences
  order(P, 'p-o-bag', 'sentences', 'This is my bag.', ['यो', 'मेरो', 'झोला', 'हो।'], {
    explain: 'यो मेरो झोला हो। Nepali puts the verb हो (is) at the end.' }),
  order(P, 'p-o-water', 'sentences', 'Please give me water.', ['मलाई', 'पानी', 'दिनुहोस्।'], {
    explain: 'मलाई पानी दिनुहोस्। The verb comes last.' }),
  order(P, 'p-o-name', 'sentences', 'My name is Maya.', ['मेरो', 'नाम', 'माया', 'हो।'], {
    explain: 'मेरो नाम माया हो।' }),
  order(P, 'p-o-apple', 'sentences', 'I like apples.', ['मलाई', 'स्याउ', 'मन', 'पर्छ।'], {
    explain: 'मलाई स्याउ मन पर्छ। The food sits between मलाई and मन पर्छ.' }),
  order(P, 'p-o-book', 'sentences', 'This is my book.', ['यो', 'मेरो', 'किताब', 'हो।'], {
    explain: 'यो मेरो किताब हो।' }),
  choice(P, 'p-verb-last', 'sentences', 'In a Nepali sentence, where does the verb usually go?', ['At the end', 'At the start', 'Second', 'Anywhere'], {
    explain: 'Nepali is subject–object–verb: मलाई स्याउ मन पर्छ। ends with the verb.' }),
  choice(P, 'p-mero', 'sentences', 'What does मेरो (mero) mean?', ['my', 'your', 'this', 'name'], {
    explain: 'मेरो = my. यो = this. नाम = name.' }),
  choice(P, 'p-yo', 'sentences', 'What does यो (yo) mean?', ['this', 'that', 'here', 'my'], {
    explain: 'यो means this. It is also the example word for the letter य.' }),

  // Numbers
  choice(P, 'p-after-four', 'numbers', 'Which number comes after चार (four)?', ['पाँच', 'तीन', 'छ', 'सात'], {
    explain: 'चार (4), पाँच (5), छ (6).' }),
  choice(P, 'p-before-ten', 'numbers', 'Which number comes just before दस (ten)?', ['नौ', 'आठ', 'सात', 'एक'], {
    explain: 'आठ (8), नौ (9), दस (10).' }),
  choice(P, 'p-sum-2-3', 'numbers', 'दुई + तीन = ?', ['पाँच', 'चार', 'छ', 'सात'], {
    explain: 'Two plus three is five: पाँच.' }),
  choice(P, 'p-sum-4-4', 'numbers', 'चार + चार = ?', ['आठ', 'सात', 'नौ', 'छ'], {
    explain: 'Four plus four is eight: आठ.' }),
  choice(P, 'p-ten-digits', 'numbers', 'How is 10 written in Nepali digits?', ['१०', '०१', '१००', '११'], {
    explain: '१ is 1 and ० is 0, so १० is 10.' }),
  choice(P, 'p-seven-digit', 'numbers', 'Which digit is सात (seven)?', ['७', '१', '९', '६'], {
    explain: '७ is 7. Careful: ९ is 9 and ६ is 6.' }),
  choice(P, 'p-wataa', 'numbers', 'What does दुईवटा चम्चा mean?', ['two spoons', 'two plates', 'one spoon', 'second spoon'], {
    explain: 'वटा (wataa) helps count objects: दुईवटा चम्चा = two spoons.' }),
  choice(P, 'p-eutaa', 'numbers', 'How do you say “one plate”?', ['एउटा थाल', 'दुईवटा थाल', 'पहिलो थाल', 'तीनवटा थाल'], {
    explain: 'With objects, “one” becomes एउटा (eutaa): एउटा थाल.' }),
  choice(P, 'p-count-hands', 'numbers', 'How many fingers on one hand?', ['पाँच', 'चार', 'दस', 'छ'], {
    show: '🖐️', explain: 'One hand has पाँच (five) fingers.' }),

  // Culture
  choice(P, 'p-national-dish', 'culture', 'What is Nepal’s national dish?', ['दाल भात (rice and lentils)', 'मोमो (dumplings)', 'रोटी (flatbread)', 'चिया (tea)'], {
    explain: 'दाल भात is eaten twice a day by most Nepalis. Momo are a favourite snack.' }),
  choice(P, 'p-dashain-biggest', 'culture', 'Which is the longest and biggest festival in Nepal?', ['दशैँ (Dashain)', 'तिहार (Tihar)', 'नयाँ वर्ष (New Year)', 'Bhai Tika'], {
    explain: 'दशैँ lasts 15 days. Families gather and elders give tika and jamara.' }),
  choice(P, 'p-tihar-days', 'culture', 'How many days does Tihar last?', ['Five', 'Two', 'Fifteen', 'One'], {
    explain: 'Tihar is a five-day festival of lights.' }),
  choice(P, 'p-bhai-tika', 'culture', 'In Bhai Tika, who gives the blessing?', ['Sisters bless their brothers', 'Brothers bless their sisters', 'Teachers bless students', 'Children bless parents'], {
    explain: 'On भाइटीका sisters give tika to their brothers.' }),
  choice(P, 'p-diyo', 'culture', 'What is a दियो (diyo)?', ['An oil lamp', 'A flower', 'A sweet', 'A drum'], {
    explain: 'Homes are lit with दियो (oil lamps) at Tihar.' }),
  choice(P, 'p-mala', 'culture', 'What is a माला (mala)?', ['A garland or necklace', 'A plate', 'A hat', 'A song'], {
    explain: 'माला = garland. Tihar garlands are made of marigolds.' }),
  choice(P, 'p-namaste-hands', 'culture', 'How do people usually greet with नमस्ते?', ['Palms pressed together', 'A high five', 'A wave from far away', 'A bow to the floor'], {
    show: '🙏', explain: 'नमस्ते is said with palms pressed together in front of the chest.' }),
  choice(P, 'p-tarkari', 'culture', 'In दाल भात तरकारी, what is तरकारी?', ['Vegetable curry', 'Pickle', 'Lentil soup', 'Rice'], {
    explain: 'दाल = lentil soup, भात = rice, तरकारी = vegetable curry, अचार = pickle.' }),
]
