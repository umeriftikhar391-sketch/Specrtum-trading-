import { describe, expect, it } from 'vitest'
import { films } from '@/data/films'
import { media } from '@/data/media'
import {
  categories,
  getProduct,
  ppfComparison,
  products,
  productsIn,
  windowComparison,
} from '@/data/products'

describe('product data (checked against the 3M PDFs)', () => {
  it('keeps warranty terms from the 3M documents', () => {
    expect(Object.fromEntries(products.map((p) => [p.slug, p.warranty ?? null]))).toEqual({
      'series-50': '5-year warranty',
      'series-100': '7-year warranty',
      'pro-series-200': '10-year warranty',
      'protection-wrap': '10-year warranty',
      crystalline: 'Limited lifetime warranty',
      'ceramic-ir': 'Limited lifetime warranty',
      'color-stable-ir': 'Limited lifetime warranty',
      'fx-st': null,
    })
  })

  it('groups products into the four categories the client named', () => {
    expect(categories.map((c) => c.id)).toEqual([
      'paint-protection-film',
      'window-film',
      'car-wrap-film',
      'protection-wrap-film',
    ])
    expect(productsIn('paint-protection-film').map((p) => p.slug)).toEqual(['series-50', 'series-100', 'pro-series-200'])
    expect(productsIn('window-film').map((p) => p.slug)).toEqual(['crystalline', 'ceramic-ir', 'color-stable-ir', 'fx-st'])
    expect(getProduct('series-150')).toBeUndefined()
  })

  it('keeps bulletin thickness values', () => {
    expect(getProduct('series-100')?.thickness).toBe('7.5 mil (0.19 mm)')
    expect(getProduct('pro-series-200')?.thickness).toBe('7.9 mil (0.20 mm)')
  })

  it('publishes no prices anywhere in the product data', () => {
    expect(JSON.stringify({ products, films })).not.toMatch(/PKR|price/i)
    expect(films.map((f) => f.id)).toEqual(['series-50', 'series-100', 'pro-series-200'])
  })

  it('keeps window film data sheet figures', () => {
    const cr = getProduct('crystalline')!.shadeTable!
    expect(cr.shades).toHaveLength(8)
    expect(cr.rows.find((r) => r.label === 'Total solar energy rejected')?.values[0]).toBe('64%')
    const ir = getProduct('ceramic-ir')!.shadeTable!
    expect(ir.rows.find((r) => r.label.startsWith('Infrared rejection'))?.values[0]).toBe('95%')
  })

  it('has one comparison value per column in every row', () => {
    for (const t of [ppfComparison, windowComparison])
      for (const row of t.rows) expect(row.values).toHaveLength(t.columns.length)
  })

  it('every product and category image exists in the media library', () => {
    for (const x of [...products, ...categories]) expect(media).toHaveProperty(x.image)
  })
})
