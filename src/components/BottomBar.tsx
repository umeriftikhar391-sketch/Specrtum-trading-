'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { hasPhone, hasWhatsApp, phoneHref, whatsappLink } from '@/config/business'
import styles from './BottomBar.module.css'

/**
 * Phone-only action bar: Call (once a number is set) and WhatsApp or Get a Quote.
 * Appears after the first screen; hidden while a quote form or the footer is on screen,
 * so it never covers a field or a footer link.
 */
export function BottomBar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [blocked, setBlocked] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const targets = ['quote', 'site-footer']
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    if (!targets.length || !('IntersectionObserver' in window)) return
    const onScreen = new Set<string>()
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) onScreen.add(entry.target.id)
        else onScreen.delete(entry.target.id)
      }
      setBlocked(onScreen.size > 0)
    })
    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])

  const visible = scrolled && !blocked

  return (
    <div className={styles.bar} data-visible={visible} inert={!visible}>
      {hasPhone ? (
        <a href={phoneHref()} className={`btn btn-ghost ${styles.btn}`}>
          Call
        </a>
      ) : null}
      {hasWhatsApp ? (
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={`btn btn-ghost ${styles.btn}`}>
          WhatsApp<span className="visually-hidden"> (opens in a new tab)</span>
        </a>
      ) : null}
      <Link href="/contact#quote" className={`btn btn-primary ${styles.btn}`}>
        Get a Quote
      </Link>
    </div>
  )
}
