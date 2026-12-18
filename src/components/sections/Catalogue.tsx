import Link from 'next/link'
import {
  type Category,
  categories,
  type Doc,
  docsIn,
  ppfComparison,
  type Product,
  productsIn,
  windowComparison,
} from '@/data/products'
import { Arrow } from '../Arrow'
import { QuoteLink } from '../QuoteLink'
import { ComparisonTable } from '../ui/ComparisonTable'
import { FilmCard } from '../ui/FilmCard'
import card from '../ui/FilmCard.module.css'
import { Pic } from '../ui/Pic'
import styles from './Sections.module.css'

/** The four product categories as cards; each opens its category page. */
export function CategoryGrid({ id, headingId = 'categories-title' }: { id?: string; headingId?: string }) {
  return (
    <section id={id} className="section" aria-labelledby={headingId}>
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Products</p>
          <h2 id={headingId}>3M™ personal auto products</h2>
          <p className="lede">
            Window film, paint protection film, wrap film and colored PPF, supplied and installed by an authorized
            dealer. Every product is quoted for your car.
          </p>
        </div>
        <ul className={styles.cards4}>
          {categories.map((c, i) => {
            const count = productsIn(c.id).length
            return (
              <li key={c.id}>
                <article className={card.card} data-reveal>
                  <Link href={`/films/${c.id}`} className={card.link}>
                    <div className={`zoom ${card.media}`}>
                      <Pic name={c.image} sizes="(min-width: 75rem) 25vw, (min-width: 40rem) 50vw, 100vw" alt="" />
                    </div>
                    <div className={card.body}>
                      <p className={card.meta}>
                        <span className={card.num}>{String(i + 1).padStart(2, '0')}</span>
                        {count > 0 ? `${count} ${count === 1 ? 'product' : 'series'}` : 'On request'}
                      </p>
                      <h3 className={card.name}>{c.name}</h3>
                      <p className={card.summary}>{c.summary}</p>
                      <span className={card.more}>
                        Explore {c.short}
                        <Arrow />
                      </span>
                    </div>
                  </Link>
                </article>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export function ProductGrid({ items, recommended }: { items: readonly Product[]; recommended?: string }) {
  return (
    <ul className={items.length === 4 ? styles.cards4 : styles.cards}>
      {items.map((p, i) => (
        <li key={p.slug}>
          <FilmCard product={p} index={i} recommended={p.slug === recommended} />
        </li>
      ))}
    </ul>
  )
}

/** Product bulletins and data sheets, as plain download links. */
export function Downloads({
  docs,
  id,
  title = 'Product bulletins and data sheets',
}: {
  docs: ReadonlyArray<Doc & { product?: string }>
  id: string
  title?: string
}) {
  if (docs.length === 0) return null
  const headingId = `downloads-${id}`
  return (
    <div className={styles.downloads} aria-labelledby={headingId} role="group">
      <h3 id={headingId} className={styles.panelTitle}>
        {title}
      </h3>
      <ul>
        {docs.map((d) => (
          <li key={d.href}>
            <a href={d.href} className={styles.doc} target="_blank" rel="noopener" type="application/pdf">
              <span className={styles.docIcon} aria-hidden="true">
                PDF
              </span>
              <span>
                <span className={styles.docName}>{d.label}</span>
                <span className={styles.docMeta}>
                  {d.size}, opens in a new tab
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="note">Documents published by 3M, shared by Spectrum Trading as an authorized dealer.</p>
    </div>
  )
}

const comparisons = { 'paint-protection-film': ppfComparison, 'window-film': windowComparison } as const

/**
 * One category: its products, comparison table, downloads and a quote button.
 * `asPage` is the category page (H2 intro hidden; the page hero carries the H1).
 */
export function CategorySection({ category, asPage = false }: { category: Category; asPage?: boolean }) {
  const items = productsIn(category.id)
  const table = category.id in comparisons ? comparisons[category.id as keyof typeof comparisons] : undefined
  const headingId = `${category.id}-title`
  return (
    <section id={asPage ? undefined : category.id} className="section" aria-labelledby={headingId}>
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">{category.eyebrow}</p>
          <h2 id={headingId}>{asPage ? `${category.name} range` : category.name}</h2>
          <p className="lede">
            {category.intro}{' '}
            {asPage ? null : (
              <Link href={`/films/${category.id}`} className="link">
                More about {category.short}
              </Link>
            )}
          </p>
        </div>

        {items.length > 0 ? (
          <ProductGrid items={items} recommended={table?.recommended} />
        ) : (
          <div className={styles.panel} data-reveal>
            <p>Ranges, colours and finishes are available on request. Tell us your car and the look you want.</p>
            <QuoteLink intent={{ type: 'installation' }} className="btn btn-primary">
              Get a Quote
              <Arrow />
            </QuoteLink>
          </div>
        )}

        {table ? (
          <div className={styles.headLink}>
            <h3 className={styles.panelTitle}>{table.title}</h3>
            <div className={styles.headLink}>
              <ComparisonTable table={table} />
            </div>
          </div>
        ) : null}

        {category.note ? <p className={`note ${styles.headLink}`}>{category.note}</p> : null}

        <Downloads docs={docsIn(category.id)} id={category.id} />
      </div>
    </section>
  )
}
