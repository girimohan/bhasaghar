import { PUBLIC_SEO, SITE_NAME, SITE_ORIGIN, publicUrl, type PublicSeoPath } from '@/lib/seo'

type Thing = Record<string, unknown>

/** Writes schema.org structured data into the page for search engines. */
export function JsonLd({ data }: { data: Thing | Thing[] }) {
  // "<" is escaped so text in the data can never close the script tag.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}

const ORGANIZATION_ID = `${SITE_ORIGIN}/#organization`

export const organization: Thing = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'EducationalOrganization'],
  '@id': ORGANIZATION_ID,
  name: SITE_NAME,
  alternateName: 'भाषाघर',
  url: `${SITE_ORIGIN}/`,
  logo: `${SITE_ORIGIN}/icon.svg`,
  description: 'A free place for Nepali children around the world to learn their language and about Nepal.',
}

/** What each free tool teaches, for search engines' learning-resource results. */
const TOOLS: Partial<Record<PublicSeoPath, { name: string; type: string; teaches: string; quiz?: boolean }>> = {
  '/learn/alphabet': { name: 'Nepali alphabet', type: 'Interactive lesson', teaches: 'The Nepali Devanagari alphabet' },
  '/learn/vocabulary': { name: 'Nepali vocabulary', type: 'Flashcards', teaches: 'Everyday Nepali vocabulary' },
  '/learn/culture': { name: 'Nepali culture', type: 'Reading', teaches: 'Nepali festivals, food and traditions' },
  '/learn/typing': { name: 'Typing tutor', type: 'Practice tool', teaches: 'Touch typing and Nepali words' },
  '/learn/quiz': { name: 'Nepali language quiz', type: 'Quiz', teaches: 'Nepali letters, words and sentences', quiz: true },
  '/learn/gk': { name: 'Nepal GK quiz', type: 'Quiz', teaches: 'General knowledge about Nepal', quiz: true },
  '/learn/nepal': { name: 'Explore Nepal', type: 'Interactive guide', teaches: 'Nepal\'s geography, history, anthem and national symbols' },
  '/learn/nepal/anthem': { name: 'National anthem', type: 'Interactive guide', teaches: 'Nepal\'s national anthem, Sayaun Thunga Phulka' },
  '/learn/nepal/map': { name: 'Provinces and districts', type: 'Interactive map', teaches: 'Nepal\'s 7 provinces and 77 districts' },
  '/learn/nepal/history': { name: 'Zones and regions', type: 'Interactive guide', teaches: 'Nepal\'s former 14 zones and 5 development regions' },
  '/learn/nepal/heroes': { name: 'Heroes and famous Nepalis', type: 'Interactive guide', teaches: 'Famous people in Nepal\'s history' },
  '/learn/nepal/symbols': { name: 'Symbols and fast facts', type: 'Interactive guide', teaches: 'Nepal\'s national symbols' },
}

/** LearningResource (and Quiz) plus Home > Explore > page breadcrumbs for one free tool. */
export function ToolJsonLd({ path }: { path: PublicSeoPath }) {
  const tool = TOOLS[path]
  if (!tool) return null
  const parent = path.startsWith('/learn/nepal/')
    ? { name: 'Explore Nepal', path: '/learn/nepal' as const }
    : { name: 'Explore', path: '/learn' as const }
  return (
    <JsonLd data={[
      {
        '@context': 'https://schema.org',
        '@type': tool.quiz ? ['LearningResource', 'Quiz'] : 'LearningResource',
        name: tool.name,
        description: PUBLIC_SEO[path].description,
        url: publicUrl(path),
        learningResourceType: tool.type,
        teaches: tool.teaches,
        educationalLevel: 'Beginner',
        inLanguage: ['en', 'ne'],
        isAccessibleForFree: true,
        audience: { '@type': 'EducationalAudience', educationalRole: 'student', audienceType: 'Children and families of the Nepali diaspora' },
        provider: { '@id': ORGANIZATION_ID },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { name: 'Home', item: publicUrl('/') },
          { name: parent.name, item: publicUrl(parent.path) },
          { name: tool.name, item: publicUrl(path) },
        ].map((crumb, i) => ({ '@type': 'ListItem', position: i + 1, ...crumb })),
      },
    ]} />
  )
}
