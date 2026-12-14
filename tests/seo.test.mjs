import { test } from 'node:test'
import assert from 'node:assert/strict'
import { SITE_ORIGIN, PUBLIC_SEO, publicSitemap, publicMetadata, publicUrl, isPublicSeoPath } from '../src/lib/seo.ts'
import { CHAPTERS, TOOLS } from '../src/lib/contents.ts'
import { NEPAL_SECTIONS } from '../src/lib/nepal/sections.ts'

test('sitemap contains only unique canonical public URLs', () => {
  const urls = publicSitemap().map(entry => entry.url)
  assert.equal(urls.length, 18)
  assert.equal(new Set(urls).size, urls.length)
  for (const url of urls) {
    const parsed = new URL(url)
    assert.equal(parsed.origin, SITE_ORIGIN)
    assert.equal(parsed.search, '')
    assert.equal(parsed.hash, '')
    assert.ok(!/^\/(admin|parent|student|teacher|login|register|api|forgot-password|reset-password|set-password)(\/|$)/.test(parsed.pathname))
    assert.ok(isPublicSeoPath(parsed.pathname))
  }
  assert.ok(urls.includes(SITE_ORIGIN + '/'))
  assert.ok(urls.includes(SITE_ORIGIN + '/classes'))
  assert.ok(!urls.includes(SITE_ORIGIN + '/lessons/demo'))
})

test('all public learning links and Nepal sections are listed', () => {
  for (const entry of [...CHAPTERS, ...TOOLS]) {
    if (entry.href.startsWith('/learn')) assert.ok(isPublicSeoPath(entry.href))
  }
  for (const section of NEPAL_SECTIONS) assert.ok(isPublicSeoPath('/learn/nepal/' + section.slug))
  assert.equal(Object.keys(PUBLIC_SEO).filter(path => path.startsWith('/learn/nepal/')).length, NEPAL_SECTIONS.length)
  assert.equal(isPublicSeoPath('/learn/nepal/not-a-real-page'), false)
})

test('public pages have unique titles and descriptions and self-canonical metadata', () => {
  const titles = new Set(), descriptions = new Set()
  for (const path of Object.keys(PUBLIC_SEO)) {
    const metadata = publicMetadata(path)
    assert.equal(metadata.alternates.canonical, publicUrl(path))
    assert.equal(metadata.openGraph.url, publicUrl(path))
    assert.equal(metadata.twitter.description, metadata.description)
    assert.ok(metadata.title && metadata.description)
    assert.ok(!titles.has(metadata.title), path)
    assert.ok(!descriptions.has(metadata.description), path)
    titles.add(metadata.title)
    descriptions.add(metadata.description)
  }
})
