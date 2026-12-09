import type { Metadata } from 'next'
import { pageMeta } from '@/lib/meta'
import Link from 'next/link'
import { LegalPage } from '@/components/sections/LegalPage'
import { trademarkLine } from '@/config/business'

export const metadata: Metadata = pageMeta({
  title: 'Terms of Use',
  description:
    'Terms for using the Spectrum Trading website, prices shown, warranty and trademarks.',
  path: '/terms',
})

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" path="/terms">
      <h2>Prices</h2>
      <p>
        Prices shown are for film rolls only and are per roll. They exclude GST, and delivery charges apply.
        Installation is quoted separately for each vehicle. Prices may change; your quote confirms the price.
      </p>
      <h2>Warranty</h2>
      <p>
        Films carry a warranty backed by 3M. Terms and conditions apply; see the <Link href="/warranty" className="link">Warranty page</Link>.
      </p>
      <h2>Specifications</h2>
      <p>Specifications shown are typical values from 3M product bulletins, not for specification purposes.</p>
      <h2>Photography</h2>
      <p>Photos marked illustrative are stock images and do not show our own installations.</p>
      <h2>Trademarks</h2>
      <p>{trademarkLine} Spectrum Trading is an independent business and a 3M™ Authorized Dealer; it is not 3M.</p>
    </LegalPage>
  )
}
