import type { ReactNode } from 'react'
import type { MediaKey } from '@/data/media'
import { type Crumb, Breadcrumbs } from './Breadcrumbs'
import { Pic } from './Pic'
import styles from './PageHero.module.css'

interface Props {
  eyebrow: string
  /** Each entry is one headline line; lines rise in one after another. */
  title: readonly string[]
  lede?: ReactNode
  image?: MediaKey
  imagePosition?: string
  crumbs?: readonly Crumb[]
  children?: ReactNode
}

/** Inner-page hero: dark, optional full-bleed photo, one H1. */
export function PageHero({ eyebrow, title, lede, image, imagePosition, crumbs, children }: Props) {
  return (
    <section className={`${styles.hero} on-dark`} data-photo={Boolean(image)} aria-labelledby="page-title">
      {image ? (
        <div className={styles.media}>
          <div className={styles.mask} data-hero-media>
            <Pic name={image} sizes="100vw" priority className={styles.photo} position={imagePosition} />
          </div>
          <div className={styles.scrim} aria-hidden="true" />
        </div>
      ) : null}
      <div className={`container ${styles.inner}`}>
        {crumbs ? <Breadcrumbs items={crumbs} /> : null}
        <p className="eyebrow" data-hero-item>
          {eyebrow}
        </p>
        <h1 id="page-title" className={styles.title}>
          {title.map((line) => (
            <span key={line} className={styles.line}>
              <span className={styles.lineText} data-hero-line>
                {line}
              </span>
            </span>
          ))}
        </h1>
        {lede ? (
          <p className={styles.lede} data-hero-item>
            {lede}
          </p>
        ) : null}
        {children ? (
          <div className={styles.actions} data-hero-item>
            {children}
          </div>
        ) : null}
      </div>
    </section>
  )
}
