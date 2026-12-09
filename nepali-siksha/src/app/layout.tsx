import type { Metadata, Viewport } from 'next'
import '@/styles/globals.css'

export const metadata: Metadata = {
  title: {
    default: 'नेपाली शिक्षा — Nepali Siksha',
    template: '%s | Nepali Siksha',
  },
  description: 'Learn Nepali language and culture — designed for diaspora children around the world. Practise Devanagari, everyday words, greetings, and counting through short lessons.',
  keywords: ['nepali language', 'learn nepali', 'devanagari', 'nepali for kids', 'nepali diaspora', 'nepali lessons'],
  authors: [{ name: 'Nepali Siksha' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Nepali Siksha',
    title: 'Nepali Siksha — Learn Nepali Online',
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
      </body>
    </html>
  )
}
