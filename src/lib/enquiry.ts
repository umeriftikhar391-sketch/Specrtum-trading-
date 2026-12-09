import { packages, type PackageId } from '@/data/coverage'
import { type FilmId, filmFullName, formatPkr, getFilm, pricingTerms } from '@/data/films'
import { getProduct, type ProductSlug, products } from '@/data/products'

export type EnquiryType = 'installation' | 'roll'
export type Coverage = PackageId

export const coverageOptions: ReadonlyArray<{ id: Coverage; label: string; hint: string }> = packages.map((p) => ({
  id: p.id,
  label: p.name,
  hint: p.summary,
}))

export const filmPreferenceOptions: ReadonlyArray<{ id: ProductSlug | 'unsure'; label: string }> = [
  ...products.map((p) => ({ id: p.slug, label: `${p.shortName} (${p.warrantyYears}-year warranty)` })),
  { id: 'unsure', label: 'Not sure yet, advise me' },
]

export type QuoteIntent =
  | { type: 'installation'; coverage?: Coverage; filmPreference?: ProductSlug }
  | { type: 'roll'; film?: FilmId }

export const QUOTE_INTENT_EVENT = 'spectrum:quote-intent'

/** Ask the enquiry composer to preselect an option and bring itself into view. */
export function requestQuote(intent: QuoteIntent) {
  window.dispatchEvent(new CustomEvent<QuoteIntent>(QUOTE_INTENT_EVENT, { detail: intent }))
}

/** Query string a quote link carries when it leads to /contact from another page. */
export function quoteHref(intent: QuoteIntent): string {
  const params = new URLSearchParams({ type: intent.type })
  if (intent.type === 'installation') {
    if (intent.coverage) params.set('coverage', intent.coverage)
    if (intent.filmPreference) params.set('film', intent.filmPreference)
  } else if (intent.film) params.set('roll', intent.film)
  return `/contact?${params.toString()}#quote`
}

export interface EnquiryFields {
  type: EnquiryType
  name: string
  phone: string
  email: string
  city: string
  make: string
  model: string
  year: string
  coverage: Coverage | ''
  filmPreference: ProductSlug | 'unsure' | ''
  preferredDate: string
  film: FilmId | ''
  quantity: string
  notes: string
  /** Honeypot: real people never see or fill it. */
  company: string
}

export type FieldName = Exclude<keyof EnquiryFields, 'type' | 'company'>
export type FieldErrors = Partial<Record<FieldName, string>>

export const emptyEnquiry: EnquiryFields = {
  type: 'installation',
  name: '',
  phone: '',
  email: '',
  city: '',
  make: '',
  model: '',
  year: '',
  coverage: '',
  filmPreference: '',
  preferredDate: '',
  film: '',
  quantity: '1',
  notes: '',
  company: '',
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function todayIso(now: Date): string {
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000)
  return local.toISOString().slice(0, 10)
}

export function validateEnquiry(f: EnquiryFields, now: Date = new Date()): FieldErrors {
  const errors: FieldErrors = {}
  const currentYear = now.getFullYear()
  const name = f.name.trim()
  if (!name) errors.name = 'Enter your name.'
  else if (name.length < 2) errors.name = 'Name must be at least 2 characters.'

  const phone = f.phone.replace(/[\s()+-]/g, '')
  if (phone && !/^\d{10,15}$/.test(phone)) errors.phone = 'Enter a phone number of 10 to 15 digits, or leave it empty.'

  const email = f.email.trim()
  if (email && !EMAIL.test(email)) errors.email = 'Enter an email address like name@example.com, or leave it empty.'

  if (f.type === 'installation') {
    if (!f.make.trim()) errors.make = 'Enter the vehicle make, for example Toyota.'
    if (!f.model.trim()) errors.model = 'Enter the vehicle model, for example Corolla.'
    const year = f.year.trim()
    if (!year) errors.year = 'Enter the model year.'
    else if (!/^\d{4}$/.test(year) || +year < 1950 || +year > currentYear + 1)
      errors.year = `Enter a year between 1950 and ${currentYear + 1}.`
    if (!f.coverage) errors.coverage = 'Choose the coverage you want quoted.'
    if (f.preferredDate && f.preferredDate < todayIso(now)) errors.preferredDate = 'Choose today or a later date.'
  } else {
    if (!f.film) errors.film = 'Choose a film series.'
    const qty = f.quantity.trim()
    if (!qty) errors.quantity = 'Enter how many rolls you need.'
    else if (!/^\d+$/.test(qty) || +qty < 1 || +qty > 50) errors.quantity = 'Enter a whole number of rolls from 1 to 50.'
  }

  if (f.notes.length > 500) errors.notes = 'Keep notes under 500 characters.'
  return errors
}

/** True when the hidden honeypot field was filled, which only bots do. */
export function isSpam(f: EnquiryFields): boolean {
  return f.company.trim() !== ''
}

function line(label: string, value: string) {
  return value.trim() ? `${label}: ${value.trim()}` : ''
}

export function composeMessage(f: EnquiryFields): string {
  const lines: string[] = []
  if (f.type === 'installation') {
    const coverage = coverageOptions.find((c) => c.id === f.coverage)
    const preference =
      f.filmPreference === 'unsure'
        ? 'Not sure yet, please advise'
        : f.filmPreference
          ? (getProduct(f.filmPreference)?.shortName ?? '')
          : ''
    const vehicle = [f.year, f.make, f.model].map((v) => v.trim()).filter(Boolean).join(' ')
    lines.push('Hello Spectrum Trading, I would like a quote for PPF installation.', '')
    lines.push(line('Name', f.name), line('Phone', f.phone), line('Email', f.email), line('City', f.city))
    lines.push(line('Vehicle', vehicle), line('Coverage', coverage ? coverage.label : ''), line('Film', preference))
    lines.push(line('Preferred date', f.preferredDate))
  } else {
    const film = getFilm(f.film)
    const qty = Number.parseInt(f.quantity, 10)
    lines.push('Hello Spectrum Trading, I would like to enquire about a 3M™ film roll.', '')
    lines.push(line('Name', f.name), line('Phone', f.phone), line('Email', f.email), line('City', f.city))
    if (film) {
      lines.push(`Film: ${filmFullName(film)}${film.capSheet ? ', with cap sheet' : ''}, ${film.size}`)
      lines.push(`Listed price: ${formatPkr(film.pricePkr)} per roll`)
    }
    if (qty > 0) lines.push(`Quantity: ${qty} ${qty === 1 ? 'roll' : 'rolls'}`)
    lines.push(`Noted: ${pricingTerms}`)
  }
  lines.push(line('Notes', f.notes))
  // Keep the one blank line after the greeting; drop the empty lines of skipped fields.
  const [greeting, , ...body] = lines
  return [greeting, '', ...body.filter((l) => l !== '')].join('\n').trim()
}
