// More language questions for every level: new words, everyday grammar, word order,
// proverbs and short reading. Correct option first. Ids use a "2" level prefix
// (l2-, p2-, j2-, s2-) and are progress keys: never rename one.

import type { Question } from './types'
import { choice, order } from './helpers'

const L = 'little' as const
const P = 'primary' as const
const J = 'junior' as const
const S = 'senior' as const

const KITE = 'आज आकाश सफा छ। राम र सीता छतमा चङ्गा उडाउँछन्। रामको चङ्गा रातो छ। सीताको चङ्गा पहेंलो छ। हावा चल्छ र रातो चङ्गा रुखमा अड्किन्छ। सीता हाँस्छे, अनि दुवै मिलेर पहेंलो चङ्गा उडाउँछन्।'
const MARKET = 'शनिबार बिहान हजुरबुबा र म बजार गयौँ। हामीले आलु, प्याज र गोलभेँडा किन्यौँ। पसलेले भने, “आज गोलभेँडा सस्तो छ।” हजुरबुबाले दुई किलो किन्नुभयो। घर फर्कंदा पानी पर्‍यो, तर हामीसँग छाता थियो।'
const LETTER = 'प्रिय साथी, म अहिले पोखरामा छु। हिजो हामी फेवा तालमा डुङ्गा चढ्यौँ। आज बिहान सबेरै सराङकोटबाट हिमाल हेर्‍यौँ। माछापुच्छ्रे घाममा सुनौलो देखिन्थ्यो। भोलि हामी काठमाडौं फर्कनेछौँ। तिमीलाई धेरै सम्झना। तिम्रो साथी, अनु।'

