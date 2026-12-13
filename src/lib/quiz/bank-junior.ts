// Upper primary (ages 10–12, grades 4–6). Built on the "Keep a conversation
// going" and "Read and retell" lessons: places, weather, reasons, order of
// events and short stories. Correct option first.

import type { Question } from './types'
import { choice, order } from './helpers'

const J = 'junior' as const

const CUPS = 'टेबलमा दुई कप छन्। रातो कपमा दूध छ। निलो कपमा पानी छ। मीरालाई तिर्खा लागेको छ। उसले निलो कप लिन्छे।'
const HAT = 'बाहिर हिउँ परेको छ। रवि टोपी खोज्छ। झोलाभित्र किताब छ, तर टोपी छैन। ढोकाछेउमा जुत्ता छन्। एउटा जुत्ताभित्र टोपी छ!'
const PLATE = 'म र दिदी खाना खान बस्छौँ। टेबलमा दुई थाल छन्। भाइ पनि आउँछ। दिदी अर्को थाल ल्याउनुहुन्छ। अब हामी सँगै खान्छौँ।'
const WINDOW = 'अनु झ्यालछेउमा किताब पढ्छे। पानी पर्न थाल्छ। खुला झ्यालबाट पानीका थोपा भित्र आउँछन्। अनु किताब उठाउँछे र सोफामा बस्छे। त्यहाँ बसेर ऊ बाँकी कथा पढ्छे।'
const SHOP = 'आमाले भन्नुभयो, “दूध र दुईवटा स्याउ ल्याऊ है।” पसलमा सुमनले दूध लियो। उसले एउटा स्याउ झोलामा राख्यो। घर फर्कनुअघि उसले सूची फेरि हेर्‍यो र अर्को स्याउ पनि लियो।'
const CALL = 'मायाले हजुरआमालाई फोन गरी। “यहाँ हिउँ परिरहेको छ,” मायाले भनी। हजुरआमाले आफ्नो झ्याल देखाउनुभयो। “यहाँ त घाम लागेको छ!” मायाले हिउँ देखाई। माया हाँसी। हजुरआमा पनि हाँस्नुभयो।'
const BANANA = 'खेल सकेपछि नील र रीता भान्सामा आए। टोकरीमा एउटा मात्र केरा थियो। नीलले भन्यो, “तिमी खाऊ।” रीताले केरा दुई भागमा बाँडी। उसले एउटा भाग नीललाई दिई। दुवैले खाए।'
const BOAT = 'पानी पर्न छोड्यो। आँगनमा पानीको सानो खाल्डो थियो। इशाले कागजको डुङ्गा बनाई। उसले डुङ्गा पानीमा राखी। हावा चल्यो। डुङ्गा बिस्तारै अगाडि बढ्यो। त्यसपछि के भयो होला?'

