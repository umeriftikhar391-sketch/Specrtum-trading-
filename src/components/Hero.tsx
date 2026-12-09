import Link from 'next/link'
import { films, formatPkr } from '@/data/films'
import { Arrow } from './Arrow'
import { Pic } from './ui/Pic'
import styles from './Hero.module.css'

const fromPrice = Math.min(...films.map((f) => f.pricePkr))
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
          3M™ Authorized Dealer · Paint Protection Film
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
              Explore 3M™ paint protection film and request an installation quote for your vehicle.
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

          <a href="#film-pricing" className={styles.fact} data-hero-item>
            <span className={styles.factLabel}>3M™ film rolls from</span>
            <span className={styles.factValue}>
              {formatPkr(fromPrice)} <span className={styles.factPer}>per roll</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
