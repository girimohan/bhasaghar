// The Nepal explorer's sections, shared by the hub, the section pages and the routes.
// `prefix` groups each section's games for stars; `max` is the most stars its games can give.

export const NEPAL_SECTIONS = [
  { slug: 'anthem', emoji: '🎵', ne: 'राष्ट्रिय गान', title: 'National anthem', detail: 'Learn Sayaun Thunga Phulka line by line, read along and play word games.', prefix: 'nepal:anthem', max: 8 },
  { slug: 'map', emoji: '🗺️', ne: 'प्रदेश र जिल्ला', title: 'Provinces and districts', detail: 'A tappable map of all 7 provinces and 77 districts with their headquarters.', prefix: 'nepal:map', max: 30 },
  { slug: 'history', emoji: '📜', ne: 'अञ्चल र विकास क्षेत्र', title: 'Zones and regions', detail: 'How Nepal was divided before 2015: 14 zones and 5 development regions.', prefix: 'nepal:history', max: 6 },
  { slug: 'heroes', emoji: '🦸', ne: 'राष्ट्रिय विभूति', title: 'Heroes and famous Nepalis', detail: 'Prithvi Narayan Shah, Bhanubhakta, Araniko, Tenzing Norgay and more.', prefix: 'nepal:heroes', max: 7 },
  { slug: 'symbols', emoji: '🇳🇵', ne: 'राष्ट्रिय चिह्न', title: 'Symbols and fast facts', detail: 'The flag, the national flower and bird, Everest and other big facts.', prefix: 'nepal:symbols', max: 3 },
] as const

export type NepalSlug = typeof NEPAL_SECTIONS[number]['slug']
