import type { Metadata } from 'next'
import Link from 'next/link'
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
    'Spectrum Trading is an authorized 3M™ dealer supplying Personal Auto films across Sindh and Balochistan through a network of installation partners.',
  path: '/about',
})

const portfolio = [
  '3M™ Paint Protection Films (PPF)',
  '3M™ Wrap Film Series 2080',
  '3M™ Automotive Window Films (Tints)',
  '3M™ Protection Wrap Films (Coloured PPF)',
] as const

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={['Film you can trust,', 'from an authorized dealer.']}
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
            <p>Spectrum Trading is an authorized 3M™ dealer for the Personal Auto portfolio across South Pakistan.</p>
            <p>Our product portfolio includes:</p>
            <ul className={s.ticks}>
              {portfolio.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>We are an authorized supply partner for 3M™ Personal Auto products across Sindh and Balochistan.</p>
            <p>
              We work with a select network of premium automotive detailing and installation partners, including 3M
              Approved Autocare Centers, providing access to genuine 3M™ products and premium automotive protection
              solutions throughout our territory.
            </p>
            <p>
              <Link href="/installer-network" className="link">
                About our installer network
              </Link>
            </p>
            <h3>Why we choose 3M™ film</h3>
            <p>
              3M publishes data sheets and product bulletins for its films, and backs them with a written warranty.
              That lets us tell you exactly what you are buying, and you can read the same documents on our product
              pages.
            </p>
          </div>
          <figure data-reveal>
            <div className={`zoom ${s.figure}`}>
              <Pic name="filmFitting" sizes="(min-width: 64rem) 40vw, 100vw" />
            </div>
            <figcaption className={s.caption}>Illustrative photo.</figcaption>
          </figure>
        </div>
      </section>
      <StatBand />
      <ProcessSection />
      <CtaBanner />
    </>
  )
}
