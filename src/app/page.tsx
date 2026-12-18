import type { Metadata } from 'next'
import { Coverage } from '@/components/Coverage'
import { Faq } from '@/components/Faq'
import { Hero } from '@/components/Hero'
import { Quote } from '@/components/Quote'
import { CategoryGrid } from '@/components/sections/Catalogue'
import { ProcessSection, ThreatsSection } from '@/components/sections/Explainers'
import { TrustStrip } from '@/components/sections/TrustStrip'
import { CtaBanner } from '@/components/ui/CtaBanner'
import { StatBand } from '@/components/ui/StatBand'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      {/* #film-pricing kept so links to the original one-page site still land on the products */}
      <CategoryGrid id="film-pricing" />
      <ThreatsSection />
      <Coverage />
      <ProcessSection />
      <StatBand />
      <Faq />
      <CtaBanner />
      <Quote />
    </>
  )
}
