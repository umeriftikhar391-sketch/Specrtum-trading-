import Link from 'next/link'
import { breadcrumbSchema } from '@/lib/schema'
import { JsonLd } from '../JsonLd'
import styles from './Breadcrumbs.module.css'

export interface Crumb {
  name: string
  path: string
}

/** Visible trail plus BreadcrumbList JSON-LD. The last crumb is the current page. */
export function Breadcrumbs({ items }: { items: readonly Crumb[] }) {
  const trail = items[0]?.path === '/' ? items : [{ name: 'Home', path: '/' }, ...items]
  return (
    <>
      <nav aria-label="Breadcrumb" className={styles.nav}>
        <ol>
          {trail.map((c, i) =>
            i === trail.length - 1 ? (
              <li key={c.path} aria-current="page">
                {c.name}
              </li>
            ) : (
              <li key={c.path}>
                <Link href={c.path}>{c.name}</Link>
              </li>
            ),
          )}
        </ol>
      </nav>
      <JsonLd data={breadcrumbSchema(trail)} />
    </>
  )
}
