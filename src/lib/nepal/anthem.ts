// Nepal's national anthem, "Sayaun Thunga Phulka" (सयौँ थुँगा फूलका).
// Words by Byakul Maila (Pradip Kumar Rai), music by Amber Gurung, adopted on 3 August 2007.
// The romanisation, meanings and word notes are our own, written for young learners.

export type AnthemLine = { ne: string; ro: string; en: string; words: [string, string][] }

export const ANTHEM_FACTS = [
  { label: 'Words', value: 'Byakul Maila (Pradip Kumar Rai)' },
  { label: 'Music', value: 'Amber Gurung' },
  { label: 'Adopted', value: '3 August 2007' },
  { label: 'Length', value: '8 lines, about one minute' },
]

export const ANTHEM: AnthemLine[] = [
  {
    ne: 'सयौँ थुँगा फूलका हामी, एउटै माला नेपाली',
    ro: 'Sayaun thunga phulka hami, eutai mala Nepali',
    en: 'We are hundreds of flowers, woven into one garland: Nepali.',
    words: [['सयौँ', 'hundreds'], ['थुँगा', 'blossoms'], ['फूल', 'flower'], ['हामी', 'we'], ['एउटै', 'one, the same'], ['माला', 'garland']],
  },
  {
    ne: 'सार्वभौम भई फैलिएका, मेची-महाकाली',
    ro: 'Sarvabhaum bhai phailiyeka, Mechi-Mahakali',
    en: 'Free and sovereign, we spread from the Mechi to the Mahakali.',
    words: [['सार्वभौम', 'sovereign, ruling itself'], ['फैलिएका', 'spread out'], ['मेची-महाकाली', 'the rivers on Nepal\'s east and west borders']],
  },
  {
    ne: 'प्रकृतिका कोटी-कोटी सम्पदाको आँचल',
    ro: 'Prakritika koti-koti sampadako aanchal',
    en: 'A lap full of nature\'s countless treasures.',
    words: [['प्रकृति', 'nature'], ['कोटी-कोटी', 'countless (crores and crores)'], ['सम्पदा', 'treasure, heritage'], ['आँचल', 'lap, the fold of a shawl']],
  },
  {
    ne: 'वीरहरूका रगतले, स्वतन्त्र र अटल',
    ro: 'Veerharuka ragatle, swatantra ra atal',
    en: 'Kept free and unshakable by the blood of brave people.',
    words: [['वीर', 'brave person, hero'], ['रगत', 'blood'], ['स्वतन्त्र', 'free, independent'], ['अटल', 'firm, unshakable']],
  },
  {
    ne: 'ज्ञानभूमि, शान्तिभूमि तराई, पहाड, हिमाल',
    ro: 'Gyanbhumi, shantibhumi Terai, Pahad, Himal',
    en: 'A land of knowledge, a land of peace: the plains, the hills and the snowy mountains.',
    words: [['ज्ञान', 'knowledge'], ['भूमि', 'land'], ['शान्ति', 'peace'], ['तराई', 'the flat southern plains'], ['पहाड', 'hills'], ['हिमाल', 'snowy mountains']],
  },
  {
    ne: 'अखण्ड यो प्यारो हाम्रो मातृभूमि नेपाल',
    ro: 'Akhanda yo pyaro hamro matribhumi Nepal',
    en: 'This dear, undivided motherland of ours, Nepal.',
    words: [['अखण्ड', 'whole, undivided'], ['प्यारो', 'dear, beloved'], ['हाम्रो', 'our'], ['मातृभूमि', 'motherland']],
  },
  {
    ne: 'बहुल जाति, भाषा, धर्म, संस्कृति छन् विशाल',
    ro: 'Bahul jati, bhasha, dharma, sanskriti chhan bishal',
    en: 'So many peoples, languages, faiths and cultures, wide and rich.',
    words: [['बहुल', 'many'], ['जाति', 'community, people'], ['भाषा', 'language'], ['धर्म', 'religion, faith'], ['संस्कृति', 'culture'], ['विशाल', 'vast, huge']],
  },
  {
    ne: 'अग्रगामी राष्ट्र हाम्रो, जय जय नेपाल',
    ro: 'Agragami rashtra hamro, jaya jaya Nepal',
    en: 'Our nation moving forward: victory, victory to Nepal!',
    words: [['अग्रगामी', 'moving forward, progressive'], ['राष्ट्र', 'nation'], ['जय', 'victory, hooray']],
  },
]

export const ANTHEM_TIPS = [
  'Stand up straight and stay still while the anthem plays.',
  'The first line tells the big idea: many different people, one Nepal.',
  'Mechi and Mahakali are rivers. Together they mean "the whole country, from east to west".',
]
