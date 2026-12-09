/**
 * 3M™ / Scotchgard™ film lines, from the 3M documents supplied by the client.
 * Every value cites its source; nothing here is estimated. Spec values are
 * "typical values, not for specification purposes" (3M product bulletins).
 *
 * Sources
 *  - B100: Product Bulletin PPF Series 100 Gloss (EN-WE, Feb 2022)
 *  - B200: Product Bulletin PPF Pro Series 200 Gloss (EN-WE, Feb 2022)
 *  - BR50: 3M PPF Series 50 Gloss brochure (3M India, 2024)
 *  - BR100: 3M PPF Series 100 Gloss brochure (2024)
 *  - BR200: Scotchgard PPF Pro Series 200 brochure (2023)
 *  - SELL: 3M PPF solutions for dealers sell sheet (2024)
 *  - WAR: 3M PPF / Protection Wrap Film warranty information (EMEA)
 *  - CAT: Spectrum Trading product catalogue (roll prices and sizes)
 */

import type { MediaKey } from './media'

export type ProductSlug = 'series-50' | 'series-100' | 'series-150' | 'pro-series-200' | 'protection-wrap'

export interface SpecRow {
  label: string
  value: string
}

export interface Roll {
  /** Stable id used by the quote form and existing links. */
  id: 'series-50' | 'series-100' | 'pro-series-200'
  finish: 'Gloss'
  size: string
  sizeMetric?: string
  capSheet: boolean
  pricePkr: number
}

export interface Product {
  slug: ProductSlug
  /** Trademark family as 3M writes it. */
  family: string
  name: string
  shortName: string
  tier: string
  /** Our own one-line positioning, not 3M's slogan. */
  summary: string
  finishes: ReadonlyArray<'Gloss' | 'Matte'>
  warrantyYears: number
  /** Note shown beside the warranty when the source needs a caveat. */
  warrantyNote?: string
  thickness?: string
  benefits: readonly string[]
  /** Physical properties table, only where 3M publishes a bulletin. */
  specs?: readonly SpecRow[]
  specsSource?: string
  idealFor: readonly string[]
  rolls: readonly Roll[]
  image: MediaKey
  /** Open questions for the client, listed in CHANGES.md. */
  todo?: readonly string[]
  sources: readonly string[]
}

export const warrantyCovers = ['Yellowing', 'Bubbling', 'Cracking'] as const

