import { photos } from '@/config/images'
import { films, formatPkr } from '@/data/films'
import { Arrow } from './Arrow'
import { Photo } from './Photo'
import styles from './Hero.module.css'

const fromPrice = Math.min(...films.map((f) => f.pricePkr))

/**
 * Type-led statement hero until the client's hero photograph is supplied;
 * with photos.hero.src set it becomes a full-bleed photo layer behind the words.
 */
export function Hero() {
  const hasPhoto = Boolean(photos.hero.src)
  const lines = ['Protect Your Paint.', 'Keep the Gloss.']

  return (
    <section
      id="top"
      className={`${styles.hero} on-dark`}
      data-mode={hasPhoto ? 'photo' : 'statement'}
      aria-labelledby="hero-title"
    >
      {hasPhoto ? (
        <div className={styles.media}>
          <div className={styles.mask} data-hero-media>
            <Photo photo={photos.hero} sizes="100vw" priority className={styles.photo} />
          </div>
          <div className={styles.scrim} aria-hidden="true" />
        </div>
      ) : null}

      <div className={`container ${styles.inner}`}>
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
              Explore 3M™ gloss paint protection film and request an installation quote for your vehicle.
            </p>
            <div className={styles.ctas} data-hero-item>
              <a href="#quote" className="btn btn-primary">
                Get a PPF Quote
                <Arrow />
              </a>
              <a href="#film-pricing" className="btn btn-ghost">
                View Film &amp; Pricing
              </a>
            </div>
          </div>

          <a href="#film-pricing" className={styles.fact} data-hero-item>
            <span className={styles.factLabel}>3M™ Gloss Collection rolls from</span>
            <span className={styles.factValue}>
              {formatPkr(fromPrice)} <span className={styles.factPer}>per roll</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
