/** Source: Spectrum Trading product catalogue — Paint Protection Films, 3M™ Gloss Collection. */

export type FilmId = 'series-50' | 'series-100' | 'pro-series-200'

export interface Film {
  id: FilmId
  number: string
  range: string
  name: string
  capSheet: boolean
  size: string
  sizeMetric?: string
  pricePkr: number
}

export const films: readonly Film[] = [
  {
    id: 'series-50',
    number: '01',
    range: '3M™ Paint Protection Film',
    name: 'Series 50 Gloss',
    capSheet: true,
    size: '60 in × 50 ft',
    pricePkr: 250_000,
  },
  {
    id: 'series-100',
    number: '02',
    range: '3M™ Paint Protection Film',
    name: 'Series 100 Gloss',
    capSheet: false,
    size: '60 in × 50 ft',
    sizeMetric: '1.52 m × 15.24 m',
    pricePkr: 360_000,
  },
  {
    id: 'pro-series-200',
    number: '03',
    range: '3M™ Scotchgard™ Paint Protection Film',
    name: 'Pro Series 200 Gloss',
    capSheet: true,
    size: '60 in × 50 ft',
    pricePkr: 473_000,
  },
]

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
