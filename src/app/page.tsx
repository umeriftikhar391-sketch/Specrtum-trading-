import type { Metadata } from 'next'
import Link from 'next/link'
import { Coverage } from '@/components/Coverage'
import { Faq } from '@/components/Faq'
import { Hero } from '@/components/Hero'
import { Pricing } from '@/components/Pricing'
import { Quote } from '@/components/Quote'
import { FilmLineup } from '@/components/sections/FilmLineup'
import { Gallery } from '@/components/sections/Gallery'
import { TrustStrip } from '@/components/sections/TrustStrip'
import { CtaBanner } from '@/components/ui/CtaBanner'
import { ProcessSection, ThreatsSection } from '@/components/sections/Explainers'
import { StatBand } from '@/components/ui/StatBand'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <ThreatsSection />
      <FilmLineup />
      <Pricing />
      <Coverage />
      <ProcessSection />
      <StatBand />
      <section className="section" aria-labelledby="gallery-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow">Gallery</p>
            <h2 id="gallery-title">Gloss, detail and finish</h2>
            <p className="lede">
              A look at the finish paint protection film is made to preserve.{' '}
              <Link href="/gallery" className="link">
                See the full gallery
              </Link>
            </p>
          </div>
          <Gallery limit={6} withFilters={false} />
        </div>
      </section>
      <Faq />
      <CtaBanner />
      <Quote />
    </>
  )
}
