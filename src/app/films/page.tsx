import type { Metadata } from 'next'
import { pageMeta } from '@/lib/meta'
import { Pricing } from '@/components/Pricing'
import { FilmLineup } from '@/components/sections/FilmLineup'
import { ComparisonTable } from '@/components/ui/ComparisonTable'
import { CtaBanner } from '@/components/ui/CtaBanner'
import { PageHero } from '@/components/ui/PageHero'

export const metadata: Metadata = pageMeta({
  title: '3M™ Paint Protection Films Compared',
  description:
    'Compare 3M™ Series 50, Series 100, Series 150 and Scotchgard™ Pro Series 200 paint protection film: thickness, finish, warranty and roll prices.',
  path: '/films',
})

export default function FilmsPage() {
  return (
    <>
      <PageHero
        eyebrow="Films"
        title={['Choose your film.', 'Compare the range.']}
        lede="Five 3M™ films, from entry-level gloss to the Scotchgard™ Pro Series 200 flagship, each warranty backed by 3M*."
        image="studioSilhouette"
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Films', path: '/films' },
        ]}
      />
      <FilmLineup title="Every film we install" />
      <section className="section section-raised" aria-labelledby="compare-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow">Compare</p>
            <h2 id="compare-title">Side by side</h2>
            <p className="lede">The four paint protection films on the figures 3M publishes.</p>
          </div>
          <ComparisonTable />
        </div>
      </section>
      <Pricing />
      <CtaBanner />
    </>
  )
}
