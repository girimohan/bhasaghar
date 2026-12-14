// National heroes (राष्ट्रिय विभूति) and other famous Nepalis, in our own words for young learners.
// Sources: Wikipedia "National Hero of Nepal" and each person's article; Onlinekhabar English,
// "Nepal's 17 national heroes" (2021); Bhakti Thapa (2021) and Jaya Prithvi Bahadur Singh (2022)
// were the latest to be named.

export type Person = {
  id: string
  en: string
  ne: string
  emoji: string
  era: string
  /** Who they were, in a few words: used for the "who am I?" game. */
  known: string
  story: string
  nationalHero: boolean
}

export const PEOPLE: Person[] = [
  { id: 'buddha', en: 'Gautama Buddha', ne: 'गौतम बुद्ध', emoji: '☸️', era: 'about 2,500 years ago', nationalHero: true,
    known: 'Born in Lumbini, he taught peace and kindness',
    story: 'Born as Prince Siddhartha in Lumbini, in today\'s Rupandehi district. He left palace life to understand why people suffer, and taught a path of peace, kindness and a calm mind. Millions of Buddhists follow his teachings.' },
  { id: 'janak', en: 'King Janak', ne: 'राजा जनक', emoji: '👑', era: 'ancient times', nationalHero: true,
    known: 'A wise king of Mithila, father of Sita',
    story: 'A king of Videha in the Mithila region, remembered in the Ramayana as a wise and fair ruler who loved learning. He is the father of Sita.' },
  { id: 'sita', en: 'Sita', ne: 'सीता', emoji: '🌸', era: 'ancient times', nationalHero: true,
    known: 'Princess of Janakpur and heroine of the Ramayana',
    story: 'The daughter of King Janak and wife of Lord Ram in the Ramayana. Janakpur\'s Janaki Temple is named after her, and she is honoured for her courage and patience.' },
  { id: 'amshuverma', en: 'Amshuverma', ne: 'अंशुवर्मा', emoji: '🏛️', era: '7th century', nationalHero: true,
    known: 'A Licchavi-era ruler who loved learning and art',
    story: 'A ruler of the Kathmandu Valley in the Licchavi period. He was known for supporting scholars, art and building, and Nepal grew famous for trade and learning in his time.' },
  { id: 'araniko', en: 'Araniko', ne: 'अरनिको', emoji: '🛕', era: '13th century', nationalHero: true,
    known: 'An artist from Kathmandu who built the White Stupa in Beijing',
    story: 'A young artist and builder from the Kathmandu Valley who travelled to Tibet and then to China, to the court of Kublai Khan. He built the White Stupa in Beijing and shared Nepali styles of art and building. The Araniko Highway is named after him.' },
  { id: 'ram-shah', en: 'Ram Shah', ne: 'राम शाह', emoji: '⚖️', era: '17th century', nationalHero: true,
    known: 'A king of Gorkha famous for fair rules',
    story: 'A king of Gorkha who made fair rules for land, weights and measures. People said "if you can\'t find justice, go to Gorkha" (न्याय नपाए गोरखा जानू).' },
  { id: 'prithvi-narayan-shah', en: 'Prithvi Narayan Shah', ne: 'पृथ्वीनारायण शाह', emoji: '🗺️', era: '1723–1775', nationalHero: true,
    known: 'The king of Gorkha who unified Nepal',
    story: 'The king of Gorkha who joined many small kingdoms into one country, modern Nepal, and made Kathmandu its capital in 1768. He called Nepal "a yam between two boulders" and said it was "a garden of all kinds of people". His birthday is celebrated as National Unity Day.' },
  { id: 'bhakti-thapa', en: 'Bhakti Thapa', ne: 'भक्ति थापा', emoji: '🛡️', era: '1741–1815', nationalHero: true,
    known: 'A brave commander who fought at Deuthal in his seventies',
    story: 'A commander in the Anglo-Nepal War. At more than 70 years old he led the attack at Deuthal in 1815 and gave his life there. He was named a national hero in 2021.' },
  { id: 'amar-singh-thapa', en: 'Amar Singh Thapa', ne: 'अमरसिंह थापा', emoji: '⚔️', era: '1751–1816', nationalHero: true,
    known: 'The general who led Nepal\'s army in the far west',
    story: 'A senior general who led Nepal\'s army in the west during the Anglo-Nepal War (1814–1816) against the British East India Company. He is remembered for his courage and refusal to give up.' },
  { id: 'bhimsen-thapa', en: 'Bhimsen Thapa', ne: 'भीमसेन थापा', emoji: '🗼', era: '1775–1839', nationalHero: true,
    known: 'The leader who built Dharahara tower',
    story: 'Mukhtiyar, or chief minister, of Nepal for about 30 years. He made the army stronger, built the Dharahara tower and Sundhara in Kathmandu, and led the country during the Anglo-Nepal War.' },
  { id: 'balbhadra-kunwar', en: 'Balbhadra Kunwar', ne: 'बलभद्र कुँवर', emoji: '🏰', era: 'died 1823', nationalHero: true,
    known: 'The commander who defended Nalapani fort',
    story: 'He defended the small fort of Nalapani in 1814 with a few hundred soldiers and their families against a much larger British army. His enemies admired him so much that they built a memorial to his bravery.' },
  { id: 'bhanubhakta', en: 'Bhanubhakta Acharya', ne: 'भानुभक्त आचार्य', emoji: '📜', era: '1814–1868', nationalHero: true,
    known: 'The "first poet" who wrote the Ramayana in Nepali',
    story: 'Called the Adikavi, "first poet", of Nepali. Born in Tanahun, he retold the Ramayana in simple, musical Nepali so everyone could read it. Bhanu Jayanti, his birthday, is celebrated every year in Asar.' },
  { id: 'motiram-bhatta', en: 'Motiram Bhatta', ne: 'मोतीराम भट्ट', emoji: '🖋️', era: '1866–1896', nationalHero: true,
    known: 'The poet who found and printed Bhanubhakta\'s work',
    story: 'A poet and writer who collected Bhanubhakta\'s poems, printed his Ramayana and wrote his life story. Without him, many people might never have read Bhanubhakta.' },
  { id: 'shankhadhar', en: 'Shankhadhar Sakhwa', ne: 'शङ्खधर साख्वाः', emoji: '🪙', era: '9th century', nationalHero: true,
    known: 'The trader who paid off everyone\'s debts and began Nepal Sambat',
    story: 'A merchant of Kathmandu who, the story says, paid off the debts of all the people. To remember this, a new calendar began in 879 CE: Nepal Sambat, still used today.' },
  { id: 'tribhuvan', en: 'King Tribhuvan', ne: 'राजा त्रिभुवन', emoji: '🕊️', era: '1906–1955', nationalHero: true,
    known: 'The king who helped bring democracy in 1951',
    story: 'A king who stood against the Rana rulers. In 1951 the Rana rule ended and democracy began; Democracy Day (प्रजातन्त्र दिवस) remembers this every Falgun.' },
  { id: 'phalgunanda', en: 'Mahaguru Phalgunanda', ne: 'महागुरु फाल्गुनन्द', emoji: '🙏', era: '1885–1949', nationalHero: true,
    known: 'A Kirat religious teacher who taught clean, kind living',
    story: 'A teacher from Ilam who guided Kirat people in their faith and encouraged a simple, healthy and kind way of life.' },
  { id: 'jaya-prithvi', en: 'Jaya Prithvi Bahadur Singh', ne: 'जयपृथ्वीबहादुर सिंह', emoji: '📚', era: '1877–1940', nationalHero: true,
    known: 'The Bajhang king who championed schools and world peace',
    story: 'A king of Bajhang who believed everyone should learn to read. He wrote school books, started schools and spoke for peace between countries. He was named a national hero in 2022.' },
  { id: 'pasang-lhamu', en: 'Pasang Lhamu Sherpa', ne: 'पासाङ ल्हामु शेर्पा', emoji: '🏔️', era: '1961–1993', nationalHero: true,
    known: 'The first Nepali woman to climb Everest',
    story: 'On 22 April 1993 she became the first Nepali woman to stand on top of Mount Everest. Sadly she died on the way down. A mountain and a highway are named after her.' },
  // Not on the national heroes list, but loved and remembered.
  { id: 'tenzing', en: 'Tenzing Norgay Sherpa', ne: 'तेन्जिङ नोर्गे शेर्पा', emoji: '🧗', era: '1914–1986', nationalHero: false,
    known: 'One of the first two people to climb Everest',
    story: 'On 29 May 1953 Tenzing Norgay and Edmund Hillary became the first people to reach the top of Mount Everest. Tenzing was a Sherpa climber who knew the high Himalaya better than almost anyone.' },
  { id: 'devkota', en: 'Laxmi Prasad Devkota', ne: 'लक्ष्मीप्रसाद देवकोटा', emoji: '📖', era: '1909–1959', nationalHero: false,
    known: 'The "great poet" who wrote Muna Madan',
    story: 'Called Mahakavi, "great poet". His long poem Muna Madan, about a man who leaves home to earn money in Tibet, is one of the best-loved books in Nepali.' },
  { id: 'lakhan-thapa', en: 'Lakhan Thapa Magar', ne: 'लखन थापा मगर', emoji: '🔥', era: 'died 1877', nationalHero: false,
    known: 'Remembered as Nepal\'s first martyr',
    story: 'He spoke up against the Rana rulers and was put to death in 1877. Many remember him as Nepal\'s first martyr (शहीद).' },
  { id: 'four-martyrs', en: 'The four martyrs', ne: 'चार शहीद', emoji: '🕯️', era: '1941', nationalHero: false,
    known: 'Four men who gave their lives for freedom in 1941',
    story: 'Shukraraj Shastri, Dharmabhakta Mathema, Gangalal Shrestha and Dashrath Chand were killed in 1941 for standing against Rana rule. Martyrs\' Day (शहीद दिवस) in Magh remembers them.' },
  { id: 'yogmaya', en: 'Yogmaya Neupane', ne: 'योगमाया न्यौपाने', emoji: '✊', era: '1867–1941', nationalHero: false,
    known: 'A brave woman who spoke up for fairness and women\'s rights',
    story: 'A poet and teacher from Bhojpur who spoke out for women and against unfair treatment, at a time when few women were allowed to speak in public.' },
  { id: 'bhrikuti', en: 'Bhrikuti', ne: 'भृकुटी', emoji: '🌺', era: '7th century', nationalHero: false,
    known: 'A princess of Nepal who married the king of Tibet',
    story: 'A princess from the Kathmandu Valley who married King Songtsen Gampo of Tibet. She is remembered for bringing Buddhist art and ideas to Tibet.' },
]