export const MORE: Question[] = [
  // ── Little learners: new words with pictures ──────────────────
  choice(L, 'l2-monkey', 'words', 'Which word means monkey?', ['बाँदर (baandar)', 'बिरालो (biraalo)', 'माछा (maachhaa)'], {
    show: '🐒', explain: 'बाँदर (baandar) means monkey.' }),
  choice(L, 'l2-bird', 'words', 'Which word means bird?', ['चरा (charaa)', 'कुकुर (kukur)', 'गाई (gaai)'], {
    show: '🐦', explain: 'चरा (charaa) means bird.' }),
  choice(L, 'l2-horse', 'words', 'Which word means horse?', ['घोडा (ghodaa)', 'हात्ती (haatti)', 'बाघ (baagh)'], {
    show: '🐴', explain: 'घोडा (ghodaa) means horse.' }),
  choice(L, 'l2-goat', 'words', 'Which word means goat?', ['बाख्रा (baakhraa)', 'बाँदर (baandar)', 'चरा (charaa)'], {
    show: '🐐', explain: 'बाख्रा (baakhraa) means goat.' }),
  choice(L, 'l2-hen', 'words', 'Which word means hen?', ['कुखुरा (kukhuraa)', 'घोडा (ghodaa)', 'माछा (maachhaa)'], {
    show: '🐔', explain: 'कुखुरा (kukhuraa) means chicken or hen.' }),
  choice(L, 'l2-duck', 'words', 'Which word means duck?', ['हाँस (haans)', 'कुखुरा (kukhuraa)', 'बिरालो (biraalo)'], {
    show: '🦆', explain: 'हाँस (haans) means duck.' }),
  choice(L, 'l2-bear', 'words', 'Which word means bear?', ['भालु (bhaalu)', 'बाघ (baagh)', 'गाई (gaai)'], {
    show: '🐻', explain: 'भालु (bhaalu) means bear.' }),
  choice(L, 'l2-rabbit', 'words', 'Which word means rabbit?', ['खरायो (kharaayo)', 'बाँदर (baandar)', 'घोडा (ghodaa)'], {
    show: '🐰', explain: 'खरायो (kharaayo) means rabbit.' }),
  choice(L, 'l2-butterfly', 'words', 'Which word means butterfly?', ['पुतली (putali)', 'चरा (charaa)', 'माछा (maachhaa)'], {
    show: '🦋', explain: 'पुतली (putali) means butterfly.' }),
  choice(L, 'l2-mango', 'words', 'Which word means mango?', ['आँप (aanp)', 'स्याउ (syaau)', 'केरा (keraa)'], {
    show: '🥭', explain: 'आँप (aanp) means mango.' }),
  choice(L, 'l2-orange', 'words', 'Which word means orange (the fruit)?', ['सुन्तला (suntalaa)', 'आँप (aanp)', 'केरा (keraa)'], {
    show: '🍊', explain: 'सुन्तला (suntalaa) means orange.' }),
  choice(L, 'l2-grapes', 'words', 'Which word means grapes?', ['अङ्गुर (angur)', 'सुन्तला (suntalaa)', 'स्याउ (syaau)'], {
    show: '🍇', explain: 'अङ्गुर (angur) means grapes.' }),
  choice(L, 'l2-tree', 'words', 'Which word means tree?', ['रुख (rukh)', 'फूल (phool)', 'घर (ghar)'], {
    show: '🌳', explain: 'रुख (rukh) means tree.' }),
  choice(L, 'l2-flower', 'words', 'Which word means flower?', ['फूल (phool)', 'रुख (rukh)', 'तारा (taaraa)'], {
    show: '🌸', explain: 'फूल (phool) means flower.' }),
  choice(L, 'l2-moon', 'words', 'Which word means moon?', ['जून (joon)', 'घाम (ghaam)', 'तारा (taaraa)'], {
    show: '🌙', explain: 'जून (joon) means moon. A more formal word is चन्द्रमा.' }),
  choice(L, 'l2-star', 'words', 'Which word means star?', ['तारा (taaraa)', 'जून (joon)', 'बादल (baadal)'], {
    show: '⭐', explain: 'तारा (taaraa) means star.' }),
  choice(L, 'l2-house', 'words', 'Which word means house or home?', ['घर (ghar)', 'रुख (rukh)', 'फूल (phool)'], {
    show: '🏠', explain: 'घर (ghar) means house or home.' }),
  choice(L, 'l2-foot', 'words', 'Which word means leg or foot?', ['खुट्टा (khuttaa)', 'हात (haat)', 'कान (kaan)'], {
    show: '🦶', explain: 'खुट्टा (khuttaa) means leg or foot.' }),
  choice(L, 'l2-tooth', 'words', 'Which word means tooth?', ['दाँत (daant)', 'नाक (naak)', 'आँखा (aankhaa)'], {
    show: '🦷', explain: 'दाँत (daant) means tooth. Brush them every day!' }),
  choice(L, 'l2-hair', 'words', 'Which word means hair (on your head)?', ['कपाल (kapaal)', 'मुख (mukh)', 'हात (haat)'], {
    show: '💇', explain: 'कपाल (kapaal) means hair.' }),
  choice(L, 'l2-big', 'words', 'The elephant is very… Which word means big?', ['ठूलो (thulo)', 'सानो (saano)', 'रातो (raato)'], {
    show: '🐘', explain: 'ठूलो (thulo) means big. सानो (saano) means small.' }),
  choice(L, 'l2-small', 'words', 'The mouse is tiny. Which word means small?', ['सानो (saano)', 'ठूलो (thulo)', 'निलो (nilo)'], {
    show: '🐭', explain: 'सानो (saano) means small.' }),
  choice(L, 'l2-hungry', 'phrases', 'Your tummy is rumbling. What do you say?', ['मलाई भोक लाग्यो। (Malaai bhok laagyo.)', 'मलाई निद्रा लाग्यो। (Malaai nidraa laagyo.)', 'शुभ प्रभात! (Shubha prabhaat!)'], {
    show: '😋', explain: 'मलाई भोक लाग्यो means “I’m hungry.” निद्रा लाग्यो means “I’m sleepy.”' }),
  choice(L, 'l2-sleepy', 'phrases', 'You are yawning at bedtime. What do you say?', ['मलाई निद्रा लाग्यो। (Malaai nidraa laagyo.)', 'मलाई भोक लाग्यो। (Malaai bhok laagyo.)', 'धन्यवाद! (Dhanyabaad!)'], {
    show: '🥱', explain: 'निद्रा (nidraa) means sleep. मलाई निद्रा लाग्यो = I’m sleepy.' }),
  choice(L, 'l2-come-here', 'phrases', 'Mum waves at you. What does यता आऊ। (Yataa aau.) mean?', ['Come here.', 'Go away.', 'Sit down.'], {
    show: '👋', explain: 'यता (yataa) means this way, here. आऊ (aau) means come.' }),

  // ── Primary: days, time, questions, opposites and verbs ────────
  choice(P, 'p2-monday', 'words', 'Which day is सोमबार (sombaar)?', ['Monday', 'Sunday', 'Friday', 'Wednesday'], {
    explain: 'सोमबार = Monday. सोम is the moon.' }),
  choice(P, 'p2-tuesday', 'words', 'Which day is मङ्गलबार (mangalbaar)?', ['Tuesday', 'Thursday', 'Saturday', 'Monday'], {
    explain: 'मङ्गलबार = Tuesday. मङ्गल is the planet Mars.' }),
  choice(P, 'p2-wednesday', 'words', 'Which day is बुधबार (budhbaar)?', ['Wednesday', 'Tuesday', 'Friday', 'Sunday'], {
    explain: 'बुधबार = Wednesday. बुध is the planet Mercury.' }),
  choice(P, 'p2-thursday', 'words', 'Which day is बिहीबार (bihibaar)?', ['Thursday', 'Monday', 'Saturday', 'Wednesday'], {
    explain: 'बिहीबार = Thursday. बिही comes from Brihaspati, the planet Jupiter.' }),
  choice(P, 'p2-friday', 'words', 'Which day is शुक्रबार (shukrabaar)?', ['Friday', 'Thursday', 'Sunday', 'Tuesday'], {
    explain: 'शुक्रबार = Friday. शुक्र is the planet Venus.' }),
  choice(P, 'p2-day-after-friday', 'words', 'Which day comes after शुक्रबार (Friday)?', ['शनिबार', 'आइतबार', 'सोमबार', 'बिहीबार'], {
    explain: 'शनिबार (Saturday) comes after Friday. It is the weekly holiday in Nepal.' }),
  choice(P, 'p2-evening', 'words', 'What does बेलुका (beluka) mean?', ['Evening', 'Morning', 'Noon', 'Midnight'], {
    explain: 'बिहान = morning, दिउँसो = afternoon, बेलुका = evening, राति = night.' }),
  choice(P, 'p2-night', 'words', 'What does राति (raati) mean?', ['At night', 'In the morning', 'In the afternoon', 'Every day'], {
    explain: 'राति = at night. शुभ रात्रि = good night.' }),
  choice(P, 'p2-afternoon', 'words', 'What does दिउँसो (diunso) mean?', ['Afternoon', 'Evening', 'Morning', 'Night'], {
    explain: 'दिउँसो is the middle of the day, the afternoon.' }),
  choice(P, 'p2-who', 'phrases', 'Which question word means “who”?', ['को', 'के', 'कहाँ', 'कति'], {
    explain: 'को (ko) = who. उहाँ को हुनुहुन्छ? = Who is he/she?' }),
  choice(P, 'p2-what', 'phrases', 'Which question word means “what”?', ['के', 'को', 'कहिले', 'किन'], {
    explain: 'के (ke) = what. यो के हो? = What is this?' }),
  choice(P, 'p2-when', 'phrases', 'Which question word means “when”?', ['कहिले', 'कहाँ', 'को', 'के'], {
    explain: 'कहिले (kahile) = when. तिमी कहिले आउँछौ? = When will you come?' }),
  choice(P, 'p2-how-many', 'phrases', 'Which question word means “how many” or “how much”?', ['कति', 'कस्तो', 'किन', 'को'], {
    explain: 'कति (kati) = how many / how much. यसको कति पर्छ? = How much does this cost?' }),
  choice(P, 'p2-hot', 'words', 'Which word means hot (like tea)?', ['तातो (taato)', 'चिसो (chiso)', 'मीठो (meetho)', 'सानो (saano)'], {
    explain: 'तातो = hot, चिसो = cold.' }),
  choice(P, 'p2-cold', 'words', 'Which word is the opposite of तातो (hot)?', ['चिसो (chiso)', 'ठूलो (thulo)', 'मीठो (meetho)', 'नयाँ (nayaan)'], {
    explain: 'चिसो पानी = cold water.' }),
  choice(P, 'p2-many', 'words', 'Which word is the opposite of थोरै (a little)?', ['धेरै (dherai)', 'सानो (saano)', 'चिसो (chiso)', 'तल (tala)'], {
    explain: 'धेरै = a lot, many, very. थोरै = a little, few.' }),
  choice(P, 'p2-up-down', 'words', 'Which word is the opposite of माथि (up, above)?', ['तल (tala)', 'भित्र (bhitra)', 'बाहिर (baahira)', 'यहाँ (yahaan)'], {
    explain: 'माथि = up, above. तल = down, below.' }),
  choice(P, 'p2-tasty', 'words', 'Dal bhat is मीठो! What does मीठो (meetho) mean?', ['Tasty', 'Spicy', 'Cold', 'Too much'], {
    explain: 'मीठो = tasty, delicious. खाना मीठो छ = The food is tasty.' }),
  choice(P, 'p2-eat', 'words', 'What does खानु (khaanu) mean?', ['To eat', 'To drink', 'To sleep', 'To write'], {
    explain: 'खानु = to eat. म भात खान्छु = I eat rice.' }),
  choice(P, 'p2-drink', 'words', 'What does पिउनु (piunu) mean?', ['To drink', 'To eat', 'To read', 'To play'], {
    explain: 'पिउनु = to drink. म पानी पिउँछु = I drink water.' }),
  choice(P, 'p2-sleep', 'words', 'What does सुत्नु (sutnu) mean?', ['To sleep', 'To sit', 'To walk', 'To sing'], {
    explain: 'सुत्नु = to sleep or lie down.' }),
  choice(P, 'p2-write', 'words', 'What does लेख्नु (lekhnu) mean?', ['To write', 'To read', 'To draw', 'To run'], {
    explain: 'लेख्नु = to write. पढ्नु = to read.' }),
  choice(P, 'p2-read', 'words', 'What does पढ्नु (padhnu) mean?', ['To read or study', 'To write', 'To cook', 'To jump'], {
    explain: 'म किताब पढ्छु = I read a book.' }),
  choice(P, 'p2-market', 'words', 'What does बजार (bajaar) mean?', ['Market', 'School', 'Hospital', 'Temple'], {
    explain: 'बजार = market, where we buy vegetables and things.' }),
  choice(P, 'p2-hospital', 'words', 'What does अस्पताल (aspataal) mean?', ['Hospital', 'Market', 'Bank', 'Park'], {
    explain: 'अस्पताल = hospital. डाक्टर (doctor) works there.' }),
  choice(P, 'p2-happy', 'words', 'What does खुसी (khusi) mean?', ['Happy', 'Sad', 'Angry', 'Tired'], {
    explain: 'म खुसी छु = I am happy. दुःखी = sad.' }),
  choice(P, 'p2-sad', 'words', 'Which word means sad?', ['दुःखी (dukhi)', 'खुसी (khusi)', 'मीठो (meetho)', 'ठूलो (thulo)'], {
    explain: 'दुःखी = sad. Notice the ः (visarga) in the middle.' }),
  order(P, 'p2-o-eat-rice', 'sentences', 'I eat rice.', ['म', 'भात', 'खान्छु।'], {
    explain: 'Nepali puts the verb last: I + rice + eat.' }),
  order(P, 'p2-o-drink-tea', 'sentences', 'Grandma drinks tea.', ['हजुरआमा', 'चिया', 'पिउनुहुन्छ।'], {
    explain: 'पिउनुहुन्छ is the respectful form of “drinks”, used for elders.' }),
  order(P, 'p2-o-cat-small', 'sentences', 'The cat is small.', ['बिरालो', 'सानो', 'छ।'], {
    explain: 'बिरालो (cat) + सानो (small) + छ (is).' }),

  // ── Upper primary: postpositions, tenses, directions, months ───
  choice(J, 'j2-from', 'phrases', 'In म पोखराबाट आएँ, what does -बाट mean?', ['From', 'To', 'With', 'Until'], {
    explain: 'पोखराबाट = from Pokhara. म पोखराबाट आएँ = I came from Pokhara.' }),
  choice(J, 'j2-with', 'phrases', 'In म साथीसँग खेल्छु, what does -सँग mean?', ['With', 'From', 'For', 'Inside'], {
    explain: 'साथीसँग = with a friend.' }),
  choice(J, 'j2-until', 'phrases', 'In साँझसम्म, what does -सम्म mean?', ['Until / up to', 'From', 'After', 'Because'], {
    explain: 'साँझसम्म = until evening. यहाँदेखि त्यहाँसम्म = from here to there.' }),
  choice(J, 'j2-of', 'phrases', 'In रामको घर, what does -को mean?', ['’s / of (Ram’s house)', 'With', 'From', 'In'], {
    explain: '-को shows belonging: रामको घर = Ram’s house.' }),
  choice(J, 'j2-to-lai', 'phrases', 'In मैले भाइलाई किताब दिएँ, who got the book?', ['भाइ (younger brother)', 'मैले (I)', 'किताब (the book)', 'Nobody'], {
    explain: '-लाई marks the person who receives: भाइलाई = to my younger brother.' }),
  choice(J, 'j2-present', 'sentences', 'Which sentence means “I eat”?', ['म खान्छु।', 'म खाँदैछु।', 'मैले खाएँ।', 'म खानेछु।'], {
    explain: 'खान्छु = I eat (usually). खाँदैछु = I am eating. खाएँ = I ate. खानेछु = I will eat.' }),
  choice(J, 'j2-progressive', 'sentences', 'Which sentence means “I am eating (right now)”?', ['म खाँदैछु।', 'म खान्छु।', 'मैले खाएँ।', 'म खानेछु।'], {
    explain: '-दै छु shows something happening now: म पढ्दैछु = I am reading.' }),
  choice(J, 'j2-past', 'sentences', 'Which sentence means “I ate”?', ['मैले खाएँ।', 'म खान्छु।', 'म खाँदैछु।', 'म खानेछु।'], {
    explain: 'In the past tense, म becomes मैले with a verb that takes an object.' }),
  choice(J, 'j2-future', 'sentences', 'Which sentence means “I will eat”?', ['म खानेछु।', 'मैले खाएँ।', 'म खाँदैछु।', 'म खान्छु।'], {
    explain: '-नेछु marks the future: म भोलि जानेछु = I will go tomorrow.' }),
  choice(J, 'j2-plural', 'words', 'How do you say “children” (more than one child)?', ['केटाकेटीहरू', 'केटाकेटीको', 'केटाकेटीलाई', 'केटाकेटीबाट'], {
    explain: '-हरू makes a plural: साथी → साथीहरू (friends).' }),
  choice(J, 'j2-plural-books', 'words', 'What does किताबहरू mean?', ['Books', 'A book', 'In the book', 'From the book'], {
    explain: 'किताब + हरू = books.' }),
  choice(J, 'j2-chhaina', 'sentences', 'Which sentence means “There is no milk”?', ['दूध छैन।', 'दूध छ।', 'दूध होइन।', 'दूध हो।'], {
    explain: 'छैन is the negative of छ (there is / is somewhere).' }),
  choice(J, 'j2-hoina', 'sentences', 'Which sentence means “This is not my bag”?', ['यो मेरो झोला होइन।', 'यो मेरो झोला छैन।', 'यो मेरो झोला हो।', 'मेरो झोला यहाँ छ।'], {
    explain: 'होइन is the negative of हो (is, saying what something is).' }),
  choice(J, 'j2-ho-chha', 'sentences', 'Which word fits? किताब टेबुलमा ___। (The book is on the table.)', ['छ', 'हो', 'होइन', 'हुन्'], {
    explain: 'Use छ for where something is. Use हो for what something is: यो किताब हो।' }),
  choice(J, 'j2-east', 'words', 'Which word means east?', ['पूर्व (purba)', 'पश्चिम (pashchim)', 'उत्तर (uttar)', 'दक्षिण (dakshin)'], {
    explain: 'The sun rises in the पूर्व (east).' }),
  choice(J, 'j2-west', 'words', 'Which word means west?', ['पश्चिम (pashchim)', 'पूर्व (purba)', 'उत्तर (uttar)', 'दक्षिण (dakshin)'], {
    explain: 'The sun sets in the पश्चिम (west).' }),
  choice(J, 'j2-north', 'words', 'The Himalaya is to the north of Kathmandu. Which word means north?', ['उत्तर (uttar)', 'दक्षिण (dakshin)', 'पूर्व (purba)', 'पश्चिम (pashchim)'], {
    explain: 'उत्तर also means “answer”.' }),
  choice(J, 'j2-south', 'words', 'The Terai is to the south. Which word means south?', ['दक्षिण (dakshin)', 'उत्तर (uttar)', 'पूर्व (purba)', 'पश्चिम (pashchim)'], {
    explain: 'दक्षिण = south.' }),
  choice(J, 'j2-month-after-baisakh', 'words', 'Which Nepali month comes after बैशाख (Baisakh)?', ['जेठ (Jestha)', 'असार (Asar)', 'चैत (Chaitra)', 'माघ (Magh)'], {
    explain: 'बैशाख, जेठ, असार, साउन, भदौ, असोज, कात्तिक, मंसिर, पुस, माघ, फागुन, चैत.' }),
  choice(J, 'j2-month-dashain', 'culture', 'Dashain usually comes in which month?', ['असोज (Asoj)', 'माघ (Magh)', 'बैशाख (Baisakh)', 'असार (Asar)'], {
    explain: 'Dashain is usually in असोज or early कात्तिक.' }),
  choice(J, 'j2-month-monsoon', 'words', 'Rice planting happens in the monsoon month of…', ['असार (Asar)', 'पुस (Poush)', 'माघ (Magh)', 'चैत (Chaitra)'], {
    explain: 'असार १५ is National Paddy Day, when everyone plants rice.' }),
  choice(J, 'j2-garmi', 'words', 'What does गर्मी (garmi) mean?', ['Hot weather', 'Cold weather', 'Rain', 'Wind'], {
    explain: 'गर्मी = heat, hot season. जाडो = cold season.' }),
  choice(J, 'j2-jaado', 'words', 'मलाई जाडो भयो। What does it mean?', ['I feel cold.', 'I feel hot.', 'I am hungry.', 'I am tired.'], {
    explain: 'जाडो = cold. मलाई जाडो भयो = I feel cold.' }),
  choice(J, 'j2-tired', 'words', 'मलाई थकाइ लाग्यो। What does it mean?', ['I feel tired.', 'I feel cold.', 'I am happy.', 'I am late.'], {
    explain: 'थकाइ (thakaai) = tiredness.' }),
  order(J, 'j2-o-from-school', 'sentences', 'I came home from school.', ['म', 'स्कुलबाट', 'घर', 'आएँ।'], {
    explain: 'स्कुलबाट = from school. The verb आएँ (came) is last.' }),
  order(J, 'j2-o-with-friend', 'sentences', 'Rita plays with her friend.', ['रीता', 'साथीसँग', 'खेल्छे।'], {
    explain: 'साथीसँग = with a friend. खेल्छे = she plays.' }),
  order(J, 'j2-o-tomorrow', 'sentences', 'Tomorrow we will go to Pokhara.', ['भोलि', 'हामी', 'पोखरा', 'जानेछौँ।'], {
    explain: 'भोलि = tomorrow. जानेछौँ = we will go.' }),
  order(J, 'j2-o-not-cold', 'sentences', 'Today it is not cold.', ['आज', 'जाडो', 'छैन।'], {
    explain: 'छैन makes it negative.' }),
  choice(J, 'j2-r-kite-1', 'reading', 'Whose kite gets stuck in the tree?', ['Ram’s red kite', 'Sita’s yellow kite', 'Both kites', 'Nobody’s'], {
    passage: KITE, explain: 'रातो चङ्गा रुखमा अड्किन्छ: the red kite gets stuck. रामको चङ्गा रातो छ.' }),
  choice(J, 'j2-r-kite-2', 'reading', 'Where are Ram and Sita?', ['On the roof', 'In the classroom', 'At the river', 'In the market'], {
    passage: KITE, explain: 'छतमा = on the roof.' }),
  choice(J, 'j2-r-kite-3', 'reading', 'What do they do at the end?', ['Fly the yellow kite together', 'Go home crying', 'Buy a new kite', 'Climb the tree'], {
    passage: KITE, explain: 'दुवै मिलेर पहेंलो चङ्गा उडाउँछन् = the two of them fly the yellow kite together.' }),

  // ── Teens and adults: respect, modals, proverbs, formal words ──
  choice(S, 's2-ta', 'phrases', 'Which “you” is the most intimate (used with very close friends, young children or animals)?', ['तँ', 'तिमी', 'तपाईं', 'हजुर'], {
    explain: 'From least to most respectful: तँ, तिमी, तपाईं, हजुर.' }),
  choice(S, 's2-hajur', 'phrases', 'Which “you” shows the most respect?', ['हजुर', 'तपाईं', 'तिमी', 'तँ'], {
    explain: 'हजुर is used for elders, in-laws and very respected people. It also means “Yes?” or “Pardon?”' }),
  choice(S, 's2-timi-verb', 'sentences', 'Which verb goes with तिमी? तिमी कहाँ ___?', ['जान्छौ', 'जानुहुन्छ', 'जान्छस्', 'जान्छु'], {
    explain: 'तिमी जान्छौ, तपाईं जानुहुन्छ, तँ जान्छस्, म जान्छु.' }),
  choice(S, 's2-tapai-verb', 'sentences', 'Which verb goes with तपाईं? तपाईं के ___? (What do you eat?)', ['खानुहुन्छ', 'खान्छौ', 'खान्छस्', 'खान्छ'], {
    explain: 'The respectful verb ends in -नुहुन्छ.' }),
  choice(S, 's2-uhaa-verb', 'sentences', 'Talking about your teacher with respect: शिक्षक भोलि ___।', ['आउनुहुन्छ', 'आउँछ', 'आउँछस्', 'आउँछौ'], {
    explain: 'For a respected third person (उहाँ), use the -नुहुन्छ form too.' }),
  choice(S, 's2-sakchhu', 'sentences', 'What does म नेपाली बोल्न सक्छु। mean?', ['I can speak Nepali.', 'I must speak Nepali.', 'I want to speak Nepali.', 'I spoke Nepali.'], {
    explain: '-न सक्छु = I can. बोल्न सक्छु = I can speak.' }),
  choice(S, 's2-sakdina', 'sentences', 'How do you say “I can’t come today”?', ['म आज आउन सक्दिनँ।', 'म आज आउनुपर्छ।', 'म आज आउन चाहन्छु।', 'म आज आएँ।'], {
    explain: 'सक्दिनँ is the negative of सक्छु.' }),
  choice(S, 's2-parchha', 'sentences', 'What does मलाई जानुपर्छ। mean?', ['I have to go.', 'I can go.', 'I want to go.', 'I went.'], {
    explain: '-नुपर्छ = must, have to.' }),
  choice(S, 's2-parena', 'sentences', 'What does तिमीले आउनुपर्दैन। mean?', ['You don’t have to come.', 'You must come.', 'You can’t come.', 'You came.'], {
    explain: '-नुपर्दैन = don’t need to.' }),
  choice(S, 's2-man-lagchha', 'sentences', 'What does मलाई हिमाल हेर्न मन लाग्छ। mean?', ['I feel like seeing the mountains.', 'I have seen the mountains.', 'I must see the mountains.', 'I can’t see the mountains.'], {
    explain: '-न मन लाग्छ = I feel like / I want to.' }),
  choice(S, 's2-bhane', 'sentences', 'What does पानी पर्‍यो भने म आउँदिनँ। mean?', ['If it rains, I won’t come.', 'It rained, so I came.', 'Although it rained, I came.', 'When it stops raining, I’ll come.'], {
    explain: '… भने = if … . यदि can be added at the start: यदि पानी पर्‍यो भने …' }),
  choice(S, 's2-tapani', 'sentences', 'Which word means “although / even though”? थाकेको थिएँ, ___ काम सकेँ।', ['तापनि', 'त्यसैले', 'किनभने', 'भने'], {
    explain: 'तापनि = even so, nevertheless. “I was tired; even so, I finished the work.”' }),
  choice(S, 's2-proverb-ek-haat', 'culture', 'What does the proverb एक हातले ताली बज्दैन mean?', ['It takes two to make a quarrel (or a success)', 'Clap loudly at festivals', 'One hand is enough', 'Always wash your hands'], {
    explain: 'Literally: “one hand can’t clap.”' }),
  choice(S, 's2-proverb-dhairya', 'culture', 'What does धैर्यको फल मीठो mean?', ['Patience brings sweet rewards', 'Fruit is sweet in summer', 'Eat fruit slowly', 'Don’t wait for anything'], {
    explain: 'Literally: “the fruit of patience is sweet.”' }),
  choice(S, 's2-proverb-nachna', 'culture', 'What does नाच्न नजान्ने आँगन टेढो mean?', ['A bad workman blames his tools', 'The courtyard needs fixing', 'Dancing is difficult', 'Always dance outside'], {
    explain: 'Literally: “the one who can’t dance says the courtyard is crooked.”' }),
  choice(S, 's2-proverb-jasto', 'culture', 'What does जस्तो गर्‍यो, उस्तै पाइन्छ mean?', ['As you sow, so you reap', 'Copy what others do', 'Work is never finished', 'Better late than never'], {
    explain: 'Literally: “as you do, so you get.”' }),
  choice(S, 's2-proverb-hatti', 'culture', 'What does हात्ती आयो, हात्ती आयो, फुस्सा mean?', ['A lot of fuss that came to nothing', 'An elephant is coming', 'Big things move slowly', 'Run when you see danger'], {
    explain: 'It mocks great excitement that ends in something tiny.' }),
  choice(S, 's2-surya', 'words', 'Which everyday word means the same as सूर्य (surya)?', ['घाम (ghaam)', 'जून (joon)', 'तारा (taaraa)', 'बादल (baadal)'], {
    explain: 'सूर्य is the formal word for the sun. Everyday speech uses घाम for sunshine.' }),
  choice(S, 's2-chandrama', 'words', 'Which everyday word means the same as चन्द्रमा (chandramaa)?', ['जून (joon)', 'घाम (ghaam)', 'हिउँ (hiun)', 'आकाश (aakaash)'], {
    explain: 'चन्द्रमा and जून both mean the moon.' }),
  choice(S, 's2-pustak', 'words', 'Which word means the same as पुस्तक (pustak)?', ['किताब (kitaab)', 'कलम (kalam)', 'कापी (kaapi)', 'झोला (jholaa)'], {
    explain: 'पुस्तक is the formal word for book. पुस्तकालय = library.' }),
  choice(S, 's2-jal', 'words', 'Which everyday word means the same as जल (jal)?', ['पानी (paani)', 'दूध (doodh)', 'आगो (aago)', 'हावा (haawaa)'], {
    explain: 'जल is the formal word for water, as in जलविद्युत् (hydropower).' }),
  choice(S, 's2-vidyarthi', 'words', 'What does विद्यार्थी (vidyaarthi) mean?', ['Student', 'Teacher', 'School', 'Library'], {
    explain: 'विद्यार्थी = student. शिक्षक = teacher. विद्यालय = school.' }),
  choice(S, 's2-shikshak', 'words', 'What does शिक्षक (shikshak) mean?', ['Teacher', 'Student', 'Doctor', 'Farmer'], {
    explain: 'A female teacher is शिक्षिका. Many people also say गुरु or सर/मिस.' }),
  choice(S, 's2-shra', 'letters', 'Which two letters join to make श्र, as in श्रीमान्?', ['श् + र', 'स् + र', 'ष् + र', 'श् + त'], {
    explain: 'श्र = श् (sha, with halanta) + र (ra).' }),
  choice(S, 's2-dya', 'letters', 'Which two letters join to make द्य, as in विद्यालय?', ['द् + य', 'ध् + य', 'द् + र', 'ड् + य'], {
    explain: 'द्य = द् + य. विद्यालय (vidyaalaya) = school.' }),
  order(S, 's2-o-can-speak', 'sentences', 'I can speak a little Nepali.', ['म', 'अलि-अलि', 'नेपाली', 'बोल्न', 'सक्छु।'], {
    explain: 'अलि-अलि = a little. बोल्न सक्छु = can speak.' }),
  order(S, 's2-o-must-study', 'sentences', 'I have to study for the exam today.', ['आज', 'मैले', 'परीक्षाको', 'लागि', 'पढ्नुपर्छ।'], {
    explain: 'With -नुपर्छ, “I” is मैले. परीक्षाको लागि = for the exam.' }),
  order(S, 's2-o-if-rain', 'sentences', 'If it rains, we will stay at home.', ['पानी', 'पर्‍यो', 'भने', 'हामी', 'घरमै', 'बस्छौँ।'], {
    explain: 'भने = if. घरमै = right at home.' }),
  choice(S, 's2-r-market-1', 'reading', 'Who went to the market?', ['The narrator and Grandpa', 'Grandma and the shopkeeper', 'The narrator alone', 'The whole family'], {
    passage: MARKET, explain: 'हजुरबुबा र म बजार गयौँ = Grandpa and I went to the market.' }),
  choice(S, 's2-r-market-2', 'reading', 'Why did Grandpa buy two kilos of tomatoes?', ['They were cheap that day', 'They were his favourite', 'Grandma asked for them', 'The shop was closing'], {
    passage: MARKET, explain: 'आज गोलभेँडा सस्तो छ = tomatoes are cheap today. सस्तो = cheap.' }),
  choice(S, 's2-r-market-3', 'reading', 'What happened on the way home?', ['It rained, but they had an umbrella', 'They lost the vegetables', 'They met a friend', 'The bus broke down'], {
    passage: MARKET, explain: 'पानी पर्‍यो, तर हामीसँग छाता थियो = it rained, but we had an umbrella.' }),
  choice(S, 's2-r-letter-1', 'reading', 'Where is Anu writing from?', ['Pokhara', 'Kathmandu', 'Chitwan', 'Lumbini'], {
    passage: LETTER, explain: 'म अहिले पोखरामा छु = I am in Pokhara now.' }),
  choice(S, 's2-r-letter-2', 'reading', 'What did Anu do this morning?', ['Watched the mountains from Sarangkot', 'Went boating on Phewa Lake', 'Flew back to Kathmandu', 'Visited a temple'], {
    passage: LETTER, explain: 'The boat ride was हिजो (yesterday). This morning they watched the Himalaya from Sarangkot.' }),
  choice(S, 's2-r-letter-3', 'reading', 'What does सुनौलो देखिन्थ्यो tell us about Machhapuchhre?', ['It looked golden in the sunlight', 'It was hidden by clouds', 'It was covered in rain', 'It looked very small'], {
    passage: LETTER, explain: 'सुनौलो = golden (from सुन, gold). देखिन्थ्यो = looked, appeared.' }),
]
