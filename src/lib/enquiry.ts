import { type FilmId, filmFullName, formatPkr, getFilm, pricingTerms } from '@/data/films'

export type EnquiryType = 'installation' | 'roll'
export type Coverage = 'high-impact' | 'full-vehicle'

export const coverageOptions: ReadonlyArray<{ id: Coverage; label: string; hint: string }> = [
  { id: 'high-impact', label: 'High-impact areas', hint: 'Such as the hood, front bumper and mirrors' },
  { id: 'full-vehicle', label: 'Full vehicle', hint: 'Film across the painted panels of the whole car' },
]

export type QuoteIntent = { type: 'installation'; coverage?: Coverage } | { type: 'roll'; film?: FilmId }

export const QUOTE_INTENT_EVENT = 'spectrum:quote-intent'

/** Ask the enquiry composer to preselect an option and bring itself into view. */
export function requestQuote(intent: QuoteIntent) {
  window.dispatchEvent(new CustomEvent<QuoteIntent>(QUOTE_INTENT_EVENT, { detail: intent }))
}

export interface EnquiryFields {
  type: EnquiryType
  name: string
  city: string
  make: string
  model: string
  year: string
  coverage: Coverage | ''
  film: FilmId | ''
  quantity: string
  notes: string
}

export type FieldName = Exclude<keyof EnquiryFields, 'type'>
export type FieldErrors = Partial<Record<FieldName, string>>

export const emptyEnquiry: EnquiryFields = {
  type: 'installation',
  name: '',
  city: '',
  make: '',
  model: '',
  year: '',
  coverage: '',
  film: '',
  quantity: '1',
  notes: '',
}

const currentYear = new Date().getFullYear()

export function validateEnquiry(f: EnquiryFields): FieldErrors {
  const errors: FieldErrors = {}
  const name = f.name.trim()
  if (!name) errors.name = 'Enter your name.'
  else if (name.length < 2) errors.name = 'Name must be at least 2 characters.'

  if (f.type === 'installation') {
    if (!f.make.trim()) errors.make = 'Enter the vehicle make, for example Toyota.'
    if (!f.model.trim()) errors.model = 'Enter the vehicle model, for example Corolla.'
    const year = f.year.trim()
    if (!year) errors.year = 'Enter the model year.'
    else if (!/^\d{4}$/.test(year) || +year < 1950 || +year > currentYear + 1)
      errors.year = `Enter a year between 1950 and ${currentYear + 1}.`
    if (!f.coverage) errors.coverage = 'Choose the coverage you want quoted.'
  } else {
    if (!f.film) errors.film = 'Choose a film series.'
    const qty = f.quantity.trim()
    if (!qty) errors.quantity = 'Enter how many rolls you need.'
    else if (!/^\d+$/.test(qty) || +qty < 1 || +qty > 50) errors.quantity = 'Enter a whole number of rolls from 1 to 50.'
  }

  if (f.notes.length > 500) errors.notes = 'Keep notes under 500 characters.'
  return errors
}

function line(label: string, value: string) {
  return value.trim() ? `${label}: ${value.trim()}` : ''
}

export function composeMessage(f: EnquiryFields): string {
  const lines: string[] = []
  if (f.type === 'installation') {
    const coverage = coverageOptions.find((c) => c.id === f.coverage)
    const vehicle = [f.year, f.make, f.model].map((v) => v.trim()).filter(Boolean).join(' ')
    lines.push('Hello Spectrum Trading, I would like a quote for PPF installation.', '')
    lines.push(line('Name', f.name), line('City', f.city), line('Vehicle', vehicle))
    lines.push(line('Coverage', coverage ? `${coverage.label} (${coverage.hint.toLowerCase()})` : ''))
  } else {
    const film = getFilm(f.film)
    const qty = Number.parseInt(f.quantity, 10)
    lines.push('Hello Spectrum Trading, I would like to enquire about a 3M™ film roll.', '')
    lines.push(line('Name', f.name), line('City', f.city))
    if (film) {
      lines.push(`Film: ${filmFullName(film)}${film.capSheet ? ', with cap sheet' : ''}, ${film.size}`)
      lines.push(`Listed price: ${formatPkr(film.pricePkr)} per roll`)
    }
    if (qty > 0) lines.push(`Quantity: ${qty} ${qty === 1 ? 'roll' : 'rolls'}`)
    lines.push(`Noted: ${pricingTerms}`)
  }
  lines.push(line('Notes', f.notes))
  return lines.filter((l, i, all) => l !== '' || (i > 0 && all[i - 1] !== '')).join('\n').trim()
}
