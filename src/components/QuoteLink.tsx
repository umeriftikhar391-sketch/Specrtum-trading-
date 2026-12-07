'use client'

import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { type QuoteIntent, requestQuote } from '@/lib/enquiry'

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'onClick'> & {
  intent: QuoteIntent
  children: ReactNode
}

/** A real link to #quote that also preselects the composer when JS is running. */
export function QuoteLink({ intent, children, ...rest }: Props) {
  return (
    <a
      {...rest}
      href="#quote"
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
        event.preventDefault()
        requestQuote(intent)
      }}
    >
      {children}
    </a>
  )
}
