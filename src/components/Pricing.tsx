import { films, formatPkr, pricingTerms } from '@/data/films'
import { Arrow } from './Arrow'
import { QuoteLink } from './QuoteLink'
import styles from './Pricing.module.css'

function Spec({ capSheet, size, sizeMetric }: { capSheet: boolean; size: string; sizeMetric?: string }) {
  return (
    <>
      <span className={styles.size}>
        {size}
        {sizeMetric ? <span className={styles.metric}> ({sizeMetric})</span> : null}
      </span>
      {capSheet ? <span className={styles.cap}>With cap sheet</span> : null}
    </>
  )
}

function Price({ value }: { value: number }) {
  return (
    <span className={styles.price}>
      <span className={styles.amount}>{formatPkr(value)}</span>
      <span className={styles.per}>per roll</span>
    </span>
  )
}

export function Pricing() {
  return (
    <section id="film-pricing" className="section section-paper section-fit" aria-labelledby="pricing-title">
      <div className="container">
        <div className={`split ${styles.head}`} data-reveal>
          <h2 id="pricing-title" className="split-start">
            Film and pricing
          </h2>
          <p className={`lede split-end ${styles.headLede}`}>
            The 3M™ Gloss Collection, sold by the roll. Every roll is 60 in × 50 ft. Choose one to enquire about it.
          </p>
        </div>

        {/* Desktop: comparison table on a raised panel */}
        <div className={styles.panel} data-reveal>
        <table className={styles.table}>
          <caption className="visually-hidden">3M™ Gloss Collection film rolls, sizes and prices per roll</caption>
          <thead>
            <tr>
              <th scope="col">
                <span className="visually-hidden">Number</span>
              </th>
              <th scope="col">Film</th>
              <th scope="col">Roll size</th>
              <th scope="col">Price</th>
              <th scope="col">
                <span className="visually-hidden">Enquiry</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {films.map((film) => (
              <tr key={film.id}>
                <td className={styles.num}>{film.number}</td>
                <th scope="row">
                  <span className={styles.range}>{film.range}</span>
                  <span className={styles.name}>{film.name}</span>
                </th>
                <td>
                  <span className={styles.spec}>
                    <Spec {...film} />
                  </span>
                </td>
                <td>
                  <Price value={film.pricePkr} />
                </td>
                <td className={styles.actionCell}>
                  <QuoteLink intent={{ type: 'roll', film: film.id }} className="btn btn-ghost">
                    Enquire About This Roll
                    <span className="visually-hidden">: {film.name}</span>
                  </QuoteLink>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>

        {/* Mobile: stacked product rows */}
        <ol className={styles.list} aria-label="3M™ Gloss Collection film rolls">
          {films.map((film) => (
            <li key={film.id} className={styles.item} data-reveal>
              <span className={styles.num}>{film.number}</span>
              <h3 className={styles.itemTitle}>
                <span className={styles.range}>{film.range}</span>
                <span className={styles.name}>{film.name}</span>
              </h3>
              <p className={styles.spec}>
                <Spec {...film} />
              </p>
              <p className={styles.priceBar}>
                <Price value={film.pricePkr} />
              </p>
              <QuoteLink intent={{ type: 'roll', film: film.id }} className={`btn btn-ghost ${styles.itemAction}`}>
                Enquire About This Roll
                <span className="visually-hidden">: {film.name}</span>
              </QuoteLink>
            </li>
          ))}
        </ol>

        <div className={styles.foot} data-reveal>
          <p className={styles.terms}>{pricingTerms}</p>
          <QuoteLink intent={{ type: 'installation' }} className="link">
            Want it fitted? Get a PPF Quote
            <Arrow />
          </QuoteLink>
        </div>
      </div>
    </section>
  )
}
