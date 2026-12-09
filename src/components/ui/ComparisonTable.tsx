import Link from 'next/link'
import { comparison, getProduct, specNote } from '@/data/products'
import { warrantyFootnote } from '@/data/warranty'
import styles from './ComparisonTable.module.css'

/** The four PPF films side by side, rendered from products.ts; Pro Series 200 highlighted. */
export function ComparisonTable() {
  const cols = comparison.columns.map((slug) => getProduct(slug)!)
  return (
    <div className={styles.wrap} data-reveal>
      <div className={styles.scroller} role="region" aria-label="Film comparison" tabIndex={0}>
        <table className={styles.table}>
          <caption className="visually-hidden">Comparison of 3M™ and Scotchgard™ paint protection films</caption>
          <thead>
            <tr>
              <th scope="col">
                <span className="visually-hidden">Feature</span>
              </th>
              {cols.map((p) => (
                <th
                  key={p.slug}
                  scope="col"
                  data-recommended={p.slug === comparison.recommended}
                  className={styles.colHead}
                >
                  {p.slug === comparison.recommended ? <span className={styles.rec}>Recommended</span> : null}
                  <Link href={`/films/${p.slug}`}>{p.shortName}</Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {comparison.rows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                {row.values.map((v, i) => (
                  <td key={comparison.columns[i]} data-recommended={comparison.columns[i] === comparison.recommended}>
                    {v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="note">
        {specNote} {comparison.note} {warrantyFootnote}
      </p>
    </div>
  )
}
