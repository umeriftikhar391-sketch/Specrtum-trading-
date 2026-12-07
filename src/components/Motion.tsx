'use client'

import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * Page motion, GSAP + ScrollTrigger. Transform and opacity only, so nothing shifts layout.
 * - Hero entrance: headline lines rise out of their masks, then the lead, buttons and price card.
 * - Hero photo: settles from a slight zoom, then drifts with a subtle parallax while scrolling.
 * - [data-reveal] elements fade and rise once as they enter the viewport.
 * Under prefers-reduced-motion nothing animates: the inline script in layout.tsx never adds
 * .motion, and gsap.matchMedia below only runs for no-preference.
 */
export function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const root = document.documentElement
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ease = 'power3.out'

      // Hero entrance. Set the start states inline, then let CSS hand over to GSAP.
      const lines = gsap.utils.toArray<HTMLElement>('[data-hero-line]')
      const items = gsap.utils.toArray<HTMLElement>('[data-hero-item]')
      const media = document.querySelector<HTMLElement>('[data-hero-media]')
      // y: 0 overrides the CSS pre-paint translate, which GSAP would otherwise read as a pixel offset
      gsap.set(lines, { y: 0, yPercent: 110 })
      gsap.set(items, { opacity: 0, y: 16 })
      root.classList.add('motion-ready')

      const intro = gsap.timeline({ defaults: { ease } })
      if (media) intro.fromTo(media, { scale: 1.08 }, { scale: 1, duration: 1.4, ease: 'power2.out' }, 0)
      intro
        .to(lines, { yPercent: 0, duration: 0.8, stagger: 0.12 }, 0.1)
        .to(items, { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, clearProps: 'transform' }, 0.45)

      // Hero photo parallax: the image moves at a fraction of the scroll speed.
      if (media) {
        gsap.to(media, {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: { trigger: '#top', start: 'top top', end: 'bottom top', scrub: true },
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
    })

    // Fonts and images can change section heights after load.
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)

    return () => {
      window.removeEventListener('load', refresh)
      mm.revert()
    }
  }, [])

  return null
}
