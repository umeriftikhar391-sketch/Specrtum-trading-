import type { Metadata, Viewport } from 'next'
import { Archivo, Inter } from 'next/font/google'
import { BottomBar } from '@/components/BottomBar'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { JsonLd } from '@/components/JsonLd'
import { Motion } from '@/components/Motion'
import { business } from '@/config/business'
import { organizationSchema } from '@/lib/schema'
import './globals.css'

const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
  // Display face loads after first paint; the fallback is metric-adjusted, so the swap does not shift layout
  preload: false,
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const title = '3M™ Paint Protection Film & Gloss Rolls | Spectrum Trading'
const description =
  'Get a quote for 3M™ and Scotchgard™ paint protection film installed on your vehicle, or enquire about 3M™ film rolls. Warranty backed by 3M*.'

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title: { default: title, template: '%s | Spectrum Trading' },
  description,
  applicationName: business.name,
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
  themeColor: '#0a0b0d',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        {/* Before first paint: opt in to the hero entrance unless reduced motion is on. If the
            motion script never runs, .motion-ready lands after 2.5 s and shows everything. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(d){if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('motion');setTimeout(function(){d.classList.add('motion-ready')},2500)}})(document.documentElement)",
          }}
        />
      </head>
      <body>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <BottomBar />
        <Motion />
        <JsonLd data={organizationSchema()} />
      </body>
    </html>
  )
}
