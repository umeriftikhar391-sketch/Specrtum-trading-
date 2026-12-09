'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

type Gsap = typeof import('gsap').gsap
type ST = typeof import('gsap/ScrollTrigger').ScrollTrigger

/**
 * Site motion, GSAP + ScrollTrigger. Transform and opacity only, so nothing shifts layout.
 * GSAP is imported lazily, after first paint, so it never delays the largest paint.
 * Re-runs on every route change (the layout persists across client navigations).
 * - Hero headline, items and photo zoom: pure CSS (Hero/PageHero modules), gated by .motion.
 * - [data-hero-media]: subtle scroll parallax.
 * - [data-reveal]: fades and rises once as it enters the viewport.
 * - [data-count]: counts up to its value once in view (the real value is always in the
 *   accessible text; the animated digits are aria-hidden).
 * - [data-magnetic]: primary buttons lean a few pixels toward a fine pointer.
 * Under prefers-reduced-motion nothing animates: the inline script in layout.tsx never adds
 * .motion, and gsap.matchMedia only runs for no-preference.
 */
function run(gsap: Gsap, ScrollTrigger: ST): () => void {
  gsap.registerPlugin(ScrollTrigger)
  const root = document.documentElement
  const mm = gsap.matchMedia()
  const cleanups: Array<() => void> = []

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const ease = 'power3.out'

    // Hero entrance and zoom are CSS; GSAP adds only the scroll parallax.
    const media = document.querySelector<HTMLElement>('[data-hero-media]')
    root.classList.add('motion-ready')

    if (media) {
      gsap.to(media, {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: { trigger: media.parentElement, start: 'top top', end: 'bottom top', scrub: true },
      })
    }

    // Scroll reveals. Elements already on screen at load are left alone.
    const reveal = gsap.utils
      .toArray<HTMLElement>('[data-reveal]')
      .filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.92)
    gsap.set(reveal, { opacity: 0, y: 28 })
    ScrollTrigger.batch(reveal, {
      start: 'top 88%',
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, { opacity: 1, y: 0, duration: 0.7, ease, stagger: 0.08, clearProps: 'transform' }),
    })

    // Count-ups
    for (const el of gsap.utils.toArray<HTMLElement>('[data-count]')) {
      const target = Number(el.dataset.count)
      if (!Number.isFinite(target)) continue
      const state = { n: 0 }
      el.textContent = '0'
      gsap.to(state, {
        n: target,
        duration: 1.4,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        onUpdate: () => {
          el.textContent = String(Math.round(state.n))
        },
      })
    }

    // Magnetic primary buttons, fine pointers only
    if (window.matchMedia('(pointer: fine)').matches) {
      for (const el of gsap.utils.toArray<HTMLElement>('[data-magnetic]')) {
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect()
          gsap.to(el, {
            x: (e.clientX - r.left - r.width / 2) * 0.18,
            y: (e.clientY - r.top - r.height / 2) * 0.3,
            duration: 0.4,
            ease,
          })
        }
        const leave = () => gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' })
        el.addEventListener('pointermove', move)
        el.addEventListener('pointerleave', leave)
        cleanups.push(() => {
          el.removeEventListener('pointermove', move)
          el.removeEventListener('pointerleave', leave)
        })
      }
    }
  })


  // Fonts and images can change section heights after load.
  const refresh = () => ScrollTrigger.refresh()
  window.addEventListener('load', refresh)
  refresh()

  return () => {
    window.removeEventListener('load', refresh)
    cleanups.forEach((fn) => fn())
    mm.revert()
  }
}

export function Motion() {
  const pathname = usePathname()

  useEffect(() => {
    let cancelled = false
    let cleanup = () => {}
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (!cancelled) cleanup = run(gsap, ScrollTrigger)
    })
    return () => {
      cancelled = true
      cleanup()
    }
  }, [pathname])

  return null
}
