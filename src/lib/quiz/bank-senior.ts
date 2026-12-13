// Teens & adults (ages 13+, grade 7 and up). Respectful forms, past tense,
// reported speech and the "Tell a family story" readings, plus conjunct
// letters and culture in more depth. Correct option first.

import type { Question } from './types'
import { choice, order } from './helpers'

const S = 'senior' as const

const SAME_GAME = 'हजुरआमाले भन्नुभयो, “सानो छँदा म आँगनमा डोरी खेल्थेँ।” रिमाले भनी, “म पनि डोरी खेल्छु, तर विद्यालयको खेलमैदानमा।”'
const TWO_CLOCKS = 'कुशलले लेख्यो, “अहिले यहाँ बिहान छ। म विद्यालय जाँदै छु।” मामाले जवाफ दिनुभयो, “यहाँ त दिउँसो छ। तिमी घर फर्केपछि फोन गर है।”'
const PLAN = 'आज आँगनमा बसेर कथा सुन्ने योजना थियो। बाहिर घाम लागेको थियो, तर हावाले कापीका पाना पल्टाइरहेको थियो। त्यसैले सबै जना भित्र पसे। झ्यालबाट आँगन देखिन्थ्यो।'
const PHOTO = 'फोटोमा रातो झोला र एउटा बस देखिन्छ। आमाले भन्नुभयो, “त्यो झोला मेरो थियो जस्तो लाग्छ।” मामाले भन्नुभयो, “मलाई त त्यो झोला दिदीले बोकेको मात्र याद छ।”'
const POSTCARD = 'प्रिय दिदी, हिजो हामीले पुराना फोटो हेर्‍यौँ। एउटा फोटोमा हजुरआमा डोरी खेल्दै हुनुहुन्थ्यो। मलाई पनि खेल्न मन लाग्यो, त्यसैले मैले डोरी खोजेँ। तिमी सानो छँदा कुन खेल खेल्थ्यौ?'
const INVITE = 'शनिबार हाम्रो घरमा कथा सुन्न आउनुहोस्।'

