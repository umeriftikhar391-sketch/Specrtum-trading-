import Link from 'next/link'
import { type Comparison, getProduct } from '@/data/products'
import { warrantyFootnote } from '@/data/warranty'
import styles from './ComparisonTable.module.css'

/** Products side by side, rendered from products.ts; the recommended column highlighted. */
export function ComparisonTable({ table: comparison }: { table: Comparison }) {
  const cols = comparison.columns.map((slug) => getProduct(slug)!)
  return (
    <div className={styles.wrap} data-reveal>
      <div className={styles.scroller} role="region" aria-label={comparison.title} tabIndex={0}>
        <table className={styles.table}>
          <caption className="visually-hidden">{comparison.title}</caption>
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
        {comparison.note} {comparison.rows.some((r) => r.label.includes('*')) ? warrantyFootnote : null}
      </p>
    </div>
  )
}
