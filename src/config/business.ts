/**
 * Verified business details only. Anything not confirmed by Spectrum Trading
 * stays empty and the UI hides it — never add placeholder or dummy values.
 */

function digitsOnly(value: string | undefined): string {
  return (value ?? '').replace(/\D/g, '')
}

/** International format, digits only (country code first, no "+" or leading 0). */
const whatsappNumber = digitsOnly(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER)

export const business = {
  name: 'Spectrum Trading',
  /** Empty until the client confirms the number. Valid numbers are 10–15 digits. */
  whatsappNumber: whatsappNumber.length >= 10 && whatsappNumber.length <= 15 ? whatsappNumber : '',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
} as const

export const hasWhatsApp = business.whatsappNumber !== ''

export function whatsappLink(message: string): string {
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`
}
