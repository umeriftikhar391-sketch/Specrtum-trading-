'use client'

import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { type QuoteIntent, quoteHref, requestQuote } from '@/lib/enquiry'

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'onClick'> & {
  intent: QuoteIntent
  children: ReactNode
}

/**
 * A real link to the quote form that preselects it. When the form is on this page it is
 * filled in place; otherwise the link goes to /contact with the choice in the query string.
 */
export function QuoteLink({ intent, children, ...rest }: Props) {
  return (
    <a
      {...rest}
      href={quoteHref(intent)}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
        if (!document.getElementById('quote')) return
        event.preventDefault()
        requestQuote(intent)
      }}
    >
      {children}
    </a>
  )
}
