import type { Metadata } from 'next'
import { pageMeta } from '@/lib/meta'
import { Quote } from '@/components/Quote'
import s from '@/components/sections/Sections.module.css'
import { PageHero } from '@/components/ui/PageHero'
import { business, hasPhone, hasWhatsApp, phoneDisplay, phoneHref, whatsappLink } from '@/config/business'

export const metadata: Metadata = pageMeta({
  title: 'Contact & Get a PPF Quote',
  description:
    'Request a quote for 3M™ paint protection film installation or a film roll. Share your vehicle, the coverage and film you want, and a preferred date.',
  path: '/contact',
})

export default function ContactPage() {
  const hasAddress = Boolean(business.address.street && business.address.city)
  const anyContact = hasPhone || hasWhatsApp || business.email || hasAddress
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={['Tell us about', 'your car.']}
        lede="Request a quote for installation or a film roll. We reply with a price and a recommended film."
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ]}
      />
      <section className="section section-raised" aria-labelledby="reach-title">
        <div className="container">
          <h2 id="reach-title" className="visually-hidden">
            Ways to reach us
          </h2>
          <div className={s.grid3}>
            {hasPhone ? (
              <div className={s.panel}>
                <p className="eyebrow">Call</p>
                <a href={phoneHref()} className="link">
                  {phoneDisplay()}
                </a>
              </div>
            ) : null}
            {hasWhatsApp ? (
              <div className={s.panel}>
                <p className="eyebrow">WhatsApp</p>
                <a href={whatsappLink()} className="link" target="_blank" rel="noopener noreferrer">
                  Message us on WhatsApp
                </a>
              </div>
            ) : null}
            {business.email ? (
              <div className={s.panel}>
                <p className="eyebrow">Email</p>
                <a href={`mailto:${business.email}`} className="link">
                  {business.email}
                </a>
              </div>
            ) : null}
            {hasAddress ? (
              <div className={s.panel}>
                <p className="eyebrow">Studio</p>
                <address>
                  {business.address.street}, {business.address.city}
                </address>
              </div>
            ) : null}
          </div>
          {anyContact ? null : (
            <p className="lede">Use the form below. Your message is prepared for you to copy and send.</p>
          )}
          {/* TODO: phone, WhatsApp number, email, studio address, map and opening hours are not yet confirmed. */}
        </div>
      </section>
      <Quote />
    </>
  )
}
