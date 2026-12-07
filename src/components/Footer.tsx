import { business, hasWhatsApp } from '@/config/business'
import { Wordmark } from './Wordmark'
import styles from './Footer.module.css'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer id="site-footer" className={`${styles.footer} on-dark`}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <Wordmark />
          <p className={styles.line}>3M™ paint protection film rolls and installation quotes.</p>
        </div>

        <nav aria-label="Footer">
          <ul className={styles.links}>
            <li>
              <a href="#coverage">Coverage</a>
            </li>
            <li>
              <a href="#film-pricing">Film &amp; Pricing</a>
            </li>
            <li>
              <a href="#faqs">FAQs</a>
            </li>
            <li>
              <a href="#quote">Get a PPF Quote</a>
            </li>
            {hasWhatsApp ? (
              <li>
                <a href={`https://wa.me/${business.whatsappNumber}`} target="_blank" rel="noopener noreferrer">
                  WhatsApp<span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </li>
            ) : null}
          </ul>
        </nav>

        <div className={styles.legal}>
          <p>
            © {year} {business.name}
          </p>
          <p>3M and Scotchgard are trademarks of 3M Company.</p>
        </div>
      </div>
    </footer>
  )
}