export const products: readonly Product[] = [
  {
    slug: 'series-50',
    family: '3M™ Paint Protection Film',
    name: 'Series 50 Gloss',
    shortName: 'Series 50',
    tier: 'Essential',
    summary: 'A clear 185-micron gloss film that guards the panels that take the most hits.',
    finishes: ['Gloss'],
    warrantyYears: 5,
    warrantyNote: 'Warranty term from the 3M India Series 50 brochure.',
    thickness: '185 micron',
    benefits: [
      'Protects paint against chips, scratches, stains and the elements',
      'High-gloss, virtually invisible finish',
      'UV resistance',
      'Self-healing: minor scratches disappear',
    ],
    idealFor: ['High-impact front-end coverage', 'Daily drivers'],
    rolls: [{ id: 'series-50', finish: 'Gloss', size: '60 in × 50 ft', capSheet: true, pricePkr: 250_000 }],
    image: 'headlightOrange',
    todo: ['Confirm the Series 50 warranty term that applies in Pakistan (the EMEA warranty sheet does not list Series 50).'],
    sources: ['BR50', 'CAT'],
  },
  {
    slug: 'series-100',
    family: '3M™ Paint Protection Film',
    name: 'Series 100 Gloss',
    shortName: 'Series 100',
    tier: 'Value',
    summary: 'Strong, proven protection at an approachable price, with a high-gloss finish.',
    finishes: ['Gloss'],
    warrantyYears: 7,
    thickness: '7.5 mil (0.19 mm)',
    benefits: [
      'Protects against stone chips, scratches, bug damage, road tar and fluid stains',
      'Resists harsh UV and outdoor weathering',
      'Self-healing: minor scratches and marks disappear with heat applied to the film',
      'Repositionable adhesive for fewer lift lines and adhesive marks',
      'Good clarity and good stain resistance',
    ],
    specs: [
      { label: 'Material', value: 'Polyurethane, transparent' },
      { label: 'Thickness (product construction)', value: '7.5 mil (0.19 mm)' },
      { label: 'Release liner', value: '2.9 mil (0.075 mm), polyester' },
      { label: 'Cap sheet', value: '2.0 mil (0.05 mm), polyester' },
      { label: 'Adhesive', value: 'Acrylic, pressure-activated, clear' },
      { label: 'Adhesion, 20 min', value: '2.7 lbs/in (4.7 N/cm)' },
      { label: 'Adhesion, 24 h', value: '3.8 lbs/in (6.7 N/cm)' },
      { label: 'Elongation', value: '350%' },
      { label: 'Tensile strength', value: '3200 PSI (22 MPa)' },
      { label: 'Application method', value: 'Wet only' },
      { label: 'Substrate', value: 'OEM painted surfaces' },
      { label: 'Application temperature', value: '60–85°F (16–30°C)' },
      { label: 'Width', value: 'Up to 60 in' },
    ],
    specsSource: '3M Product Bulletin PPF Series 100 Gloss, February 2022; width from the 3M dealer sell sheet.',
    idealFor: ['Full-front packages on a budget', 'Commercial and fleet vehicles'],
    rolls: [
      {
        id: 'series-100',
        finish: 'Gloss',
        size: '60 in × 50 ft',
        sizeMetric: '1.52 m × 15.24 m',
        capSheet: false,
        pricePkr: 360_000,
      },
    ],
    image: 'headlightBronze',
    todo: ['Catalogue lists the Series 100 roll without a cap sheet; the 3M bulletin lists a 2.0 mil cap sheet. Confirm which is right.'],
    sources: ['B100', 'BR100', 'SELL', 'WAR', 'CAT'],
  },
  {
    slug: 'series-150',
    family: '3M™ Paint Protection Film',
    name: 'Series 150 Gloss',
    shortName: 'Series 150',
    tier: 'Performance',
    summary: 'A highly conformable, crystal-clear film for complex curves and a low-maintenance gloss.',
    finishes: ['Gloss'],
    warrantyYears: 10,
    thickness: '7.5 mil',
    benefits: [
      'Highly flexible and conformable for clean wraps around curves and edges',
      'Crystal clear',
      'High stain resistance for a low-maintenance gloss finish',
    ],
    idealFor: ['Full-body installs', 'Vehicles with deep curves and sharp edges'],
    rolls: [],
    image: 'garageLights',
    todo: ['Series 150 roll price and size (not in the catalogue).'],
    sources: ['SELL', 'WAR'],
  },
  {
    slug: 'pro-series-200',
    family: 'Scotchgard™ Paint Protection Film',
    name: 'Pro Series 200',
    shortName: 'Pro Series 200',
    tier: 'Flagship',
    summary: 'The most protective film in the range: thicker, hydrophobic, and offered in gloss or matte.',
    finishes: ['Gloss', 'Matte'],
    warrantyYears: 10,
    thickness: '7.9 mil (0.20 mm)',
    benefits: [
      'Exceptional stain resistance with a hydrophobic top surface that sheds water and dirt',
      'High gloss, excellent clarity and low orange peel, or a matte finish',
      'Protects against stone chips, scratches, bugs, road tar, fluid stains and UV',
      'Self-healing: minor scratches and marks disappear with heat applied to the film',
      'Repositionable adhesive for fewer lift lines and adhesive marks',
    ],
    specs: [
      { label: 'Material', value: 'Polyurethane, transparent' },
      { label: 'Thickness (film with adhesive)', value: '7.9 mil (0.20 mm)' },
      { label: 'Liner', value: '3.0 mil (0.08 mm), polyester' },
      { label: 'Cap sheet', value: '1.0 mil (0.025 mm), polyester' },
      { label: 'Adhesive', value: 'Acrylic, pressure-activated, clear' },
      { label: 'Adhesion, 20 min', value: '3.8 lbs/in (6.6 N/cm)' },
      { label: 'Adhesion, 24 h', value: '4.5 lbs/in (7.9 N/cm)' },
      { label: 'Elongation', value: '290%' },
      { label: 'Tensile strength', value: '1600 PSI (11 MPa)' },
      { label: 'Application method', value: 'Wet only' },
      { label: 'Substrate', value: 'OEM paint' },
      { label: 'Application temperature', value: '60–85°F (16–30°C)' },
      { label: 'Width', value: 'Up to 72 in' },
    ],
    specsSource:
      '3M Product Bulletin PPF Pro Series 200 Gloss, February 2022 (gloss film); width from the 3M dealer sell sheet. No matte bulletin was supplied.',
    idealFor: ['Owners who want the longest warranty and easiest care', 'Matte-finish vehicles, or a matte look on gloss paint'],
    rolls: [{ id: 'pro-series-200', finish: 'Gloss', size: '60 in × 50 ft', capSheet: true, pricePkr: 473_000 }],
    image: 'studioSilhouette',
    todo: ['Pro Series 200 Matte roll price and size (only the gloss roll is in the catalogue).'],
    sources: ['B200', 'BR200', 'SELL', 'WAR', 'CAT'],
  },
  {
    slug: 'protection-wrap',
    family: '3M™ Protection Wrap Film',
    name: 'Protection Wrap Film Series',
    shortName: 'Protection Wrap',
    tier: 'Wrap',
    summary: 'Protective wrap film, covered by a 10-year warranty backed by 3M.',
    finishes: ['Gloss'],
    warrantyYears: 10,
    benefits: ['Warranted against yellowing, bubbling and cracking for 10 years'],
    idealFor: ['Ask us whether wrap film suits your vehicle'],
    rolls: [],
    image: 'tealCoupe',
    todo: ['Protection Wrap Film: finishes, specifications, price. The supplied PDFs only state its warranty.'],
    sources: ['WAR'],
  },
]

