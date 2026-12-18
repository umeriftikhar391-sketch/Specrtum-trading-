import type { Metadata } from 'next'
import { pageMeta } from '@/lib/meta'
import s from '@/components/sections/Sections.module.css'
import { CtaBanner } from '@/components/ui/CtaBanner'
import { PageHero } from '@/components/ui/PageHero'
import { Downloads } from '@/components/sections/Catalogue'
import {
  care,
  claimSteps,
  conditions,
  covered,
  notCovered,
  remedy,
  warrantyDoc,
  warrantyFootnote,
  warrantyTerms,
} from '@/data/warranty'

export const metadata: Metadata = pageMeta({
  title: 'Warranty Backed by 3M™',
  description:
    'Warranty backed by 3M* for PPF, colored PPF and window film: what it covers, what it excludes, and how to make a claim.',
  path: '/warranty',
})

export default function WarrantyPage() {
  return (
    <>
      <PageHero
        eyebrow="Warranty"
        title={['Warranty,', 'backed by 3M*.']}
        lede="A plain-language summary of the 3M™ warranties on our products. The 3M terms are the authority."
        image="waterDrop"
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Warranty', path: '/warranty' },
        ]}
      />
      <section className="section" aria-labelledby="terms-title">
        <div className={`container ${s.two}`}>
          <div data-reveal>
            <p className="eyebrow">Terms</p>
            <h2 id="terms-title">Warranty by film</h2>
            <div className={s.tableWrap}>
              <table className={s.specTable}>
                <caption className="visually-hidden">Warranty period for each film</caption>
                <thead>
                  <tr>
                    <th scope="col">Film</th>
                    <th scope="col">Warranty</th>
                  </tr>
                </thead>
                <tbody>
                  {warrantyTerms.map((t) => (
                    <tr key={t.film}>
                      <th scope="row">{t.film}</th>
                      <td>{t.term}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <aside className={s.panel} data-reveal aria-labelledby="covered-title">
            <p className="eyebrow">Covered</p>
            <h2 id="covered-title" className={s.panelTitle}>
              What the warranty covers
            </h2>
            <p>The warranty covers the film against:</p>
            <ul className={s.ticks}>
              {covered.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="section section-raised" aria-labelledby="conditions-title">
        <div className={`container ${s.grid2}`}>
          <div className={s.prose} data-reveal>
            <h2 id="conditions-title">Conditions (PPF and Protection Wrap Film)</h2>
            <ul className={s.ticks}>
              {conditions.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <h2>What 3M provides</h2>
            <ul className={s.ticks}>
              {remedy.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
          <div className={s.prose} data-reveal>
            <h2>Not covered</h2>
            <ul className={s.crosses}>
              {notCovered.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="claim-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow">Claims</p>
            <h2 id="claim-title">How to make a claim</h2>
          </div>
          <ol className={s.grid3}>
            {claimSteps.map((c, i) => (
              <li key={c.title} className={s.panel} data-reveal>
                <p className="eyebrow">Step {i + 1}</p>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-raised" aria-labelledby="care-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow">Care</p>
            <h2 id="care-title">Looking after the film</h2>
          </div>
          <ul className={s.grid2}>
            {care.map((c) => (
              <li key={c.title} className={s.panel} data-reveal>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </li>
            ))}
          </ul>
          <p className={`note ${s.headLink}`}>
            {warrantyFootnote} The coverage, conditions and exclusions above are from 3M’s paint protection film and
            Protection Wrap Film warranty. Ask us for the window film warranty terms.
          </p>
          <Downloads docs={[warrantyDoc]} id="warranty" title="3M warranty document" />
        </div>
      </section>
      <CtaBanner />
    </>
  )
}
