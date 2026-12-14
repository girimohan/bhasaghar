import type { MetadataRoute } from 'next'
import { INDEXABLE, SITE_URL } from '@/lib/seo/site'

/** Account areas, password pages and the API stay out of search; everything else is open. */
export default function robots(): MetadataRoute.Robots {
  if (!INDEXABLE) return { rules: { userAgent: '*', disallow: '/' } }
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/api/',
        '/student',
        '/teacher',
        '/parent',
        '/admin',
        '/set-password',
        '/reset-password',
        '/forgot-password',
        '/lessons/demo',
      ],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