export const SENIOR: Question[] = [
  // Respect and grammar
  choice(S, 's-respect-you', 'sentences', 'Which “you” is the respectful one to use with an elder?', ['तपाईं', 'तिमी', 'तँ', 'उ'], {
    explain: 'तपाईं is respectful. तिमी is for friends and younger people; तँ is very informal.' }),
  choice(S, 's-hunuhunchha', 'sentences', 'Why does उहाँ मेरी हजुरआमा हुनुहुन्छ। end in हुनुहुन्छ rather than हो?', ['It is the respectful form, used for an elder', 'It shows the past tense', 'It makes it a question', 'It means “not”'], {
    explain: 'हुनुहुन्छ is the honorific “is”. उहाँ is the respectful “he/she”.' }),
  choice(S, 's-uhaa', 'sentences', 'What is उहाँ (uhaã)?', ['A respectful “he” or “she”', '“Here”', '“Where”', 'A respectful “I”'], {
    explain: 'उहाँ refers to someone with respect, such as a grandparent or teacher.' }),
  choice(S, 's-meri', 'sentences', 'In मेरी हजुरआमा, why मेरी and not मेरो?', ['मेरी agrees with a female noun', 'मेरी is plural', 'मेरी is the past tense', 'मेरी is used only in questions'], {
    explain: 'Careful Nepali uses मेरी with female nouns (मेरी हजुरआमा) and मेरो otherwise (मेरो हजुरबुबा). Many speakers also say मेरो for both.' }),
  choice(S, 's-ergative-le', 'sentences', 'In आज मैले कथा पढेँ।, what does -ले in मैले mark?', ['The person who did the action, in the past', 'The place', 'The listener', 'Ownership'], {
    explain: 'With past actions on an object, the doer takes -ले: मैले (I), उसले (he/she), रीताले (Rita).' }),
  choice(S, 's-used-to', 'sentences', 'What does म डोरी खेल्थेँ। mean?', ['I used to skip rope.', 'I will skip rope.', 'I am skipping rope.', 'I want to skip rope.'], {
    explain: 'The -थेँ ending is the habitual past: खेल्थेँ = I used to play.' }),
  choice(S, 's-respect-used-to', 'sentences', 'You ask Grandpa how he used to get to school. Which verb is respectful?', ['जानुहुन्थ्यो', 'जान्थ्यौ', 'जान्थेँ', 'जान्छ'], {
    explain: 'स्कुल कसरी जानुहुन्थ्यो? uses the honorific habitual past. जान्थ्यौ is for a friend.' }),
  choice(S, 's-tyasaile', 'sentences', 'What does त्यसैले (tyasaile) mean?', ['so / for that reason', 'but', 'both', 'after returning'], {
    explain: 'It links a cause to its result: …त्यसैले सबै जना भित्र पसे। = …so everyone went inside.' }),
  choice(S, 's-duwai', 'sentences', 'What does दुवै mean?', ['both', 'two times', 'second', 'neither'], {
    explain: 'दुवैले खाए। = Both ate.' }),
  choice(S, 's-tara', 'sentences', 'Which word means “but”?', ['तर', 'र', 'कि', 'पनि'], {
    explain: 'तर = but, र = and, कि = or, पनि = also.' }),
  choice(S, 's-pani-also', 'sentences', 'In भाइ पनि आउँछ।, what does पनि mean?', ['also / too', 'water', 'now', 'only'], {
    explain: 'पनि = also. (पानी, with a long आ, is water.)' }),
  choice(S, 's-jasto-lagchha', 'sentences', 'What does जस्तो लाग्छ add to a sentence?', ['Uncertainty: “I think / it seems”', 'Certainty: “definitely”', 'A command', 'The future tense'], {
    explain: 'त्यो झोला मेरो थियो जस्तो लाग्छ। = I think that bag was mine.' }),
  choice(S, 's-pachhi', 'sentences', 'What does फर्केपछि mean?', ['after returning', 'before returning', 'while returning', 'without returning'], {
    explain: '-एपछि = after: घर फर्केपछि = after getting home; खाना खाएपछि = after eating.' }),
  choice(S, 's-aghi', 'sentences', 'What does फर्कनुअघि mean?', ['before returning', 'after returning', 'instead of returning', 'while returning'], {
    explain: '-नुअघि = before: घर फर्कनुअघि = before going home.' }),
  choice(S, 's-after-eating', 'sentences', 'How do you say “after eating”?', ['खाना खाएपछि', 'खाना खानुअघि', 'खाना खाँदै', 'खाना खाऊ'], {
    explain: 'खाएपछि = after eating. खानुअघि = before eating.' }),
  choice(S, 's-feminine-past', 'sentences', 'In उसले एउटा भाग नीललाई दिई।, what does the ending of दिई tell you?', ['The giver is female (Rita)', 'The giver is Neel', 'It happened many times', 'It is a polite request'], {
    explain: 'Past verbs can mark gender: दिई (she gave), दियो (he gave). Rita gave Neel a piece.' }),
  choice(S, 's-what-did-you-do', 'phrases', 'Grandpa asks आज के गर्‍यौ? What is he asking?', ['What did you do today?', 'What shall we do today?', 'What are you doing now?', 'What will you do tomorrow?'], {
    explain: 'गर्‍यौ is the past of गर्नु (to do), addressed to तिमी.' }),
  choice(S, 's-and-you', 'phrases', 'Which sentence respectfully asks “And what did you do?”', ['अनि तपाईंले के गर्नुभयो?', 'अनि तिमीले के गर्‍यौ?', 'तपाईं के गर्दै हुनुहुन्छ?', 'के गरौँ?'], {
    explain: 'तपाईंले … गर्नुभयो uses the respectful “you” and verb.' }),
  choice(S, 's-what-time', 'phrases', 'What does कति बजे आउँ? mean?', ['What time should I come?', 'How many are coming?', 'When are you leaving?', 'Can I come?'], {
    explain: 'कति बजे = at what time (o’clock). आउँ = should I come.' }),
  choice(S, 's-two-pm', 'phrases', 'How do you say “at two in the afternoon”?', ['दिउँसो दुई बजे', 'बिहान दुई बजे', 'राति दुई बजे', 'दुई दिनपछि'], {
    explain: 'दिउँसो = afternoon, दुई बजे = two o’clock.' }),
  choice(S, 's-polite-come', 'phrases', 'Which word invites an elder politely: “Please come”?', ['आउनुहोस्', 'आऊ', 'आइज', 'आउँछ'], {
    explain: 'आउनुहोस् is respectful. आऊ is for a friend, आइज is very informal.' }),

  // Reported speech
  choice(S, 's-report-who', 'sentences', 'दिदीले भन्नुभयो, “मैले हिजो एउटा पुरानो फोटो भेटेँ।” Who found the photo?', ['दिदी (older sister)', 'The person listening', 'The narrator', 'Nobody knows'], {
    explain: 'In दिदीको words, मैले (I) means दिदी. Retold: दिदीले हिजो एउटा पुरानो फोटो भेट्नुभएछ।' }),
  choice(S, 's-report-retell', 'sentences', 'भाइले भन्यो, “मैले फोटोमा बिरालो देखेँ।” Which sentence retells it to someone else?', ['भाइले फोटोमा बिरालो देखेछ।', 'मैले फोटोमा बिरालो देखेँ।', 'तिमीले फोटोमा बिरालो देख्यौ।', 'भाइ फोटोमा बिरालो हो।'], {
    explain: 'When you retell, मैले becomes भाइले, and -एछ shows you learned it rather than saw it yourself.' }),
  choice(S, 's-echha', 'sentences', 'What does the -एछ ending in देखेछ signal?', ['The speaker learned this, rather than witnessing it', 'A command', 'The far future', 'A question'], {
    explain: 'Nepali marks news you found out or were told: भेट्नुभएछ, देखेछ.' }),

  // Sentences in order
  order(S, 's-o-call-later', 'sentences', 'I will call you after I get home.', ['म', 'घर', 'फर्केपछि', 'तपाईंलाई', 'फोन', 'गर्छु।']),
  order(S, 's-o-invite', 'sentences', 'Please come to our home on Saturday to hear stories.', ['शनिबार', 'हाम्रो', 'घरमा', 'कथा', 'सुन्न', 'आउनुहोस्।']),
  order(S, 's-o-read-story', 'sentences', 'Today I read a story.', ['आज', 'मैले', 'कथा', 'पढेँ।']),
  order(S, 's-o-used-to', 'sentences', 'I used to skip rope in the courtyard.', ['म', 'आँगनमा', 'डोरी', 'खेल्थेँ।']),
  order(S, 's-o-grandma', 'sentences', 'She is my grandmother.', ['उहाँ', 'मेरी', 'हजुरआमा', 'हुनुहुन्छ।']),

  // Reading (from "Tell a family story")
  choice(S, 's-r-game-1', 'reading', 'What do Grandma and Rima have in common?', ['Both skip rope', 'Both play at school', 'Both are the same age', 'Neither likes games'], {
    passage: SAME_GAME, explain: 'Rima says म पनि डोरी खेल्छु — I skip rope too.' }),
  choice(S, 's-r-game-2', 'reading', 'What is different?', ['Where they play', 'The game', 'Who they play with', 'The time of day'], {
    passage: SAME_GAME, explain: 'Grandma played in the आँगन (courtyard); Rima plays at the school playground (खेलमैदान).' }),
  choice(S, 's-r-game-3', 'reading', 'What is the आँगन?', ['The courtyard', 'The school', 'The rope', 'The kitchen'], {
    passage: SAME_GAME, explain: 'आँगन = courtyard. आँगनमा = in the courtyard.' }),
  choice(S, 's-r-clocks-1', 'reading', 'Who is going to school?', ['Kushal', 'Mama (uncle)', 'Both of them', 'Nobody'], {
    passage: TWO_CLOCKS, explain: 'Kushal writes म विद्यालय जाँदै छु — I am on my way to school.' }),
  choice(S, 's-r-clocks-2', 'reading', 'For whom is it afternoon?', ['Mama (uncle)', 'Kushal', 'Both', 'Neither'], {
    passage: TWO_CLOCKS, explain: 'Mama replies यहाँ त दिउँसो छ — here it is afternoon. They live in different time zones.' }),
  choice(S, 's-r-clocks-3', 'reading', 'When should Kushal call?', ['After he gets home', 'Before school', 'Right now', 'Tomorrow morning'], {
    passage: TWO_CLOCKS, explain: 'तिमी घर फर्केपछि फोन गर है। = Call after you get home.' }),
  choice(S, 's-r-mama', 'reading', 'Who is मामा?', ['Mother’s brother', 'Father’s brother', 'Grandfather', 'Older brother'], {
    passage: TWO_CLOCKS, explain: 'मामा is your mother’s brother. Father’s younger brother is काका.' }),
  choice(S, 's-r-plan-1', 'reading', 'Why did everyone go inside?', ['The wind kept turning the notebook pages', 'It started to rain', 'It was too sunny', 'The story was over'], {
    passage: PLAN, explain: 'हावाले कापीका पाना पल्टाइरहेको थियो। त्यसैले सबै जना भित्र पसे।' }),
  choice(S, 's-r-plan-2', 'reading', 'Was the sunshine the reason they moved?', ['No, it was sunny but windy', 'Yes, it was too hot', 'Yes, the sun was in their eyes', 'The passage doesn’t mention the sun'], {
    passage: PLAN, explain: 'घाम लागेको थियो, तर… — it was sunny, but the wind was the problem.' }),
  choice(S, 's-r-plan-3', 'reading', 'What had the plan been?', ['To sit in the courtyard and listen to a story', 'To go to school', 'To play skipping rope', 'To write in notebooks'], {
    passage: PLAN, explain: 'आँगनमा बसेर कथा सुन्ने योजना थियो।' }),
  choice(S, 's-r-photo-1', 'reading', 'What can be seen in the photo?', ['A red bag and a bus', 'Grandma skipping rope', 'Mother and uncle', 'A paper boat'], {
    passage: PHOTO, explain: 'फोटोमा रातो झोला र एउटा बस देखिन्छ।' }),
  choice(S, 's-r-photo-2', 'reading', 'Can we say for sure who owned the bag?', ['No — Mother is unsure and Uncle remembers it differently', 'Yes, Mother', 'Yes, older sister', 'Yes, Uncle'], {
    passage: PHOTO, explain: 'Mother says जस्तो लाग्छ (I think). Uncle only remembers दिदी carrying it — carrying is not owning.' }),
  choice(S, 's-r-postcard-1', 'reading', 'What did the writer do because they wanted to play too?', ['Looked for a skipping rope', 'Called Grandma', 'Took a new photo', 'Went to school'], {
    passage: POSTCARD, explain: 'मलाई पनि खेल्न मन लाग्यो, त्यसैले मैले डोरी खोजेँ।' }),
  choice(S, 's-r-postcard-2', 'reading', 'How does the postcard end?', ['With a question for दिदी', 'With a goodbye', 'With a date', 'With an invitation'], {
    passage: POSTCARD, explain: 'तिमी सानो छँदा कुन खेल खेल्थ्यौ? = What games did you play when you were small?' }),
  choice(S, 's-r-invite', 'reading', 'What does this invitation leave the reader to guess?', ['The time', 'The day', 'The place', 'The activity'], {
    passage: INVITE, explain: 'It gives a day (शनिबार), place (हाम्रो घरमा) and activity (कथा सुन्न), but no time. Add दिउँसो दुई बजे.' }),

  // Words from the family-story lessons
  choice(S, 's-w-pariwar', 'words', 'What does परिवार mean?', ['family', 'friend', 'festival', 'village'], { explain: 'परिवार (pariwar) = family. परिवारको कथा = a family story.' }),
  choice(S, 's-w-yojana', 'words', 'What does योजना mean?', ['plan', 'story', 'reason', 'rope'], { explain: 'आज … कथा सुन्ने योजना थियो = The plan today was to listen to a story.' }),
  choice(S, 's-w-samjhana', 'words', 'What does सम्झना mean?', ['memory', 'photo', 'dream', 'letter'], { explain: 'एउटा फोटो, दुई सम्झना = one photo, two memories.' }),
  choice(S, 's-w-nimto', 'words', 'What does निम्तो mean?', ['invitation', 'postcard', 'reply', 'list'], { explain: 'निम्तो लेखौँ = let’s write an invitation.' }),
  choice(S, 's-w-suchi', 'words', 'What does सूची mean?', ['list', 'shop', 'bag', 'price'], { explain: 'किनमेलको सूची = a shopping list.' }),
  choice(S, 's-w-jawaf', 'words', 'What does जवाफ mean?', ['reply / answer', 'question', 'phone call', 'message'], { explain: 'मामाले जवाफ दिनुभयो = Uncle replied.' }),
  choice(S, 's-w-vidyalaya', 'words', 'What does विद्यालय mean?', ['school', 'playground', 'library', 'office'], { explain: 'विद्यालय is a formal word for school; स्कुल is also common.' }),
  choice(S, 's-w-khelmaidan', 'words', 'What does खेलमैदान mean?', ['playground / sports field', 'courtyard', 'garden', 'classroom'], { explain: 'खेल (game) + मैदान (field).' }),
  choice(S, 's-w-purano', 'words', 'What does पुरानो mean?', ['old', 'new', 'small', 'red'], { explain: 'पुरानो फोटो = an old photo. नयाँ = new.' }),
  choice(S, 's-w-naya', 'words', 'What does नयाँ mean?', ['new', 'old', 'big', 'nine'], { explain: 'नयाँ वर्ष = new year.' }),
  choice(S, 's-w-priya', 'words', 'What does प्रिय mean?', ['dear (in a letter)', 'goodbye', 'hello', 'yours'], { explain: 'प्रिय दिदी, … = Dear sister, …' }),
  choice(S, 's-w-sandesh', 'words', 'What does सन्देश mean?', ['message', 'story', 'photo', 'song'], { explain: 'कथासहितको सन्देश = a message with a story.' }),
  choice(S, 's-w-baato', 'words', 'What does बाटो mean?', ['road / way', 'bus', 'door', 'bridge'], { explain: 'बाटोमा = on the way.' }),
  choice(S, 's-w-saathi', 'words', 'What does साथी mean?', ['friend', 'brother', 'teacher', 'neighbour'], { explain: 'म साथीसँग हिँडेर जान्थेँ = I used to walk with a friend.' }),
  choice(S, 's-w-kaagaj', 'words', 'What does कागज mean?', ['paper', 'boat', 'pen', 'glue'], { explain: 'कागजको डुङ्गा = paper boat.' }),
  choice(S, 's-w-tirkha', 'words', 'What does तिर्खा mean?', ['thirst', 'hunger', 'tiredness', 'cold'], { explain: 'मलाई तिर्खा लागेको छ = I am thirsty.' }),
  choice(S, 's-w-bhok', 'words', 'What does भोक mean?', ['hunger', 'thirst', 'sleep', 'fever'], { explain: 'मलाई भोक लाग्यो = I am hungry.' }),
  choice(S, 's-w-bistarai', 'words', 'What does बिस्तारै mean?', ['slowly', 'quickly', 'loudly', 'again'], { explain: 'डुङ्गा बिस्तारै अगाडि बढ्यो = the boat moved slowly forward.' }),
  choice(S, 's-w-pheri', 'words', 'What does फेरि mean?', ['again', 'first', 'never', 'later'], { explain: 'उसले सूची फेरि हेर्‍यो = he looked at the list again.' }),
  choice(S, 's-w-maatra', 'words', 'What does मात्र mean?', ['only', 'also', 'many', 'both'], { explain: 'एउटा मात्र केरा = only one banana.' }),

  // Letters
  choice(S, 's-ksha', 'letters', 'Which two letters join to make क्ष?', ['क + ष', 'क + स', 'ख + ष', 'क + श'], {
    explain: 'क्ष (ksha) = क् + ष. It is often taught as its own letter.' }),
  choice(S, 's-tra', 'letters', 'Which two letters join to make त्र?', ['त + र', 'ट + र', 'त + य', 'थ + र'], {
    explain: 'त्र (tra) = त् + र.' }),
  choice(S, 's-gya', 'letters', 'Which two letters join to make ज्ञ, as in ज्ञान (wisdom)?', ['ज + ञ', 'ग + य', 'ज + न', 'ग + ञ'], {
    explain: 'ज्ञ = ज् + ञ. In Nepali it is said “gya”: ज्ञान (gyan).' }),
  choice(S, 's-halanta', 'letters', 'What does the halanta mark ( ् ) do, as in पञ्च?', ['Removes the letter’s built-in “a” sound', 'Makes the vowel long', 'Adds a nasal sound', 'Marks the end of a sentence'], {
    explain: 'Every consonant carries “a”. The halanta drops it so letters can join: ञ्च.' }),
  choice(S, 's-chandrabindu', 'letters', 'What is the mark above आँखा (eye) called?', ['चन्द्रबिन्दु — it makes the vowel nasal', 'शिरबिन्दु — it ends a word', 'हलन्त — it drops the vowel', 'विसर्ग — it adds “h”'], {
    explain: 'The चन्द्रबिन्दु ( ँ ) nasalises the vowel: आँखा, हिउँ, पाँच.' }),
  choice(S, 's-short-long-i', 'letters', 'Which pair shows the short “i” and long “ee” vowel signs?', ['कि / की', 'कु / कू', 'के / कै', 'को / कौ'], {
    explain: 'ि is short i (कि), ी is long ee (की).' }),
  choice(S, 's-purna-biram', 'letters', 'What does the । mark do in Nepali?', ['Ends a sentence, like a full stop', 'Separates words', 'Starts a question', 'Shows a number'], {
    explain: 'The पूर्णविराम ( । ) is the Nepali full stop.' }),

  // Numbers
  choice(S, 's-bs-2082', 'numbers', 'What year is written २०८२?', ['2082', '2028', '2802', '282'], {
    explain: '२ ० ८ २ = 2082. In Bikram Sambat, 2082 BS began in April 2025.' }),
  choice(S, 's-bs-offset', 'numbers', 'Bikram Sambat (BS) years run how far ahead of the Western (CE) calendar?', ['About 56–57 years', 'About 10 years', 'Exactly 100 years', 'They are behind'], {
    explain: 'From January to mid-April add 56; after the BS New Year in mid-April add 57. So late 2025 CE is 2082 BS.' }),
  choice(S, 's-bs-2083', 'numbers', 'It is December 2026 CE. Roughly which BS year is it?', ['2083', '2082', '2084', '1969'], {
    explain: 'The BS year changes in mid-April: April 2026 began 2083 BS.' }),
  choice(S, 's-fifty', 'numbers', 'What number is पचास (pachaas)?', ['50', '15', '500', '5'], {
    explain: 'पचास = 50, पन्ध्र = 15, पाँच सय = 500.' }),
  choice(S, 's-thousand', 'numbers', 'What is हजार (hajaar)?', ['1,000', '100', '100,000', '10'], {
    explain: 'सय = 100, हजार = 1,000, लाख = 100,000.' }),
  choice(S, 's-second', 'numbers', 'Which word means “second” (2nd)?', ['दोस्रो', 'दुई', 'दुवै', 'दुईपटक'], {
    explain: 'पहिलो, दोस्रो, तेस्रो = first, second, third. दुईपटक = twice.' }),

  // Culture
  choice(S, 's-proverb-gold', 'culture', 'अग्नि परीक्षा बिना सुन चिनिँदैन। What does this proverb teach?', ['True worth shows through hard tests', 'Gold is dangerous near fire', 'Rich people avoid trouble', 'Never trust shiny things'], {
    explain: 'Literally: “Without the test of fire, gold isn’t recognised.” Hardship reveals real value.' }),
  choice(S, 's-ukhan', 'culture', 'What is an उखान (ukhan)?', ['A proverb or saying', 'A festival song', 'A prayer', 'A riddle game'], {
    explain: 'उखान टुक्का are proverbs and sayings passed between generations.' }),
  choice(S, 's-gyan', 'culture', 'What does ज्ञान (gyan) mean?', ['wisdom / knowledge', 'blessing', 'temple', 'family'], {
    explain: 'ज्ञान = wisdom or knowledge.' }),
  choice(S, 's-pashupati-legend', 'culture', 'In the legend of Pashupatinath, Shiva hid in the forest disguised as…', ['a deer', 'a tiger', 'an old man', 'a cow'], {
    explain: 'The gods found Shiva as a deer near the Bagmati; his horn became the lingam worshipped today.' }),
  choice(S, 's-bagmati', 'culture', 'Pashupatinath stands on the bank of which river?', ['Bagmati', 'Koshi', 'Gandaki', 'Karnali'], {
    explain: 'The temple sits on the Bagmati river in Kathmandu.' }),
  choice(S, 's-dashain-length', 'culture', 'How long does Dashain last?', ['15 days', '5 days', '1 day', '30 days'], {
    explain: 'Dashain lasts 15 days, the longest festival in Nepal.' }),
  choice(S, 's-shubhakamana', 'culture', 'शुभकामना is used in festival greetings. What does it mean?', ['good wishes', 'goodbye', 'thank you', 'celebration'], {
    explain: 'नयाँ वर्षको शुभकामना! = Happy New Year! (Good wishes for the new year.)' }),
  choice(S, 's-pooja', 'culture', 'What is पूजा (puja)?', ['Worship or prayer', 'A festival meal', 'A dance', 'A temple bell'], {
    explain: 'पूजा = worship. Laxmi Puja is the worship of the goddess Laxmi during Tihar.' }),
  choice(S, 's-bhagwan', 'culture', 'What does भगवान (bhagwan) mean?', ['God / deity', 'temple', 'priest', 'river'], {
    explain: 'भगवान = God or a deity.' }),
]
