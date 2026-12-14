// National symbols and big facts about Nepal, in our own words.
// Sources: Constitution of Nepal 2015 (Article 9, national symbols); Wikipedia "Flag of Nepal",
// "Mount Everest" (8,848.86 m, the 2020 joint Nepal–China survey), "Lumbini".

export type NationalSymbol = { id: string; emoji: string; en: string; ne: string; what: string; fact: string }

export const SYMBOLS: NationalSymbol[] = [
  { id: 'flag', emoji: '🇳🇵', en: 'National flag', ne: 'राष्ट्रिय झन्डा', what: 'Two crimson triangles with a blue border, a moon and a sun',
    fact: 'The only national flag in the world that is not a rectangle. The Constitution even explains how to draw it, step by step.' },
  { id: 'flower', emoji: '🌺', en: 'National flower', ne: 'लालीगुराँस', what: 'Rhododendron (Laligurans)',
    fact: 'Red rhododendron forests bloom on the hills in spring, painting whole slopes red.' },
  { id: 'bird', emoji: '🐦', en: 'National bird', ne: 'डाँफे', what: 'Himalayan monal (Danphe)',
    fact: 'The male has shiny rainbow feathers that change colour in the sunlight.' },
  { id: 'animal', emoji: '🐄', en: 'National animal', ne: 'गाई', what: 'Cow',
    fact: 'Cows are honoured in many Nepali homes, especially on the day of Gai Tihar.' },
  { id: 'colour', emoji: '🟥', en: 'National colour', ne: 'सिम्रिक', what: 'Crimson red (Simrik)',
    fact: 'The same crimson colour as the flag and the rhododendron.' },
  { id: 'anthem', emoji: '🎵', en: 'National anthem', ne: 'राष्ट्रिय गान', what: 'Sayaun Thunga Phulka',
    fact: 'Its first line says Nepalis are hundreds of flowers in one garland.' },
]

export type FastFact = { emoji: string; en: string; detail: string }

export const FAST_FACTS: FastFact[] = [
  { emoji: '🏔️', en: 'Highest mountain on Earth', detail: 'Mount Everest, called Sagarmatha (सगरमाथा) in Nepali, is 8,848.86 metres tall.' },
  { emoji: '⛰️', en: '8 of the 14 highest peaks', detail: 'Eight of the world\'s fourteen mountains over 8,000 metres are in Nepal.' },
  { emoji: '☸️', en: 'Birthplace of the Buddha', detail: 'Lumbini, in Rupandehi district, is a UNESCO World Heritage Site.' },
  { emoji: '🗺️', en: 'Three belts', detail: 'From south to north: the flat Terai plains, the green hills (Pahad) and the snowy Himal.' },
  { emoji: '🦏', en: 'Home of the one-horned rhino', detail: 'Chitwan and Bardiya national parks protect rhinos, tigers and elephants.' },
  { emoji: '🗣️', en: 'More than 120 languages', detail: 'The 2021 census counted over 120 mother tongues spoken in Nepal.' },
]
