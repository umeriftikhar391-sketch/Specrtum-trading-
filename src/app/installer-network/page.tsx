import type { Metadata } from 'next'
import { Arrow } from '@/components/Arrow'
import { QuoteLink } from '@/components/QuoteLink'
import s from '@/components/sections/Sections.module.css'
import { CtaBanner } from '@/components/ui/CtaBanner'
import { PageHero } from '@/components/ui/PageHero'
import { pageMeta } from '@/lib/meta'

export const metadata: Metadata = pageMeta({
  title: 'Installer Network',
  description:
    'Spectrum Trading supplies genuine 3M™ automotive films to detailing and installation partners across Sindh and Balochistan.',
  path: '/installer-network',
})

const steps = [
  {
    title: 'Send an enquiry',
    body: 'Tell us your city, your car and the film you are interested in.',
  },
  {
    title: 'We quote the film',
    body: 'We help you choose from the 3M™ range and reply with a price.',
  },
  {
    title: 'A partner fits it',
    body: 'Ask us about installation partners in your area. The installer prepares the car and fits the film.',
  },
] as const

const checks = [
  'Ask which 3M™ film and series is being fitted.',
  'Agree the panels to be covered before work starts.',
  'Collect the signed Record of Installation. You need it for a paint protection film warranty claim.',
] as const

/** Individual installers are listed here once Spectrum Trading supplies and approves the names. */
export default function InstallerNetworkPage() {
  return (
    <>
      <PageHero
        eyebrow="Installer Network"
        title={['We supply the film.', 'Our partners fit it.']}
        lede="Genuine 3M™ automotive films, fitted by detailing and installation partners across Sindh and Balochistan."
        image="filmFitting"
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Installer Network', path: '/installer-network' },
        ]}
      >
        <QuoteLink intent={{ type: 'vehicle' }} className="btn btn-primary">
          Ask About an Installer
          <Arrow />
        </QuoteLink>
      </PageHero>

      <section className="section" aria-labelledby="network-title">
        <div className={`container ${s.two}`}>
          <div className={s.prose} data-reveal>
            <p className="eyebrow">Our network</p>
            <h2 id="network-title">Who fits the film</h2>
            <p>
              Spectrum Trading is an authorized supply partner for 3M™ Personal Auto products. We do not install film
              ourselves.
            </p>
            <p>
              We work with a select network of premium automotive detailing and installation partners, including 3M
              Approved Autocare Centers.
            </p>
          </div>
          <aside className={s.panel} data-reveal aria-labelledby="checks-title">
            <h3 id="checks-title" className={s.panelTitle}>
              Before your car is fitted
            </h3>
            <ul className={s.ticks}>
              {checks.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="section section-raised" aria-labelledby="how-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow">For car owners</p>
            <h2 id="how-title">How it works</h2>
          </div>
          <ol className={s.grid3}>
            {steps.map((step, i) => (
              <li key={step.title} className={s.panel} data-reveal>
                <p className="eyebrow">Step {i + 1}</p>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="trade-title">
        <div className="container">
          <div className={s.panel} data-reveal>
            <p className="eyebrow">For installers and detailers</p>
            <h2 id="trade-title">Need genuine 3M™ film for your workshop?</h2>
            <p>Send us the film series, the number of rolls and your city, and we will reply with a price.</p>
            <QuoteLink intent={{ type: 'roll' }} className="btn btn-primary">
              Enquire About Film Rolls
              <Arrow />
            </QuoteLink>
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  )
}
