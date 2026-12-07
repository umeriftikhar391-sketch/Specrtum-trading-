'use client'

import { type ReactNode, useEffect, useRef } from 'react'

/**
 * One-time on-scroll reveal. Children render visible on the server; only once
 * JS confirms the element is below the fold do we mark it pending, so content
 * never stays hidden if scripts or IntersectionObserver are unavailable.
 */
export function Reveal({ children, kind = 'rise', className }: { children: ReactNode; kind?: 'rise' | 'mask'; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return

    document.documentElement.classList.add('js')
    el.dataset.reveal = 'pending'
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.dataset.reveal = 'shown'
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={className} data-reveal-kind={kind}>
      {children}
    </div>
  )
}
