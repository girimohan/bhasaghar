import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { SHARE_IMAGE, SITE_ORIGIN, SITE_NAME } from '@/lib/seo'
import '@/styles/globals.css'
import '@/styles/engage.css'
import { Celebration } from '@/components/engage/Celebration'

// Fonts are served from the site itself (files in src/fonts) with fallbacks sized to match, so
// text shows at once, does not jump when the font arrives, and builds never wait on Google Fonts.
const sans = localFont({ src: '../fonts/DMSans-latin-var.woff2', weight: '300 600', variable: '--ff-sans', display: 'swap' })
const deva = localFont({ src: '../fonts/NotoSerifDevanagari-deva-var.woff2', weight: '400 700', variable: '--ff-deva', display: 'swap', fallback: ['serif'] })
const mono = localFont({
  src: [
    { path: '../fonts/DMMono-400-latin.woff2', weight: '400' },
    { path: '../fonts/DMMono-500-latin.woff2', weight: '500' },
  ],
  variable: '--ff-mono',
  display: 'swap',
  preload: false,
})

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
    images: [SHARE_IMAGE],
  },
  twitter: { card: 'summary_large_image', images: [SHARE_IMAGE] },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#D4831A',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${deva.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>
        {children}
        <Celebration />
      </body>
    </html>
  )
}
