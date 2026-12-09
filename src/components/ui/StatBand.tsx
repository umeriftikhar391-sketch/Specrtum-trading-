import { stats } from '@/data/site'
import styles from './StatBand.module.css'

/** Cited figures only. The real value is in the accessible text; the counting digits are aria-hidden. */
export function StatBand() {
  return (
    <section className={`section section-raised ${styles.band}`} aria-labelledby="stats-title">
      <div className="container">
        <h2 id="stats-title" className="visually-hidden">
          Why 3M™ film
        </h2>
        <ul className={styles.grid}>
          {stats.map((s) => {
            const prefix = 'prefix' in s ? s.prefix : ''
            const suffix = 'suffix' in s ? s.suffix : ''
            return (
              <li key={s.source} className={styles.item} data-reveal>
                <p className={styles.value}>
                  <span className="visually-hidden">{`${prefix}${s.value}${suffix}`}</span>
                  <span aria-hidden="true">
                    {prefix}
                    <span data-count={s.value}>{s.value}</span>
                    {suffix}
                  </span>
                </p>
                <p className={styles.label}>{s.label}</p>
                <p className={styles.source}>{s.source}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
