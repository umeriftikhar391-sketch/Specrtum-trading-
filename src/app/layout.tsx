import type { Metadata, Viewport } from 'next'
import { Barlow_Semi_Condensed, Inter } from 'next/font/google'
import { business } from '@/config/business'
import './globals.css'

const barlow = Barlow_Semi_Condensed({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-barlow',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const title = 'Spectrum Trading | 3M™ Paint Protection Film Quotes and Gloss Rolls'
const description =
  'Request a paint protection film installation quote for your vehicle, or enquire about 3M™ Gloss Collection rolls: Series 50, Series 100 and Pro Series 200.'

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: business.name,
    title,
    description,
    url: '/',
    locale: 'en_PK',
  },
  twitter: { card: 'summary_large_image', title, description },
}

export const viewport: Viewport = {
  themeColor: '#071c2c',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${barlow.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  )
}
