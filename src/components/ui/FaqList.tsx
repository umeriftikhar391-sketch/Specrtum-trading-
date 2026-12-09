import type { Faq } from '@/data/faqs'
import styles from './FaqList.module.css'

/** Native <details> accordion: keyboard and screen-reader friendly without script. */
export function FaqList({ items }: { items: readonly Faq[] }) {
  return (
    <div className={styles.list}>
      {items.map((item) => (
        <details key={item.q} className={styles.item} data-reveal>
          <summary className={styles.summary}>
            <span>{item.q}</span>
            <span className={styles.icon} aria-hidden="true" />
          </summary>
          <p className={styles.answer}>{item.a}</p>
        </details>
      ))}
    </div>
  )
}
