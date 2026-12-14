import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import '@/styles/globals.css'
import '@/styles/engage.css'
import { Celebration } from '@/components/engage/Celebration'
import { SHARE_IMAGE, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/seo/site'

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
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'BhasaGhar: Learn Nepali online for kids',
    template: '%s | BhasaGhar',
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: ['learn nepali', 'nepali for kids', 'devanagari alphabet', 'nepali typing', 'nepali quiz', 'nepali diaspora', 'nepali lessons online'],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  category: 'education',
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    siteName: SITE_NAME,
    title: 'BhasaGhar: Learn Nepali online for kids',
    description: SITE_DESCRIPTION,
    url: '/',
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BhasaGhar: Learn Nepali online for kids',
    description: SITE_DESCRIPTION,
    images: [SHARE_IMAGE],
  },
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
