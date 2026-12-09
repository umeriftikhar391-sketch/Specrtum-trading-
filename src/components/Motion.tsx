'use client'

import { usePathname } from 'next/navigation'
import { useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * Site motion, GSAP + ScrollTrigger. Transform and opacity only, so nothing shifts layout.
 * Re-runs on every route change (the layout persists across client navigations).
 * - [data-hero-line]: headline lines rise out of their masks; [data-hero-item]: lead and buttons follow.
 * - [data-hero-media]: settles from a slight zoom, then drifts with a subtle scroll parallax.
 * - [data-reveal]: fades and rises once as it enters the viewport.
 * - [data-count]: counts up to its value once in view (the real value is always in the
 *   accessible text; the animated digits are aria-hidden).
 * - [data-magnetic]: primary buttons lean a few pixels toward a fine pointer.
 * Under prefers-reduced-motion nothing animates: the inline script in layout.tsx never adds
 * .motion, and gsap.matchMedia only runs for no-preference.
 */
export function Motion() {
  const pathname = usePathname()

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const root = document.documentElement
    const mm = gsap.matchMedia()
    const cleanups: Array<() => void> = []

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ease = 'power3.out'

      // Hero entrance. y: 0 overrides the CSS pre-paint translate, which GSAP would read as pixels.
      const lines = gsap.utils.toArray<HTMLElement>('[data-hero-line]')
      const items = gsap.utils.toArray<HTMLElement>('[data-hero-item]')
      const media = document.querySelector<HTMLElement>('[data-hero-media]')
      gsap.set(lines, { y: 0, yPercent: 110 })
      gsap.set(items, { opacity: 0, y: 16 })
      root.classList.add('motion-ready')

      const intro = gsap.timeline({ defaults: { ease } })
      if (media) intro.fromTo(media, { scale: 1.08 }, { scale: 1, duration: 1.4, ease: 'power2.out' }, 0)
      intro
        .to(lines, { yPercent: 0, duration: 0.8, stagger: 0.12 }, 0.1)
        .to(items, { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, clearProps: 'transform' }, 0.45)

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

    return () => {
      window.removeEventListener('load', refresh)
      cleanups.forEach((fn) => fn())
      mm.revert()
    }
  }, [pathname])

  return null
}
