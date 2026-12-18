import { describe, expect, it } from 'vitest'
import { composeMessage, emptyEnquiry, isSpam, quoteHref, validateEnquiry, type EnquiryFields } from '@/lib/enquiry'

const now = new Date('2026-12-09T10:00:00')
const install = (over: Partial<EnquiryFields> = {}): EnquiryFields => ({
  ...emptyEnquiry,
  name: 'Ali Raza',
  make: 'Toyota',
  model: 'Corolla',
  year: '2023',
  coverage: 'full-front',
  ...over,
})

describe('validateEnquiry', () => {
  it('accepts a complete installation enquiry', () => {
    expect(validateEnquiry(install(), now)).toEqual({})
  })

  it('requires name, vehicle and coverage for installation', () => {
    const errors = validateEnquiry({ ...emptyEnquiry }, now)
    expect(Object.keys(errors).sort()).toEqual(['coverage', 'make', 'model', 'name', 'year'])
  })

  it('rejects a year outside 1950 to next year', () => {
    expect(validateEnquiry(install({ year: '1949' }), now).year).toMatch(/1950 and 2027/)
    expect(validateEnquiry(install({ year: '2028' }), now).year).toBeDefined()
  })

  it('treats phone and email as optional but checks them when given', () => {
    expect(validateEnquiry(install({ phone: '0300 123', email: 'nope' }), now)).toEqual({
      phone: expect.any(String),
      email: expect.any(String),
    })
    expect(validateEnquiry(install({ phone: '+92 300 1234567', email: 'a@b.pk' }), now)).toEqual({})
  })

  it('rejects a preferred date in the past', () => {
    expect(validateEnquiry(install({ preferredDate: '2026-12-08' }), now).preferredDate).toBeDefined()
    expect(validateEnquiry(install({ preferredDate: '2026-12-09' }), now).preferredDate).toBeUndefined()
  })

  it('requires a film and a sane quantity for a roll enquiry', () => {
    const roll = { ...emptyEnquiry, type: 'roll' as const, name: 'Ali', quantity: '0' }
    expect(Object.keys(validateEnquiry(roll, now)).sort()).toEqual(['film', 'quantity'])
    expect(validateEnquiry({ ...roll, film: 'series-100', quantity: '3' }, now)).toEqual({})
  })
})

describe('isSpam', () => {
  it('flags only a filled honeypot', () => {
    expect(isSpam(install())).toBe(false)
    expect(isSpam(install({ company: 'ACME' }))).toBe(true)
  })
})

describe('composeMessage', () => {
  it('builds an installation message without blank lines for skipped fields', () => {
    const msg = composeMessage(install({ filmPreference: 'pro-series-200' }))
    expect(msg).toBe(
      [
        'Hello Spectrum Trading, I would like a quote for paint protection film installation.',
        '',
        'Name: Ali Raza',
        'Vehicle: 2023 Toyota Corolla',
        'Film: Scotchgard™ Paint Protection Film Pro Series 200',
        'Coverage: Full front',
      ].join('\n'),
    )
  })

  it('does not ask for PPF coverage on a window film enquiry', () => {
    const wf = install({ coverage: '', filmPreference: 'ceramic-ir' })
    expect(validateEnquiry(wf, now).coverage).toBeUndefined()
    expect(validateEnquiry(install({ coverage: '' }), now).coverage).toBeDefined()
    const msg = composeMessage({ ...wf, coverage: 'full-front' })
    expect(msg).toContain('quote for automotive window film installation')
    expect(msg).not.toContain('Coverage')
  })

  it('asks for a price on a roll enquiry and never states one', () => {
    const msg = composeMessage({ ...emptyEnquiry, type: 'roll', name: 'Ali', film: 'series-100', quantity: '2' })
    expect(msg).toContain('Quantity: 2 rolls')
    expect(msg).toContain('Please send me a price.')
    expect(msg).not.toMatch(/PKR|GST/)
  })
})

describe('quoteHref', () => {
  it('carries the intent to the contact page', () => {
    expect(quoteHref({ type: 'installation', coverage: 'full-body', filmPreference: 'crystalline' })).toBe(
      '/contact?type=installation&coverage=full-body&film=crystalline#quote',
    )
    expect(quoteHref({ type: 'roll', film: 'pro-series-200' })).toBe('/contact?type=roll&roll=pro-series-200#quote')
  })
})
