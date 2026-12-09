/**
 * Film rolls sold by Spectrum Trading, with prices from the client catalogue (CAT).
 * Derived from products.ts so roll sizes and names are never written twice.
 */

import { type Roll, products } from './products'

export type FilmId = Roll['id']

export interface Film {
  id: FilmId
  number: string
  range: string
  name: string
  slug: string
  capSheet: boolean
  size: string
  sizeMetric?: string
  pricePkr: number
}

export const films: readonly Film[] = products
  .flatMap((p) =>
    p.rolls.map((roll) => ({
      id: roll.id,
      range: p.family,
      name: `${p.name.replace(/ Gloss$/, '')} ${roll.finish}`,
      slug: p.slug,
      capSheet: roll.capSheet,
      size: roll.size,
      sizeMetric: roll.sizeMetric,
      pricePkr: roll.pricePkr,
    })),
  )
  .map((film, i) => ({ ...film, number: String(i + 1).padStart(2, '0') }))

export const pricingTerms = 'Prices exclude GST. Delivery charges apply. Installation is quoted separately.'

export function formatPkr(value: number): string {
  return `PKR ${value.toLocaleString('en-US')}`
}

export function filmFullName(film: Film): string {
  return `${film.range} ${film.name}`
}

export function getFilm(id: string | null | undefined): Film | undefined {
  return films.find((film) => film.id === id)
}
