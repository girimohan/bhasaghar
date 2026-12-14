import type { Metadata } from 'next'

/** One canonical origin for search results, metadata, robots and sitemap. */
export const SITE_ORIGIN = 'https://www.bhasaghar.com'
export const SITE_NAME = 'BhasaGhar'

/** The share card shown when a page is posted on WhatsApp, Facebook, X and the like. */
export const SHARE_IMAGE = {
  url: '/og.png',
  width: 1200,
  height: 630,
  alt: 'BhasaGhar: Learn Nepali, one letter at a time. Free alphabet, words, typing tutor, quizzes and Explore Nepal.',
}

export const PUBLIC_SEO = {
  "/": { title: "Learn Nepali Online for Kids", description: "Learn Nepali with BhasaGhar: free alphabet practice, vocabulary, quizzes, typing and Nepal culture for diaspora families. Explore live online Nepali classes for children." },
  "/classes": { title: "Live Online Nepali Classes for Kids", description: "Find small live online Nepali classes for children aged 6–9 growing up abroad. Request a free introductory lesson and practise Nepali with a teacher." },
  "/about": { title: "About Our Nepali Language Learning Platform", description: "Learn how BhasaGhar helps children of Nepali families worldwide read, write and speak Nepali through free activities, lessons and culture." },
  "/contact": { title: "Contact BhasaGhar", description: "Have a question about Nepali learning, online classes or classroom resources? Contact the BhasaGhar team." },
  "/privacy": { title: "Privacy Policy", description: "Read BhasaGhar’s privacy policy for families, including how learning progress, account information and class requests are handled." },
  "/learn": { title: "Free Nepali Learning Tools", description: "Explore the Nepali alphabet, vocabulary flashcards, culture, typing practice and quizzes. Free Nepali learning activities for children and families online." },
  "/learn/alphabet": { title: "Learn the Nepali Alphabet (Devanagari)", description: "Practise Nepali vowels and consonants in Devanagari, with example words and pronunciation activities for beginners and children." },
  "/learn/vocabulary": { title: "Nepali Vocabulary and Flashcards", description: "Learn everyday Nepali words with flashcards: family, food, colours, numbers and animals. Free vocabulary practice for Nepali learners." },
  "/learn/culture": { title: "Nepali Culture, Festivals and Traditions", description: "Explore Nepali festivals, food and traditions with key Nepali words and cultural activities for children growing up abroad." },
  "/learn/quiz": { title: "Nepali Language Quiz", description: "Practise Nepali letters, words, phrases, sentences and reading with interactive quizzes at four levels, from beginners to advanced learners." },
  "/learn/typing": { title: "Nepali Typing Practice Online", description: "Learn to type Nepali in Devanagari with a free interactive typing tutor. Practise the keyboard row by row and type real Nepali words." },
  "/learn/gk": { title: "Nepal General Knowledge Quiz", description: "Test your knowledge of Nepal with interactive quizzes about geography, nature, history, festivals and famous Nepalis." },
  "/learn/nepal": { title: "Explore Nepal: Geography, History and Culture", description: "Discover Nepal’s national anthem, provinces and districts, historical regions, heroes and national symbols with interactive learning games." },
  "/learn/nepal/anthem": { title: "Nepal National Anthem: Sayaun Thunga Phulka", description: "Learn Nepal’s national anthem, Sayaun Thunga Phulka, line by line with Nepali lyrics, reading practice and word games." },
  "/learn/nepal/map": { title: "Map of Nepal: 7 Provinces and 77 Districts", description: "Explore Nepal’s seven provinces and all 77 districts on an interactive map, with district headquarters and geography games." },
  "/learn/nepal/history": { title: "Nepal’s 14 Zones and 5 Development Regions", description: "Discover Nepal’s former 14 zones and five development regions, and learn how its geography was organized before 2015." },
  "/learn/nepal/heroes": { title: "Nepal’s National Heroes and Famous Nepalis", description: "Learn about famous Nepali figures including Prithvi Narayan Shah, Bhanubhakta Acharya, Araniko and Tenzing Norgay." },
  "/learn/nepal/symbols": { title: "Nepal National Symbols and Facts", description: "Learn about Nepal’s flag, national flower and bird, Mount Everest and other national facts through interactive learning activities." },
} as const

export type PublicSeoPath = keyof typeof PUBLIC_SEO

export function isPublicSeoPath(path: string): path is PublicSeoPath {
  return Object.prototype.hasOwnProperty.call(PUBLIC_SEO, path)
}

export function publicUrl(path: PublicSeoPath): string {
  return new URL(path, SITE_ORIGIN).href
}

export const publicSitemap = () =>
  (Object.keys(PUBLIC_SEO) as PublicSeoPath[]).map(path => ({ url: publicUrl(path) }))

/** Route-specific metadata rather than the same snippet for every page. */
export function publicMetadata(path: PublicSeoPath): Metadata {
  const { title, description } = PUBLIC_SEO[path]
  const fullTitle = title + ' | ' + SITE_NAME
  const url = publicUrl(path)
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: 'en_US', url, title: fullTitle, description, images: [SHARE_IMAGE] },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: [SHARE_IMAGE] },
  }
}
