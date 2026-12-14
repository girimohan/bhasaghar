import type { MetadataRoute } from 'next'
import { PUBLIC_PATHS, SITE_URL } from '@/lib/seo/site'
import { NEPAL_SECTIONS } from '@/lib/nepal/sections'

export default function sitemap(): MetadataRoute.Sitemap {
  const nepal = NEPAL_SECTIONS.map(s => ({ path: `/learn/nepal/${s.slug}`, priority: 0.7 }))
  const nepalAt = PUBLIC_PATHS.findIndex(p => p.path === '/learn/nepal') + 1
  const pages = [...PUBLIC_PATHS.slice(0, nepalAt), ...nepal, ...PUBLIC_PATHS.slice(nepalAt)]
  return pages.map(({ path, priority }) => ({
    url: `${SITE_URL}${path === '/' ? '' : path}`,
    changeFrequency: 'weekly',
    priority,
  }))
}
