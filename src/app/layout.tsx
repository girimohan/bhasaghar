import type { Metadata, Viewport } from 'next'
import { DM_Sans, DM_Mono, Noto_Serif_Devanagari } from 'next/font/google'
import '@/styles/globals.css'
import '@/styles/engage.css'
import { Celebration } from '@/components/engage/Celebration'
import { SHARE_IMAGE, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/seo/site'

// Fonts are served from the site itself with fallbacks sized to match, so text shows at once
// and does not jump when the font arrives.
const sans = DM_Sans({ subsets: ['latin'], weight: ['300', '400', '500', '600'], variable: '--ff-sans', display: 'swap' })
const deva = Noto_Serif_Devanagari({ subsets: ['devanagari'], weight: ['400', '600', '700'], variable: '--ff-deva', display: 'swap' })
const mono = DM_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--ff-mono', display: 'swap', preload: false })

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