/** The four paint protection films compared side by side (wrap film has no published specs here). */
export const comparison = {
  columns: ['series-50', 'series-100', 'series-150', 'pro-series-200'] as const satisfies readonly ProductSlug[],
  recommended: 'pro-series-200' as ProductSlug,
  rows: [
    { label: 'Tier', values: ['Essential', 'Value', 'Performance', 'Flagship'] },
    { label: 'Thickness', values: ['185 micron', '7.5 mil', '7.5 mil', '7.9 mil'] },
    { label: 'Finish', values: ['Gloss', 'Gloss', 'Gloss', 'Gloss or matte'] },
    { label: 'Clarity', values: ['Virtually invisible', 'Good', 'Crystal clear', 'Crystal clear'] },
    { label: 'Stain resistance', values: ['Protects against stains', 'Good', 'High', 'Exceptional'] },
    { label: 'Hydrophobic top surface', values: ['—', '—', '—', 'Yes'] },
    { label: 'Self-healing', values: ['Yes', 'Yes, with heat', '—', 'Yes, with heat'] },
    { label: 'Width', values: ['60 in roll', 'Up to 60 in', 'Up to 60 in', 'Up to 72 in'] },
    { label: 'Warranty backed by 3M*', values: ['5 years', '7 years', '10 years', '10 years'] },
  ],
  note: '“—” means the supplied 3M documents do not state it.',
} as const

export const specNote = 'Typical values, not for specification purposes (3M product bulletins).'

/** Applies to every film (B100, B200). */
export const allFilms = {
  patterns:
    'Approved for the 3M™ Pattern and Solutions Center: thousands of quality-tested cut patterns for faster installs with less waste.',
  use: 'Recommended for personal and commercial fleet vehicles.',
}

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}
