import { comparison, products } from '@/data/products'
import { FilmCard } from '../ui/FilmCard'
import styles from './Sections.module.css'

export function FilmLineup({ headingLevel = 'h2', title = 'The 3M™ film lineup' }: { headingLevel?: 'h2'; title?: string }) {
  const H = headingLevel
  return (
    <section className="section" aria-labelledby="lineup-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Films</p>
          <H id="lineup-title">{title}</H>
          <p className="lede">
            Five films from the 3M™ range, from entry-level gloss to the Scotchgard™ Pro Series 200 flagship. Every
            one is warranty backed by 3M*.
          </p>
        </div>
        <ul className={styles.cards}>
          {products.map((p, i) => (
            <li key={p.slug}>
              <FilmCard product={p} index={i} recommended={p.slug === comparison.recommended} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
