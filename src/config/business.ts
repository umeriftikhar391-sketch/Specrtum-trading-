/**
 * Verified business details only. Anything not confirmed by Spectrum Trading
 * stays empty and the UI hides it — never add placeholder or dummy values.
 * Every empty value below is listed as a TODO in CHANGES.md.
 */

function digitsOnly(value: string | undefined): string {
  return (value ?? '').replace(/\D/g, '')
}

/** International format, digits only (country code first, no "+" or leading 0). */
const whatsappNumber = digitsOnly(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER)
const phone = digitsOnly(process.env.NEXT_PUBLIC_PHONE)

export const business = {
  name: 'Spectrum Trading',
  /** Confirmed by the client on 2026-12-09. Drives the dealer wording in the footer and warranty copy. */
  authorizedDealer: true,
  /** Empty until the client confirms the number. Valid numbers are 10–15 digits. */
  whatsappNumber: whatsappNumber.length >= 10 && whatsappNumber.length <= 15 ? whatsappNumber : '',
  /** TODO: phone for click-to-call (NEXT_PUBLIC_PHONE, international digits). */
  phone: phone.length >= 10 && phone.length <= 15 ? phone : '',
  /** TODO: public email address. */
  email: process.env.NEXT_PUBLIC_EMAIL ?? '',
  /** TODO: studio address, city and opening hours (also needed for LocalBusiness schema). */
  address: {
    street: '',
    city: '',
    region: '',
    postalCode: '',
    country: 'PK',
  },
  /** TODO: opening hours, e.g. [{ days: 'Mon–Sat', opens: '10:00', closes: '19:00' }] */
  hours: [] as ReadonlyArray<{ days: string; opens: string; closes: string }>,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
} as const

export const hasWhatsApp = business.whatsappNumber !== ''
export const hasPhone = business.phone !== ''

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${business.whatsappNumber}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export function phoneHref(): string {
  return `tel:+${business.phone}`
}

/** "+92 300 1234567"-style display, grouping only; no invented formatting rules. */
export function phoneDisplay(): string {
  return business.phone ? `+${business.phone}` : ''
}

export const dealerLine = business.authorizedDealer
  ? `${business.name} is a 3M™ Authorized Dealer.`
  : `${business.name} is an independent film supplier.`

export const trademarkLine = '3M and Scotchgard are trademarks of 3M Company.'
