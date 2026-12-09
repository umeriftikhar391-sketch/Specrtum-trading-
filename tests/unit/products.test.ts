import { describe, expect, it } from 'vitest'
import { films } from '@/data/films'
import { comparison, getProduct, products } from '@/data/products'

describe('product data (checked against the 3M PDFs)', () => {
  it('keeps warranty terms from the 3M documents', () => {
    expect(Object.fromEntries(products.map((p) => [p.slug, p.warrantyYears]))).toEqual({
      'series-50': 5,
      'series-100': 7,
      'series-150': 10,
      'pro-series-200': 10,
      'protection-wrap': 10,
    })
  })

  it('keeps bulletin thickness values', () => {
    expect(getProduct('series-100')?.thickness).toBe('7.5 mil (0.19 mm)')
    expect(getProduct('pro-series-200')?.thickness).toBe('7.9 mil (0.20 mm)')
  })

  it('keeps the three catalogue rolls and prices unchanged', () => {
    expect(films.map((f) => [f.id, f.name, f.pricePkr])).toEqual([
      ['series-50', 'Series 50 Gloss', 250_000],
      ['series-100', 'Series 100 Gloss', 360_000],
      ['pro-series-200', 'Pro Series 200 Gloss', 473_000],
    ])
  })

  it('has one comparison value per column in every row', () => {
    for (const row of comparison.rows) expect(row.values).toHaveLength(comparison.columns.length)
  })
})
