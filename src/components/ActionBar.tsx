'use client'

import { useEffect, useState } from 'react'
import { Arrow } from './Arrow'
import styles from './ActionBar.module.css'

/**
 * Phone-only quote bar. Shown once the hero's own button has scrolled away;
 * hidden while the quote form or the footer is on screen, so it never covers
 * a field or a footer link.
 */
export function ActionBar() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const targets = ['top', 'quote', 'site-footer']
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    if (!targets.length || !('IntersectionObserver' in window)) return

    const onScreen = new Set<string>()
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) onScreen.add(entry.target.id)
        else onScreen.delete(entry.target.id)
      }
      setVisible(onScreen.size === 0)
    })
    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className={styles.bar} data-visible={visible} inert={!visible}>
      <a href="#quote" className={`btn btn-primary ${styles.btn}`}>
        Get a PPF Quote
        <Arrow />
      </a>
    </div>
  )
}
