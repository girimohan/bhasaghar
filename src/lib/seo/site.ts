import type { Metadata } from 'next'

/**
 * The site's public address, used for canonical links, the sitemap and share cards.
 * Set NEXT_PUBLIC_SITE_URL when BhasaGhar gets its own domain; that is the only change needed.
 * Without it, Vercel's production address is used (also on previews, so they never compete
 * with the live site in search results).
 */
function siteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim()
  if (configured) return configured.replace(/\/+$/, '')
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
  if (vercel) return `https://${vercel}`
  return 'http://localhost:3000'
}

export const SITE_URL = siteUrl()
export const SITE_NAME = 'BhasaGhar'
export const SITE_NAME_NE = 'भाषाघर'
export const SITE_TAGLINE = 'Learn Nepali online for kids'
export const SITE_DESCRIPTION =
  'Free Nepali lessons for kids growing up outside Nepal: the Devanagari alphabet, everyday words, culture, a typing tutor and quizzes. No account needed.'

/** The share card shown when a page is posted on WhatsApp, Facebook, X and the like. */
export const SHARE_IMAGE = {
  url: '/og.png',
  width: 1200,
  height: 630,
  alt: 'BhasaGhar: Learn Nepali, one letter at a time. Free alphabet, words, typing tutor, quizzes and Explore Nepal.',
}

/** Only production is indexed: previews and local builds ask search engines to stay away. */
export const INDEXABLE = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production'

type PageMeta = {
  /** The page's own title. The layout adds "| BhasaGhar" unless `absoluteTitle` is set. */
  title: string
  description: string
  /** The page's path, such as /learn/typing. */
  path: string
  absoluteTitle?: boolean
}

/** Title, description, canonical link and share card text for one public page. */
export function pageMetadata({ title, description, path, absoluteTitle }: PageMeta): Metadata {
  const shareTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { title: shareTitle, description, url: path, type: 'website', siteName: SITE_NAME, locale: 'en_GB', images: [SHARE_IMAGE] },
    twitter: { card: 'summary_large_image', title: shareTitle, description, images: [SHARE_IMAGE] },
  }
}

/** For pages that only make sense to one person, such as password forms. */
export const PRIVATE_PAGE: Metadata = { robots: { index: false, follow: false } }

/** The public pages, in the order the sitemap lists them. */
export const PUBLIC_PATHS: { path: string; priority: number }[] = [
  { path: '/', priority: 1 },
  { path: '/learn', priority: 0.9 },
  { path: '/learn/alphabet', priority: 0.9 },
  { path: '/learn/vocabulary', priority: 0.8 },
  { path: '/learn/culture', priority: 0.8 },
  { path: '/learn/typing', priority: 0.9 },
  { path: '/learn/quiz', priority: 0.8 },
  { path: '/learn/gk', priority: 0.8 },
  { path: '/learn/nepal', priority: 0.8 },
  // The Nepal sections are added from NEPAL_SECTIONS in sitemap.ts.
  { path: '/classes', priority: 0.7 },
  { path: '/about', priority: 0.5 },
  { path: '/contact', priority: 0.4 },
  { path: '/privacy', priority: 0.3 },
  { path: '/register', priority: 0.5 },
  { path: '/login', priority: 0.3 },
]
