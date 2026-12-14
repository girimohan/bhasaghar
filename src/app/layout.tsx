import type { Metadata, Viewport } from 'next'
import { SITE_ORIGIN, SITE_NAME } from '@/lib/seo'
import '@/styles/globals.css'
import '@/styles/engage.css'
import { Celebration } from '@/components/engage/Celebration'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default: 'BhasaGhar (भाषाघर) — Learn Nepali Online',
    template: '%s | BhasaGhar',
  },
  description: 'Learn Nepali language and culture — designed for diaspora children around the world. Practise Devanagari, everyday words, greetings, and counting through short lessons.',
  keywords: ['nepali language', 'learn nepali', 'devanagari', 'nepali for kids', 'nepali diaspora', 'nepali lessons'],
  authors: [{ name: 'BhasaGhar' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: SITE_NAME,
    title: 'BhasaGhar — Learn Nepali Online',
    description: 'Interactive Nepali language learning for diaspora children.',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#D4831A',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        {children}
        <Celebration />
      </body>
    </html>
  )
}
