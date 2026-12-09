import type { Metadata } from 'next'
import { pageMeta } from '@/lib/meta'
import s from '@/components/sections/Sections.module.css'
import { CtaBanner } from '@/components/ui/CtaBanner'
import { PageHero } from '@/components/ui/PageHero'
import { Pic } from '@/components/ui/Pic'
import { ProcessSection } from '@/components/sections/Explainers'
import { StatBand } from '@/components/ui/StatBand'
import { dealerLine } from '@/config/business'

export const metadata: Metadata = pageMeta({
  title: 'About Us',
  description:
    'Spectrum Trading is a 3M™ Authorized Dealer supplying and installing 3M™ and Scotchgard™ paint protection film and film rolls.',
  path: '/about',
})

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={['Film you can trust,', 'fitted with care.']}
        lede={dealerLine}
        image="paintPrep"
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ]}
      />
      <section className="section" aria-labelledby="story-title">
        <div className={`container ${s.two}`}>
          <div className={s.prose} data-reveal>
            <p className="eyebrow">Who we are</p>
            <h2 id="story-title">Spectrum Trading</h2>
            <p>
              We supply 3M™ paint protection film rolls and install 3M™ and Scotchgard™ film on cars, from a few
              high-impact panels to the full body.
            </p>
            <p className={s.todo}>
              TODO: company story, year founded, city, team and installer experience. Spectrum Trading to supply; no
              details have been invented.
            </p>
            <h3>Why we choose 3M™ film</h3>
            <p>
              3M publishes the physical properties of its films and backs them with a written warranty against
              yellowing, bubbling and cracking. That lets us tell you exactly what you are buying.
            </p>
          </div>
          <figure data-reveal>
            <div className={`zoom ${s.figure}`}>
              <Pic name="filmFitting" sizes="(min-width: 64rem) 40vw, 100vw" />
            </div>
            <figcaption className={s.caption}>Illustrative photo, not our studio.</figcaption>
          </figure>
        </div>
      </section>
      <StatBand />
      <ProcessSection />
      <CtaBanner />
    </>
  )
}
