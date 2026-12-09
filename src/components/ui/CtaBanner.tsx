import Link from 'next/link'
import { Arrow } from '../Arrow'
import { Pic } from './Pic'
import styles from './CtaBanner.module.css'

export function CtaBanner({
  title = 'Ready to protect your paint?',
  body = 'Tell us your car and the coverage you want. We reply with a quote and a recommended film.',
}: {
  title?: string
  body?: string
}) {
  return (
    <section className={`${styles.banner} on-dark`} aria-labelledby="cta-title">
      <div className={styles.media} aria-hidden="true">
        <Pic name="redRain" sizes="100vw" alt="" className={styles.photo} />
      </div>
      <div className={`container ${styles.inner}`} data-reveal>
        <h2 id="cta-title" className={styles.title}>
          {title}
        </h2>
        <p className={styles.body}>{body}</p>
        <div className={styles.actions}>
          <Link href="/contact#quote" className="btn btn-primary" data-magnetic>
            Get a Quote
            <Arrow />
          </Link>
          <Link href="/films" className="btn btn-ghost">
            Explore Films
          </Link>
        </div>
      </div>
    </section>
  )
}
