import type { Metadata } from 'next'
import { pageMeta } from '@/lib/meta'
import { CoverageExplorer } from '@/components/CoverageExplorer'
import { JsonLd } from '@/components/JsonLd'
import { QuoteLink } from '@/components/QuoteLink'
import s from '@/components/sections/Sections.module.css'
import { CtaBanner } from '@/components/ui/CtaBanner'
import { PageHero } from '@/components/ui/PageHero'
import { ProcessSection } from '@/components/sections/Explainers'
import { packages, zones } from '@/data/coverage'
import { serviceSchema } from '@/lib/schema'

export const metadata: Metadata = pageMeta({
  title: 'PPF Coverage Packages',
  description:
    'Partial front, full front, full body or custom: see which panels each paint protection film package covers and request an installation quote.',
  path: '/coverage',
})

export default function CoveragePage() {
  const zoneName = (id: string) => zones.find((z) => z.id === id)?.name ?? id
  return (
    <>
      <JsonLd data={packages.map(serviceSchema)} />
      <PageHero
        eyebrow="Coverage"
        title={['Cover what matters.', 'Pay for what you need.']}
        lede="Choose a package to see which panels it protects, then ask us for a quote on your car."
        image="bumperWork"
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Coverage', path: '/coverage' },
        ]}
      />
      <section className="section" aria-labelledby="explorer-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow">Explore</p>
            <h2 id="explorer-title">Coverage for your vehicle</h2>
            <p className="lede">Pick a package or tap a zone on the car to see what each area protects against.</p>
          </div>
          <CoverageExplorer />
        </div>
      </section>
      <section className="section section-raised" aria-labelledby="packages-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow">Packages</p>
            <h2 id="packages-title">What each package covers</h2>
            <p className="lede">Prices depend on the vehicle and film, so every package is quoted for your car.</p>
          </div>
          <ul className={s.grid2}>
            {packages.map((p) => (
              <li key={p.id} className={s.panel} data-reveal>
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
                {p.zones.length ? (
                  <ul className={s.ticks}>
                    {p.zones.map((z) => (
                      <li key={z}>{zoneName(z)}</li>
                    ))}
                  </ul>
                ) : null}
                <QuoteLink intent={{ type: 'installation', coverage: p.id }} className="btn btn-ghost">
                  Quote for {p.name}
                </QuoteLink>
              </li>
            ))}
          </ul>
          <p className={`note ${s.headLink}`}>
            {/* TODO: confirm package zones and add starting prices once Spectrum Trading supplies them. */}
            Package contents are a guide; we confirm the exact panels when we quote.
          </p>
        </div>
      </section>
      <ProcessSection />
      <CtaBanner />
    </>
  )
}
