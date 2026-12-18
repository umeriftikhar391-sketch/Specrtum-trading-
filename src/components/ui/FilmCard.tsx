import Link from 'next/link'
import type { Product } from '@/data/products'
import { Arrow } from '../Arrow'
import { Pic } from './Pic'
import styles from './FilmCard.module.css'

/** One film in the lineup: photo, tier, name, warranty badge, link to its page. */
export function FilmCard({ product, index, recommended }: { product: Product; index: number; recommended?: boolean }) {
  return (
    <article className={styles.card} data-reveal data-recommended={recommended}>
      <Link href={`/films/${product.slug}`} className={styles.link}>
        <div className={`zoom ${styles.media}`}>
          <Pic name={product.image} sizes="(min-width: 75rem) 25vw, (min-width: 40rem) 50vw, 100vw" alt="" />
          {product.warranty ? <span className={styles.badge}>{product.warranty}*</span> : null}
        </div>
        <div className={styles.body}>
          <p className={styles.meta}>
            <span className={styles.num}>{String(index + 1).padStart(2, '0')}</span>
            {product.tier}
            {recommended ? <span className={styles.rec}>Recommended</span> : null}
          </p>
          <h3 className={styles.name}>{product.shortName}</h3>
          <p className={styles.family}>{product.family}</p>
          <p className={styles.summary}>{product.summary}</p>
          <span className={styles.more}>
            View {product.shortName}
            <Arrow />
          </span>
        </div>
      </Link>
    </article>
  )
}
