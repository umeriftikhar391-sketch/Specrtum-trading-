import Link from 'next/link'
import { Arrow } from './Arrow'
import { Pic } from './ui/Pic'
import styles from './Hero.module.css'

const lines = ['Protect Your Paint.', 'Keep the Gloss.']

/** Home hero: full-bleed photograph, split-line headline, two calls to action. */
export function Hero() {
  return (
    <section id="top" className={`${styles.hero} on-dark`} data-mode="photo" aria-labelledby="hero-title">
      <div className={styles.media}>
        <div className={styles.mask} data-hero-media>
          <Pic name="hero" sizes="100vw" priority className={styles.photo} />
        </div>
        <div className={styles.scrim} aria-hidden="true" />
      </div>

      <div className={`container ${styles.inner}`}>
        <p className="eyebrow" data-hero-item>
          3M™ Authorized Dealer · Personal Auto Products
        </p>
        <h1 id="hero-title" className={styles.title}>
          {lines.map((line) => (
            <span key={line} className={styles.line}>
              <span className={styles.lineText} data-hero-line>
                {line}
              </span>
            </span>
          ))}
        </h1>

        <div className={styles.foot}>
          <div className={styles.copy}>
            <p className={styles.lead} data-hero-item>
              Explore 3M™ paint protection film, window film and wrap film, and request an installation quote for your vehicle.
            </p>
            <div className={styles.ctas} data-hero-item>
              <Link href="/contact#quote" className="btn btn-primary" data-magnetic>
                Get a Quote
                <Arrow />
              </Link>
              <Link href="/films" className="btn btn-ghost">
                Explore Films
              </Link>
            </div>
          </div>

          <Link href="/films" className={styles.fact} data-hero-item>
            <span className={styles.factLabel}>Window film · PPF · Wrap film · Colored PPF</span>
            <span className={styles.factValue}>
              4 product ranges <span className={styles.factPer}>quoted for your car</span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}