export const JUNIOR: Question[] = [
  // Places and questions
  choice(J, 'j-where-book', 'phrases', 'What does मेरो किताब कहाँ छ? mean?', ['Where is my book?', 'What is my book?', 'Is this my book?', 'My book is here.'], {
    explain: 'कहाँ (kahaã) = where. The question word sits just before छ.' }),
  choice(J, 'j-here', 'phrases', 'Which word means “here”?', ['यहाँ', 'त्यहाँ', 'कहाँ', 'भित्र'], {
    explain: 'यहाँ = here, त्यहाँ = there, कहाँ = where?' }),
  choice(J, 'j-there', 'phrases', 'Which word means “there”?', ['त्यहाँ', 'यहाँ', 'कहाँ', 'माथि'], {
    explain: 'त्यहाँ (tyahaã) = there.' }),
  choice(J, 'j-inside', 'sentences', 'What does किताब झोलाभित्र छ। mean?', ['The book is inside the bag.', 'The book is on the bag.', 'The bag is inside the book.', 'The book is next to the bag.'], {
    explain: '-भित्र (bhitra) added to a noun means “inside”: झोलाभित्र = inside the bag.' }),
  choice(J, 'j-on-table', 'sentences', 'What does किताब टेबुलमाथि छ। mean?', ['The book is on the table.', 'The book is under the table.', 'The table is on the book.', 'The book is beside the table.'], {
    explain: '-माथि (maathi) means “on top of”: टेबुलमाथि = on the table.' }),
  choice(J, 'j-beside-door', 'sentences', 'What does ढोकाछेउमा mean?', ['beside the door', 'inside the door', 'above the door', 'behind the house'], {
    explain: 'ढोका = door, -छेउमा = beside. From the story about Ravi’s hat.' }),
  choice(J, 'j-choice-ki', 'phrases', 'In पानी कि दूध?, what does कि do?', ['It offers a choice: water or milk?', 'It means “and”', 'It means “because”', 'It makes it a command'], {
    explain: 'कि offers a choice: पानी कि दूध? = “Water or milk?”' }),
  choice(J, 'j-why', 'phrases', 'Your friend asks किन? What do they want to know?', ['Why', 'Where', 'When', 'Who'], {
    explain: 'किन (kina) = why. Answer with किनभने (because).' }),
  choice(J, 'j-because', 'sentences', 'Which word joins a reason: “I like apples because they are sweet”?', ['किनभने', 'कि', 'तर', 'पहिले'], {
    explain: 'मलाई स्याउ मन पर्छ किनभने यो गुलियो छ। किनभने = because.' }),
  choice(J, 'j-guliyo', 'words', 'What does गुलियो (guliyo) mean?', ['sweet', 'sour', 'hot', 'big'], {
    explain: 'किनभने यो गुलियो छ = because it is sweet.' }),
  choice(J, 'j-what-today', 'phrases', 'What does आज के गरौँ? mean?', ['What shall we do today?', 'What did you do today?', 'Is it raining today?', 'Who is coming today?'], {
    explain: 'आज = today, के = what, गरौँ = shall we do.' }),
  choice(J, 'j-play-indoors', 'phrases', 'It is raining. Which sentence suggests playing indoors?', ['घरभित्र खेलौँ।', 'बल खेलौँ।', 'बाहिर जाऔँ।', 'आज घाम लागेको छ।'], {
    explain: 'घरभित्र (inside the house) + खेलौँ (let’s play).' }),
  choice(J, 'j-hat-on', 'sentences', 'What does म टोपी लगाउँछु। mean?', ['I put on a hat.', 'I take off my hat.', 'I bought a hat.', 'Where is my hat?'], {
    explain: 'लगाउँछु (lagaauchhu) = I put on (clothes, shoes, a hat).' }),

  // Weather
  choice(J, 'j-sunny', 'sentences', 'What does आज घाम लागेको छ। mean?', ['It is sunny today.', 'It is raining today.', 'It is snowing today.', 'It is windy today.'], {
    explain: 'घाम (ghaam) = sunshine. घाम लाग्नु = to be sunny.' }),
  choice(J, 'j-rained', 'sentences', 'In आज पानी परेको छ।, what does पानी mean?', ['rain', 'a river', 'drinking water only', 'snow'], {
    explain: 'पानी is water, and पानी पर्नु means “to rain”: water falls. The sentence means “It has rained today.”' }),
  choice(J, 'j-snowing', 'sentences', 'How do you say “It is snowing”?', ['हिउँ परिरहेको छ।', 'घाम लागेको छ।', 'हावा चल्यो।', 'पानी कि दूध?'], {
    explain: 'हिउँ (hiũ) = snow. परिरहेको छ = is falling right now.' }),
  choice(J, 'j-wind', 'words', 'In the story of the paper boat, हावा चल्यो। What moved?', ['The wind blew', 'The water dried', 'The sun came out', 'The boat sank'], {
    explain: 'हावा (haawaa) = wind. हावा चल्नु = the wind blows.' }),

  // Order of events
  choice(J, 'j-first', 'sentences', 'Which word means “first”?', ['पहिले', 'त्यसपछि', 'अन्त्यमा', 'अब'], {
    explain: 'पहिले = first, त्यसपछि = then, अन्त्यमा = finally.' }),
  choice(J, 'j-then', 'sentences', 'What does त्यसपछि mean?', ['then / after that', 'before that', 'finally', 'because'], {
    explain: 'पहिले म झोला खोल्छु। त्यसपछि म किताब निकाल्छु। = First I open my bag. Then I take out my book.' }),
  choice(J, 'j-finally', 'sentences', 'Which word would start the last part of a story?', ['अन्त्यमा', 'पहिले', 'त्यसपछि', 'किन'], {
    explain: 'अन्त्यमा (antyamaa) = finally, at the end.' }),
  order(J, 'j-o-inside-bag', 'sentences', 'The book is inside the bag.', ['किताब', 'झोलाभित्र', 'छ।']),
  order(J, 'j-o-first-bag', 'sentences', 'First I open my bag.', ['पहिले', 'म', 'झोला', 'खोल्छु।']),
  order(J, 'j-o-sunny', 'sentences', 'It is sunny today.', ['आज', 'घाम', 'लागेको', 'छ।']),
  order(J, 'j-o-milk', 'sentences', 'Please give me milk.', ['मलाई', 'दूध', 'दिनुहोस्।']),
  order(J, 'j-o-shoes', 'sentences', 'I put on my shoes.', ['म', 'जुत्ता', 'लगाउँछु।']),
  order(J, 'j-o-indoors', 'sentences', 'Let’s play indoors.', ['घरभित्र', 'खेलौँ।']),
  order(J, 'j-o-like-because', 'sentences', 'I like it because it is sweet.', ['मलाई', 'मन', 'पर्छ', 'किनभने', 'यो', 'गुलियो', 'छ।']),

  // Numbers beyond ten
  choice(J, 'j-fifteen', 'numbers', 'Dashain lasts पन्ध्र days. What number is पन्ध्र?', ['15', '50', '5', '12'], {
    explain: 'पन्ध्र = 15. पाँच = 5, पचास = 50.' }),
  choice(J, 'j-eleven', 'numbers', 'What number is एघार?', ['11', '12', '10', '20'], {
    explain: 'एघार = 11, बाह्र = 12.' }),
  choice(J, 'j-twenty', 'numbers', 'How do you say 20?', ['बीस', 'बाह्र', 'दस', 'तीस'], {
    explain: 'बीस (bis) = 20. तीस = 30.' }),
  choice(J, 'j-hundred', 'numbers', 'What is सय (saya)?', ['100', '1000', '10', '60'], {
    explain: 'सय = one hundred. हजार = one thousand.' }),
  choice(J, 'j-digits-25', 'numbers', 'Which is 25 in Nepali digits?', ['२५', '५२', '२०५', '३५'], {
    explain: '२ = 2 and ५ = 5, so २५ = 25.' }),
  choice(J, 'j-first-ordinal', 'numbers', 'What does पहिलो mean?', ['first', 'one', 'once', 'last'], {
    explain: 'पहिलो = first, दोस्रो = second, तेस्रो = third.' }),
  choice(J, 'j-third-ordinal', 'numbers', 'Laxmi Puja is the तेस्रो day of Tihar. Which day?', ['The third', 'The second', 'The fifth', 'The last'], {
    explain: 'तेस्रो = third.' }),
  choice(J, 'j-three-plates', 'numbers', 'How do you say “three plates”?', ['तीनवटा थाल', 'तीन थालहरू वटा', 'तेस्रो थाल', 'तीनपटक थाल'], {
    explain: 'Number + वटा + object: तीनवटा थाल.' }),

  // Time
  choice(J, 'j-today', 'words', 'Which word means “today”?', ['आज', 'हिजो', 'भोलि', 'अब'], {
    explain: 'हिजो = yesterday, आज = today, भोलि = tomorrow.' }),
  choice(J, 'j-tomorrow', 'words', 'What does भोलि mean?', ['tomorrow', 'yesterday', 'now', 'tonight'], {
    explain: 'भोलि (bholi) = tomorrow.' }),
  choice(J, 'j-yesterday', 'words', 'What does हिजो mean?', ['yesterday', 'tomorrow', 'today', 'morning'], {
    explain: 'हिजो (hijo) = yesterday.' }),
  choice(J, 'j-saturday', 'words', 'Which day is शनिबार?', ['Saturday', 'Sunday', 'Monday', 'Friday'], {
    explain: 'शनिबार = Saturday, the weekly holiday in Nepal. आइतबार = Sunday.' }),
  choice(J, 'j-sunday', 'words', 'How do you say Sunday?', ['आइतबार', 'सोमबार', 'शनिबार', 'बिहीबार'], {
    explain: 'आइतबार = Sunday, सोमबार = Monday.' }),
  choice(J, 'j-morning', 'words', 'What does बिहान mean?', ['morning', 'afternoon', 'evening', 'night'], {
    explain: 'बिहान = morning, दिउँसो = afternoon, बेलुका = evening, राति = night.' }),

  // Reading (stories from "Read and retell")
  choice(J, 'j-r-cups-1', 'reading', 'Which cup does Mira take?', ['The blue cup', 'The red cup', 'Both cups', 'No cup'], {
    passage: CUPS, explain: 'उसले निलो कप लिन्छे। निलो = blue.' }),
  choice(J, 'j-r-cups-2', 'reading', 'What is in the red cup?', ['Milk', 'Water', 'Tea', 'Nothing'], {
    passage: CUPS, explain: 'रातो कपमा दूध छ। = There is milk in the red cup.' }),
  choice(J, 'j-r-cups-3', 'reading', 'Why does Mira take a cup?', ['She is thirsty', 'She is hungry', 'She is cold', 'Her mother asks her'], {
    passage: CUPS, explain: 'मीरालाई तिर्खा लागेको छ। = Mira is thirsty.' }),
  choice(J, 'j-r-hat-1', 'reading', 'Where is the hat in the end?', ['Inside a shoe', 'Inside the bag', 'On the table', 'Outside in the snow'], {
    passage: HAT, explain: 'एउटा जुत्ताभित्र टोपी छ! = The hat is inside a shoe!' }),
  choice(J, 'j-r-hat-2', 'reading', 'What does Ravi find in the bag?', ['A book', 'His hat', 'Shoes', 'Snow'], {
    passage: HAT, explain: 'झोलाभित्र किताब छ, तर टोपी छैन। = There is a book in the bag, but no hat.' }),
  choice(J, 'j-r-hat-3', 'reading', 'Why does Ravi need his hat?', ['It is snowing outside', 'It is very sunny', 'He is going to school', 'His sister asked for it'], {
    passage: HAT, explain: 'बाहिर हिउँ परेको छ। = It has snowed outside.' }),
  choice(J, 'j-r-plate-1', 'reading', 'How many plates are on the table at the end?', ['Three', 'Two', 'One', 'Four'], {
    passage: PLATE, explain: 'There were two, and दिदी brings अर्को (another) one for भाइ: three.' }),
  choice(J, 'j-r-plate-2', 'reading', 'Who needs the extra plate?', ['Younger brother (भाइ)', 'Older sister (दिदी)', 'Mother', 'The narrator'], {
    passage: PLATE, explain: 'भाइ पनि आउँछ। = Younger brother comes too.' }),
  choice(J, 'j-r-plate-3', 'reading', 'What does अर्को mean?', ['another', 'big', 'empty', 'last'], {
    passage: PLATE, explain: 'अर्को थाल = another plate.' }),
  choice(J, 'j-r-window-1', 'reading', 'Why does Anu move?', ['Raindrops come in through the open window', 'She is tired of reading', 'Someone calls her', 'The sofa is warmer'], {
    passage: WINDOW, explain: 'खुला झ्यालबाट पानीका थोपा भित्र आउँछन्। = Drops of rain come in through the open window.' }),
  choice(J, 'j-r-window-2', 'reading', 'Where does Anu finish the story?', ['On the sofa', 'By the window', 'In bed', 'Outside'], {
    passage: WINDOW, explain: 'अनु किताब उठाउँछे र सोफामा बस्छे।' }),
  choice(J, 'j-r-shop-1', 'reading', 'What did Mother ask Suman to bring?', ['Milk and two apples', 'Milk and one apple', 'Two bananas', 'Water and apples'], {
    passage: SHOP, explain: '“दूध र दुईवटा स्याउ ल्याऊ है।” = Bring milk and two apples.' }),
  choice(J, 'j-r-shop-2', 'reading', 'How did Suman remember the second apple?', ['He checked the list again', 'The shopkeeper told him', 'Mother phoned him', 'He saw it at home'], {
    passage: SHOP, explain: 'उसले सूची फेरि हेर्‍यो = he looked at the list again.' }),
  choice(J, 'j-r-call-1', 'reading', 'Where is it snowing?', ['Where Maya is', 'Where Grandma is', 'In both places', 'Nowhere'], {
    passage: CALL, explain: 'Maya says “यहाँ हिउँ परिरहेको छ” — here (at Maya’s) it is snowing.' }),
  choice(J, 'j-r-call-2', 'reading', 'What is the weather at Grandma’s window?', ['Sunny', 'Snowy', 'Rainy', 'Windy'], {
    passage: CALL, explain: 'Grandma says “यहाँ त घाम लागेको छ!” — here it is sunny.' }),
  choice(J, 'j-r-banana-1', 'reading', 'How many bananas were in the basket?', ['Only one', 'Two', 'Three', 'None'], {
    passage: BANANA, explain: 'एउटा मात्र केरा = only one banana. मात्र = only.' }),
  choice(J, 'j-r-banana-2', 'reading', 'What does Rita do with the banana?', ['Splits it in two and shares', 'Eats it all', 'Gives it all to Neel', 'Puts it back'], {
    passage: BANANA, explain: 'रीताले केरा दुई भागमा बाँडी। उसले एउटा भाग नीललाई दिई।' }),
  choice(J, 'j-r-boat-1', 'reading', 'What happened first?', ['The rain stopped', 'The boat moved', 'The wind blew', 'Isha made a boat'], {
    passage: BOAT, explain: 'पानी पर्न छोड्यो। = The rain stopped. That is the first sentence.' }),
  choice(J, 'j-r-boat-2', 'reading', 'What made the boat move?', ['The wind', 'Isha pushed it', 'The rain', 'A dog'], {
    passage: BOAT, explain: 'हावा चल्यो। डुङ्गा बिस्तारै अगाडि बढ्यो। The wind blew, and the boat moved slowly forward.' }),
  choice(J, 'j-r-boat-3', 'reading', 'What is कागजको डुङ्गा?', ['A paper boat', 'A paper hat', 'A puddle', 'A notebook'], {
    passage: BOAT, explain: 'कागज = paper, डुङ्गा = boat.' }),

  // Culture
  choice(J, 'j-c-tika', 'culture', 'Dashain tika is a mixture of rice, yogurt and…', ['vermilion (red powder)', 'turmeric', 'sugar', 'flower petals'], {
    explain: 'Tika is rice, yogurt and vermilion, given by elders with blessings (आशीर्वाद).' }),
  choice(J, 'j-c-jamara', 'culture', 'What is जमरा (jamara)?', ['Sacred yellow grass grown during Dashain', 'A Dashain sweet', 'A kite', 'A drum'], {
    explain: 'Jamara is sprouted during Dashain and given with tika.' }),
  choice(J, 'j-c-blessing', 'culture', 'What does आशीर्वाद (aashirbad) mean?', ['blessing', 'family', 'festival', 'gift'], {
    explain: 'Elders give आशीर्वाद (blessings) with tika.' }),
  choice(J, 'j-c-happy-dashain', 'culture', 'How do you say “Happy Dashain!”?', ['दशैँको शुभकामना!', 'दशैँ कहाँ छ?', 'धन्यवाद दशैँ!', 'शुभ रात्रि दशैँ!'], {
    explain: 'शुभकामना = good wishes. दशैँको शुभकामना! = Happy Dashain!' }),
  choice(J, 'j-c-laxmi', 'culture', 'On Laxmi Puja, homes are lit to welcome the goddess of…', ['wealth', 'rain', 'learning', 'the harvest moon'], {
    explain: 'Laxmi is the goddess of wealth. Homes glow with lamps and marigolds.' }),
  choice(J, 'j-c-tihar-animals', 'culture', 'Which animals are honoured during Tihar?', ['Crows, dogs, cows and oxen', 'Tigers and elephants', 'Fish and birds', 'Cats and goats'], {
    explain: 'Tihar celebrates crows, dogs, cows, oxen and brothers.' }),
  choice(J, 'j-c-new-year', 'culture', 'When is Nepali New Year?', ['Mid-April', '1 January', 'Mid-October', 'Mid-July'], {
    explain: 'Nepal uses the Bikram Sambat calendar. Its New Year falls in mid-April.' }),
  choice(J, 'j-c-patro', 'culture', 'What is a पात्रो (patro)?', ['A calendar', 'A letter', 'A plate', 'A temple'], {
    explain: 'पात्रो = calendar.' }),
  choice(J, 'j-c-pashupati', 'culture', 'Pashupatinath Temple in Kathmandu is dedicated to…', ['Lord Shiva', 'Lord Buddha', 'Goddess Laxmi', 'Lord Krishna'], {
    explain: 'Pashupatinath, on the Bagmati river, is one of the holiest temples of Shiva.' }),
  choice(J, 'j-c-mandir', 'culture', 'What is a मन्दिर (mandir)?', ['A temple', 'A river', 'A market', 'A school'], {
    explain: 'मन्दिर = temple, नदी = river.' }),
  choice(J, 'j-c-achar', 'culture', 'In a dal bhat meal, what is अचार?', ['Pickle', 'Lentil soup', 'Rice', 'Tea'], {
    explain: 'अचार (achar) is a pickle or relish served with dal bhat.' }),
  choice(J, 'j-c-dalbhat-power', 'culture', 'Complete the saying: “Dal bhat power, …”', ['24 hour!', 'all day long!', 'every hour!', 'big and strong!'], {
    explain: '“Dal bhat power, 24 hour!” is a well-known saying in Nepal.' }),
]
