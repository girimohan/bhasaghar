import { SITE_URL, SITE_NAME } from './site'

type Thing = Record<string, unknown>

/** Writes schema.org structured data into the page for search engines. */
export function JsonLd({ data }: { data: Thing | Thing[] }) {
  // "<" is escaped so text in the data can never close the script tag.
  const json = JSON.stringify(data).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}

const abs = (path: string) => `${SITE_URL}${path === '/' ? '' : path}`

export const ORGANIZATION_ID = `${SITE_URL}/#organization`

export function organization(): Thing {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'EducationalOrganization'],
    '@id': ORGANIZATION_ID,
    name: SITE_NAME,
    alternateName: 'भाषाघर',
    url: abs('/'),
    logo: abs('/icon.svg'),
    description: 'A free place for Nepali children around the world to learn their language and about Nepal.',
  }
}

export function website(): Thing {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    alternateName: 'भाषाघर',
    url: abs('/'),
    inLanguage: ['en', 'ne'],
    publisher: { '@id': ORGANIZATION_ID },
  }
}

/** A free learning tool or chapter, such as the alphabet or the typing tutor. */
export function learningResource(opts: {
  name: string
  description: string
  path: string
  type: string
  teaches: string
  quiz?: boolean
}): Thing {
  return {
    '@context': 'https://schema.org',
    '@type': opts.quiz ? ['LearningResource', 'Quiz'] : 'LearningResource',
    name: opts.name,
    description: opts.description,
    url: abs(opts.path),
    learningResourceType: opts.type,
    teaches: opts.teaches,
    educationalLevel: 'Beginner',
    inLanguage: ['en', 'ne'],
    isAccessibleForFree: true,
    audience: { '@type': 'EducationalAudience', educationalRole: 'student', audienceType: 'Children and families of the Nepali diaspora' },
    provider: { '@id': ORGANIZATION_ID },
  }
}

/** Home > … > this page, as shown under the result in search. */
export function breadcrumbs(trail: { name: string; path: string }[]): Thing {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, item: abs(item.path) })),
  }
}
