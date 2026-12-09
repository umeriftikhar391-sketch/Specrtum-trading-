'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { business, hasPhone, phoneDisplay, phoneHref } from '@/config/business'
import { packages } from '@/data/coverage'
import { media } from '@/data/media'
import { products } from '@/data/products'
import { primaryNav } from '@/data/site'
import { Arrow } from './Arrow'
import { Wordmark } from './Wordmark'
import styles from './Header.module.css'

type Mode = 'top' | 'solid' | 'hidden'

function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)
}

export function Header() {
  const pathname = usePathname()
  const [mode, setMode] = useState<Mode>('top')
  const [menuOpen, setMenuOpen] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const megaRef = useRef<HTMLLIElement>(null)
  const megaButtonRef = useRef<HTMLButtonElement>(null)

  // Route change closes menus (state adjusted during render, not in an effect)
  const [shownPath, setShownPath] = useState(pathname)
  if (shownPath !== pathname) {
    setShownPath(pathname)
    setMenuOpen(false)
    setMegaOpen(false)
  }

  // Transparent at the top, solid once scrolled, hidden while scrolling down
  useEffect(() => {
    let last = window.scrollY
    let ticking = false
    const update = () => {
      const y = window.scrollY
      if (y < 24) setMode('top')
      else if (y > last + 4 && y > 240) setMode('hidden')
      else if (y < last - 4) setMode('solid')
      else if (y >= 24) setMode((m) => (m === 'top' ? 'solid' : m))
      last = y
      ticking = false
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Mega menu: Escape and outside clicks close it
  useEffect(() => {
    if (!megaOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false)
        megaButtonRef.current?.focus()
      }
    }
    const onPointer = (e: PointerEvent) => {
      if (!megaRef.current?.contains(e.target as Node)) setMegaOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [megaOpen])

  // Mobile menu: lock scroll, trap focus, Escape closes
  useEffect(() => {
    if (!menuOpen) return
    const panel = panelRef.current
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    // DOM order: the toggle sits before the panel, so it is the first stop and the last panel link the last
    const panelItems = () => Array.from(panel?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? [])
    const focusables = (): HTMLElement[] => [...(toggleRef.current ? [toggleRef.current] : []), ...panelItems()]
    panelItems()[0]?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
        return
      }
      if (e.key !== 'Tab') return
      const items = focusables()
      const first = items[0]
      const lastItem = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        lastItem?.focus()
      } else if (!e.shiftKey && document.activeElement === lastItem) {
        e.preventDefault()
        first?.focus()
      }
    }
    const onResize = () => {
      if (window.matchMedia('(min-width: 75rem)').matches) setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [menuOpen])

  const shown = menuOpen ? 'solid' : megaOpen && mode === 'hidden' ? 'solid' : mode

  return (
    <header className={`${styles.header} on-dark`} data-mode={shown} data-menu={menuOpen}>
      <a href="#main" className={styles.skip}>
        Skip to content
      </a>
      <div className={`container ${styles.bar}`}>
        <Link href="/" className={styles.brand} aria-label={`${business.name}, home`}>
          <Wordmark />
        </Link>

        <nav aria-label="Primary" className={styles.desktopNav}>
          <ul className={styles.links}>
            {primaryNav.map((link) =>
              link.href === '/films' ? (
                <li key={link.href} ref={megaRef} className={styles.megaItem}>
                  <button
                    ref={megaButtonRef}
                    type="button"
                    className={styles.link}
                    aria-expanded={megaOpen}
                    aria-controls="films-menu"
                    data-active={isActive(pathname, '/films')}
                    onClick={() => setMegaOpen((v) => !v)}
                  >
                    Films
                    <svg className={styles.caret} viewBox="0 0 12 12" aria-hidden="true" focusable="false">
                      <path d="m3 4.5 3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </button>
                  <div id="films-menu" className={styles.mega} hidden={!megaOpen}>
                    <div className={`container ${styles.megaInner}`}>
                      <div>
                        <p className={styles.megaHead}>Paint protection films</p>
                        <ul className={styles.megaFilms}>
                          {products.map((p) => (
                            <li key={p.slug}>
                              <Link href={`/films/${p.slug}`} className={styles.megaFilm}>
                                <span className={styles.megaThumb}>
                                  <Image src={media[p.image].src} alt="" width={96} height={64} sizes="96px" />
                                </span>
                                <span>
                                  <span className={styles.megaName}>{p.shortName}</span>
                                  <span className={styles.megaMeta}>
                                    {p.tier} · {p.warrantyYears}-year warranty
                                  </span>
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <Link href="/films" className={`link ${styles.megaAll}`}>
                          Compare all films
                          <Arrow />
                        </Link>
                      </div>
                      <div>
                        <p className={styles.megaHead}>Coverage packages</p>
                        <ul className={styles.megaPackages}>
                          {packages.map((pkg) => (
                            <li key={pkg.id}>
                              <Link href={`/coverage#${pkg.id}`} className={styles.megaPackage}>
                                <span className={styles.megaName}>{pkg.name}</span>
                                <span className={styles.megaMeta}>{pkg.summary}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
              ) : (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={styles.link}
                    data-active={isActive(pathname, link.href)}
                    aria-current={pathname === link.href ? 'page' : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className={styles.actions}>
          {hasPhone ? (
            <a href={phoneHref()} className={styles.phone}>
              {phoneDisplay()}
            </a>
          ) : null}
          <Link href="/contact#quote" className={`btn btn-primary ${styles.cta}`}>
            Get a Quote
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className={styles.toggle}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className="visually-hidden">{menuOpen ? 'Close menu' : 'Open menu'}</span>
            <span className={styles.bars} data-open={menuOpen} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div id="mobile-menu" ref={panelRef} className={styles.panel} hidden={!menuOpen}>
        <nav aria-label="Mobile" className={`container ${styles.panelNav}`}>
          <ul>
            {primaryNav.map((link, i) => (
              <li key={link.href} style={{ '--i': i } as React.CSSProperties}>
                <Link
                  href={link.href}
                  data-active={isActive(pathname, link.href)}
                  aria-current={pathname === link.href ? 'page' : undefined}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className={styles.panelActions}>
            <Link href="/contact#quote" className="btn btn-primary">
              Get a Quote
              <Arrow />
            </Link>
            {hasPhone ? (
              <a href={phoneHref()} className="btn btn-ghost">
                Call {phoneDisplay()}
              </a>
            ) : null}
          </div>
        </nav>
      </div>
    </header>
  )
}
