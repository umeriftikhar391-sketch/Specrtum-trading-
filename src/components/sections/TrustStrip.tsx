import styles from './Sections.module.css'

const items = [
  { k: '3M™', v: 'Authorized Dealer' },
  { k: 'Up to 10 yr', v: 'Warranty backed by 3M*' },
  { k: '4 ranges', v: 'Window film, PPF, wrap film, colored PPF' },
  { k: 'Data sheets', v: '3M bulletins to download' },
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
