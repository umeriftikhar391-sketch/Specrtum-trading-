import Link from 'next/link'
import { faqs } from '@/data/faqs'
import { FaqList } from './ui/FaqList'
import { Pic } from './ui/Pic'
import styles from './Faq.module.css'

/** Home FAQ preview: keeps the #faqs anchor; the full list lives on /faq. */
export function Faq() {
  return (
    <section id="faqs" className="section section-paper" aria-labelledby="faqs-title">
      <div className="container">
        <div className="split">
          <div className="split-start">
            <div data-reveal>
              <p className="eyebrow">FAQ</p>
              <h2 id="faqs-title">FAQs</h2>
              <p className={`lede ${styles.lede}`}>Short answers about the films, the warranty and what a quote needs.</p>
              <p className={styles.more}>
                <Link href="/faq" className="link">
                  All questions
                </Link>
              </p>
            </div>
            <figure className={styles.figure} data-reveal>
              <div className={styles.frame}>
                <Pic name="filmApplication" sizes="(min-width: 64rem) 36vw, 100vw" className={styles.photo} />
              </div>
              <figcaption className={styles.caption}>Illustrative photo: clear film being fitted over a hood.</figcaption>
            </figure>
          </div>
          <div className="split-end">
            <FaqList items={faqs.slice(0, 6)} />
          </div>
        </div>
      </div>
    </section>
  )
}
