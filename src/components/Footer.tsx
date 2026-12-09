import Link from 'next/link'
import {
  business,
  dealerLine,
  hasPhone,
  hasWhatsApp,
  phoneDisplay,
  phoneHref,
  trademarkLine,
  whatsappLink,
} from '@/config/business'
import { products } from '@/data/products'
import { warrantyFootnote } from '@/data/warranty'
import { Wordmark } from './Wordmark'
import styles from './Footer.module.css'

const company = [
  { href: '/coverage', label: 'Coverage packages' },
  { href: '/warranty', label: 'Warranty' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/about', label: 'About' },
]

const help = [
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
  { href: '/contact#quote', label: 'Get a Quote' },
]

export function Footer() {
  const year = new Date().getFullYear()
  const hasContact = hasPhone || hasWhatsApp || Boolean(business.email)

  return (
    <footer id="site-footer" className={`${styles.footer} on-dark`}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <Link href="/" aria-label={`${business.name}, home`} className={styles.brandLink}>
            <Wordmark />
          </Link>
          <p className={styles.line}>
            3M™ and Scotchgard™ paint protection film, installed and supplied. {dealerLine}
          </p>
          {hasContact ? (
            <ul className={styles.contact}>
              {hasPhone ? (
                <li>
                  <a href={phoneHref()}>{phoneDisplay()}</a>
                </li>
              ) : null}
              {business.email ? (
                <li>
                  <a href={`mailto:${business.email}`}>{business.email}</a>
                </li>
              ) : null}
              {hasWhatsApp ? (
                <li>
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                    WhatsApp<span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                </li>
              ) : null}
            </ul>
          ) : null}
        </div>

        <nav aria-label="Footer" className={styles.cols}>
          <div>
            <p className={styles.colHead}>Films</p>
            <ul className={styles.links}>
              {products.map((p) => (
                <li key={p.slug}>
                  <Link href={`/films/${p.slug}`}>{p.shortName}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className={styles.colHead}>Spectrum Trading</p>
            <ul className={styles.links}>
              {company.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className={styles.colHead}>Help</p>
            <ul className={styles.links}>
              {help.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className={styles.legal}>
          <p>
            © {year} {business.name}. {trademarkLine} {dealerLine}
          </p>
          <p>{warrantyFootnote}</p>
          <ul className={styles.legalLinks}>
            <li>
              <Link href="/privacy">Privacy</Link>
            </li>
            <li>
              <Link href="/terms">Terms</Link>
            </li>
            <li>
              <Link href="/credits">Photo credits</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
