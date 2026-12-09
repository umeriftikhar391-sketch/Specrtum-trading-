import styles from './Sections.module.css'

const items = [
  { k: '3M™', v: 'Authorized Dealer' },
  { k: 'Up to 10 yr', v: 'Warranty backed by 3M*' },
  { k: '5 films', v: 'From Series 50 to Pro Series 200' },
  { k: 'Gloss & matte', v: 'Finishes available' },
]

/** Facts only, each traceable to the 3M documents or the dealer status. */
export function TrustStrip() {
  return (
    <section className={styles.trust} aria-label="Why Spectrum Trading">
      <ul className={`container ${styles.trustList}`}>
        {items.map((i) => (
          <li key={i.k} data-reveal>
            <strong>{i.k}</strong>
            <span>{i.v}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
