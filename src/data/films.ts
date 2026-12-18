/**
 * Paint protection film rolls Spectrum Trading supplies (sizes from the client catalogue).
 * Derived from products.ts so roll sizes and names are never written twice. No prices:
 * roll enquiries are quoted.
 */

import { type Roll, products } from './products'

export type FilmId = Roll['id']

export interface Film {
  id: FilmId
  range: string
  name: string
  slug: string
  capSheet: boolean
  size: string
  sizeMetric?: string
}

export const films: readonly Film[] = products.flatMap((p) =>
  p.rolls.map((roll) => ({
    id: roll.id,
    range: p.family,
    name: `${p.name.replace(/ Gloss$/, '')} ${roll.finish}`,
    slug: p.slug,
    capSheet: roll.capSheet,
    size: roll.size,
    sizeMetric: roll.sizeMetric,
  })),
)

export function filmFullName(film: Film): string {
  return `${film.range} ${film.name}`
}

export function getFilm(id: string | null | undefined): Film | undefined {
  return films.find((film) => film.id === id)
}
