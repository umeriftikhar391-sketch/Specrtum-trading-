/**
 * 3M™ personal auto products sold and installed by Spectrum Trading, from the 3M documents
 * supplied by the client. Every value cites its source; nothing here is estimated.
 * No prices are published on the site: every product leads to a quote.
 *
 * Sources
 *  - B100: Product Bulletin PPF Series 100 Gloss (EN-WE, Feb 2022)
 *  - B200: Product Bulletin PPF Pro Series 200 Gloss (EN-WE, Feb 2022)
 *  - BR50: 3M PPF Series 50 Gloss brochure (3M India, 2024)
 *  - BR100: 3M PPF Series 100 Gloss brochure (2024)
 *  - BR200: Scotchgard PPF Pro Series 200 brochure (2023)
 *  - SELL: 3M PPF solutions for dealers sell sheet (2024)
 *  - WAR: 3M PPF / Protection Wrap Film warranty information (EMEA)
 *  - CAT: Spectrum Trading product catalogue (roll sizes)
 *  - AWF-CR / AWF-IR / AWF-CS: 3M Automotive Window Film Crystalline, Ceramic IR and
 *    Color Stable brochures (data sheets)
 *  - AWF-ME: 3M Automotive Window Film Middle East core portfolio (client slide)
 *  - CLIENT: statement from Spectrum Trading (dealer scope, colored PPF)
 */

import type { MediaKey } from './media'

export type CategoryId = 'paint-protection-film' | 'window-film' | 'car-wrap-film' | 'protection-wrap-film'

export type ProductSlug =
  | 'series-50'
  | 'series-100'
  | 'pro-series-200'
  | 'protection-wrap'
  | 'crystalline'
  | 'ceramic-ir'
  | 'color-stable-ir'
  | 'fx-st'

export interface SpecRow {
  label: string
  value: string
}

export interface Doc {
  label: string
  href: string
  /** Shown beside the link so people on mobile data know what they are opening. */
  size: string
}

export interface Roll {
  /** Stable id used by the quote form and existing links. */
  id: 'series-50' | 'series-100' | 'pro-series-200'
  finish: 'Gloss'
  size: string
  sizeMetric?: string
  capSheet: boolean
}

/** Per-shade performance table from a 3M window film data sheet. */
export interface ShadeTable {
  shades: readonly string[]
  rows: ReadonlyArray<{ label: string; values: readonly string[] }>
  note: string
}

export interface Product {
  slug: ProductSlug
  category: CategoryId
  /** Trademark family as 3M writes it. */
  family: string
  name: string
  shortName: string
  tier: string
  /** Our own one-line positioning, not 3M's slogan. */
  summary: string
  finishes?: ReadonlyArray<'Gloss' | 'Matte'>
  /** Warranty label as the source states it, e.g. "10-year warranty" or "Limited lifetime warranty". */
  warranty?: string
  thickness?: string
  benefits: readonly string[]
  /** Specification table: physical properties (PPF bulletins) or the portfolio overview (window film). */
  specs?: readonly SpecRow[]
  specsTitle?: string
  specsSource?: string
  shadeTable?: ShadeTable
  idealFor: readonly string[]
  rolls: readonly Roll[]
  docs: readonly Doc[]
  image: MediaKey
  /** Open questions for the client, listed in CHANGES.md. */
  todo?: readonly string[]
  sources: readonly string[]
}

export interface Category {
  id: CategoryId
  name: string
  short: string
  eyebrow: string
  summary: string
  intro: string
  image: MediaKey
  /** Coverage packages apply to film fitted over paint. */
  usesCoverage: boolean
  note?: string
  todo?: readonly string[]
}

export const dealerScope =
  'Spectrum Trading is an Authorized Dealer for 3M™ Personal Auto Products, which include Automotive Window Films, Paint Protection Films, Car Wrap Films and Protection Wrap Films (Colored PPF).'

export const categories: readonly Category[] = [
  {
    id: 'paint-protection-film',
    name: 'Paint Protection Film',
    short: 'PPF',
    eyebrow: '3M™ and Scotchgard™ PPF',
    summary: 'A clear, self-healing layer that guards your paint against chips, scratches, stains and UV.',
    intro:
      'Clear polyurethane film fitted over your painted panels. Choose the film, then how much of the car to cover.',
    image: 'studioSilhouette',
    usesCoverage: true,
  },
  {
    id: 'window-film',
    name: 'Automotive Window Film',
    short: 'Window Film',
    eyebrow: '3M™ Automotive Window Film',
    summary: 'Ceramic and multilayer tint that rejects heat and UV, cuts glare and adds privacy.',
    intro:
      'Four 3M™ window film series, from dyed film to the multilayer Crystalline™ Series. Choose by heat rejection, shade and colour.',
    image: 'windowView',
    usesCoverage: false,
    note: 'Window tint rules vary. Ask us which shades suit your vehicle and local regulations.',
  },
  {
    id: 'car-wrap-film',
    name: 'Car Wrap Film',
    short: 'Wrap Film',
    eyebrow: '3M™ Car Wrap Film',
    summary: 'Change your car’s colour and finish with a wrap fitted over the original paint.',
    intro:
      'Colour-change wrap film fitted over your car’s original paint. Tell us the colour and finish you have in mind and we will quote the wrap.',
    image: 'matteGreenWrap',
    usesCoverage: false,
    todo: ['Car Wrap Film: product ranges, colours and finishes, and data sheets. None were supplied.'],
  },
  {
    id: 'protection-wrap-film',
    name: 'Protection Wrap Film',
    short: 'Colored PPF',
    eyebrow: '3M™ Protection Wrap Film',
    summary: 'Colored paint protection film: a new colour with the protection of PPF.',
    intro:
      'Protection Wrap Film is colored paint protection film. It changes your car’s colour while protecting the paint underneath.',
    image: 'matteGreySuv',
    usesCoverage: true,
  },
]

const SPEC_SHADE_NOTE =
  'Estimated performance of film applied to 6 mm (¼ in), 73% VLT automotive green glass. Data is for reference only (3M data sheet).'

export const products: readonly Product[] = [
  {
    slug: 'series-50',
    category: 'paint-protection-film',
    family: '3M™ Paint Protection Film',
    name: 'Series 50 Gloss',
    shortName: 'Series 50',
    tier: 'Essential',
    summary: 'A clear 185-micron gloss film that guards the panels that take the most hits.',
    finishes: ['Gloss'],
    warranty: '5-year warranty',
    thickness: '185 micron',
    benefits: [
      'Protects paint against chips, scratches, stains and the elements',
      'High-gloss, virtually invisible finish',
      'UV resistance',
      'Self-healing: minor scratches disappear',
    ],
    idealFor: ['High-impact front-end coverage', 'Daily drivers'],
    rolls: [{ id: 'series-50', finish: 'Gloss', size: '60 in × 50 ft', capSheet: true }],
    docs: [{ label: 'Series 50 brochure', href: '/docs/3m-ppf-series-50-brochure.pdf', size: '2.5 MB' }],
    image: 'headlightOrange',
    todo: ['Confirm the Series 50 warranty term that applies in Pakistan (only the 3M India brochure states 5 years).'],
    sources: ['BR50', 'CAT'],
  },
  {
    slug: 'series-100',
    category: 'paint-protection-film',
    family: '3M™ Paint Protection Film',
    name: 'Series 100 Gloss',
    shortName: 'Series 100',
    tier: 'Value',
    summary: 'Strong, proven protection with a high-gloss finish.',
    finishes: ['Gloss'],
    warranty: '7-year warranty',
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
    specsTitle: 'Physical properties',
    specsSource: '3M Product Bulletin PPF Series 100 Gloss, February 2022; width from the 3M dealer sell sheet.',
    idealFor: ['Full-front packages', 'Commercial and fleet vehicles'],
    rolls: [{ id: 'series-100', finish: 'Gloss', size: '60 in × 50 ft', sizeMetric: '1.52 m × 15.24 m', capSheet: false }],
    docs: [
      { label: 'Series 100 product bulletin', href: '/docs/3m-ppf-series-100-product-bulletin.pdf', size: '0.3 MB' },
      { label: 'Series 100 brochure', href: '/docs/3m-ppf-series-100-brochure.pdf', size: '3.8 MB' },
    ],
    image: 'headlightBronze',
    todo: ['Catalogue lists the Series 100 roll without a cap sheet; the 3M bulletin lists a 2.0 mil cap sheet. Confirm which is right.'],
    sources: ['B100', 'BR100', 'SELL', 'WAR', 'CAT'],
  },
  {
    slug: 'pro-series-200',
    category: 'paint-protection-film',
    family: 'Scotchgard™ Paint Protection Film',
    name: 'Pro Series 200',
    shortName: 'Pro Series 200',
    tier: 'Flagship',
    summary: 'The flagship of the range: thicker, hydrophobic, and offered in gloss or matte.',
    finishes: ['Gloss', 'Matte'],
    warranty: '10-year warranty',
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
    specsTitle: 'Physical properties',
    specsSource:
      '3M Product Bulletin PPF Pro Series 200 Gloss, February 2022 (gloss film); width from the 3M dealer sell sheet. No matte bulletin was supplied.',
    idealFor: ['Owners who want a 10-year warranty and the easiest care', 'Matte-finish vehicles, or a matte look on gloss paint'],
    rolls: [{ id: 'pro-series-200', finish: 'Gloss', size: '60 in × 50 ft', capSheet: true }],
    docs: [
      {
        label: 'Pro Series 200 product bulletin',
        href: '/docs/scotchgard-ppf-pro-series-200-product-bulletin.pdf',
        size: '0.2 MB',
      },
      { label: 'Pro Series 200 brochure', href: '/docs/scotchgard-ppf-pro-series-200-brochure.pdf', size: '9 MB' },
    ],
    image: 'studioSilhouette',
    sources: ['B200', 'BR200', 'SELL', 'WAR', 'CAT'],
  },
  {
    slug: 'protection-wrap',
    category: 'protection-wrap-film',
    family: '3M™ Protection Wrap Film',
    name: 'Protection Wrap Film Series',
    shortName: 'Protection Wrap',
    tier: 'Colored PPF',
    summary: 'Colored paint protection film: a new colour for your car, with a 10-year warranty backed by 3M.',
    warranty: '10-year warranty',
    benefits: [
      'Changes your car’s colour while protecting the paint underneath',
      'Warranted against yellowing, bubbling and cracking for 10 years',
    ],
    idealFor: ['A colour change that also protects the paint', 'Ask us about the colours available'],
    rolls: [],
    docs: [
      {
        label: 'Warranty information (PPF and Protection Wrap Film)',
        href: '/docs/3m-ppf-protection-wrap-warranty-information.pdf',
        size: '0.3 MB',
      },
    ],
    image: 'tealCoupe',
    todo: ['Protection Wrap Film: colours, finishes and specifications. The supplied PDFs only state its warranty.'],
    sources: ['WAR', 'CLIENT'],
  },
  {
    slug: 'crystalline',
    category: 'window-film',
    family: '3M™ Automotive Window Film',
    name: 'Crystalline™ Series',
    shortName: 'Crystalline',
    tier: 'Flagship',
    summary:
      'Multilayer optical film with ceramic nano-technology: rejects more heat than many darker films without changing your car’s look.',
    warranty: 'Limited lifetime warranty',
    benefits: [
      '200 layers of nano-technology film, combined with ceramic nano-technology',
      'Rejects up to 64% of total solar energy',
      'Blocks 99% or more of UVA and UVB radiation; awarded the Skin Cancer Foundation’s Seal of Recommendation',
      'Reduces glare from sunlight by up to 81%',
      'Non-metallized: no interference with mobile devices, GPS or satellite radio',
    ],
    specs: [
      { label: 'Technology', value: 'Multilayer optical film / ceramic hybrid with heat reflecting' },
      { label: 'Shades (VLT)', value: '15, 30, 35, 40, 50, 60, 70, 80%' },
      { label: 'Total solar energy rejected, clear glass', value: '36–62%' },
      { label: 'Total solar energy rejected, Auto 75 glass', value: '45–64%' },
      { label: 'Infrared energy rejection, clear glass', value: '48–70%' },
      { label: 'Film colour', value: 'Clear to deep black, gray' },
    ],
    specsTitle: 'At a glance',
    specsSource: '3M™ Automotive Window Film Middle East core portfolio.',
    shadeTable: {
      shades: ['CR BLK 15', 'CR BLK 30', 'CR BLK 35', 'CR BLK 40', 'CR BLK 50', 'CR BLK 60', 'CR BLK 70', 'CR BLK 80'],
      rows: [
        { label: 'Total solar energy rejected', values: ['64%', '61%', '60%', '58%', '56%', '54%', '51%', '45%'] },
        { label: 'Infrared energy rejection', values: ['66%', '68%', '67%', '67%', '68%', '67%', '65%', '59%'] },
        { label: 'Visible light transmitted', values: ['14%', '29%', '33%', '41%', '48%', '57%', '64%', '72%'] },
        { label: 'UV rejection', values: ['99.9%', '99.9%', '99.9%', '99.9%', '99.9%', '99.9%', '99.9%', '99.9%'] },
        { label: 'Glare reduction', values: ['81%', '61%', '55%', '44%', '34%', '22%', '13%', '2%'] },
        { label: 'Infrared rejection (900–1,000 nm)', values: ['98%', '98%', '98%', '98%', '98%', '97%', '97%', '95%'] },
      ],
      note: SPEC_SHADE_NOTE,
    },
    idealFor: ['The coolest cabin without a dark look', 'Keeping the car’s original appearance'],
    rolls: [],
    docs: [{ label: 'Crystalline™ Series data sheet', href: '/docs/3m-window-film-crystalline-data-sheet.pdf', size: '0.9 MB' }],
    image: 'blackCoupeSide',
    todo: ['Confirm the limited lifetime warranty applies in Pakistan (stated in the 3M brochures).'],
    sources: ['AWF-CR', 'AWF-ME'],
  },
  {
    slug: 'ceramic-ir',
    category: 'window-film',
    family: '3M™ Automotive Window Film',
    name: 'Ceramic IR Series',
    shortName: 'Ceramic IR',
    tier: 'Performance',
    summary: 'Absorptive nano-ceramic film for strong infrared heat rejection, in a cool neutral shade.',
    warranty: 'Limited lifetime warranty',
    benefits: [
      'Rejects up to 66% of total solar energy and up to 95% of infrared',
      'Rejects up to 99.9% of UV light',
      'Reduces glare by up to 93%, with low reflectivity and no mirror look',
      'Metal-free: no interference with electronics, GPS, satellite radio or mobile devices, including 5G',
      'Blocks up to 95% of visible light for privacy',
    ],
    specs: [
      { label: 'Technology', value: 'Ceramic IR nanoparticles' },
      { label: 'Shades (VLT)', value: '5, 15, 25, 30, 35, 50, 70%' },
      { label: 'Total solar energy rejected, clear glass', value: '41–63%' },
      { label: 'Total solar energy rejected, Auto 75 glass', value: '51–66%' },
      { label: 'Infrared energy rejection, clear glass', value: '58–63%' },
      { label: 'Film colour', value: 'Bluish black' },
    ],
    specsTitle: 'At a glance',
    specsSource: '3M™ Automotive Window Film Middle East core portfolio.',
    shadeTable: {
      shades: ['IR 5', 'IR 15', 'IR 25', 'IR 30', 'IR 35', 'IR 50', 'IR 70'],
      rows: [
        { label: 'Total solar energy rejected', values: ['66%', '63%', '61%', '60%', '58%', '54%', '51%'] },
        { label: 'Infrared rejection (900–1,000 nm)', values: ['95%', '90%', '90%', '88%', '85%', '83%', '78%'] },
        { label: 'Visible light transmitted', values: ['5%', '16%', '25%', '30%', '37%', '50%', '64%'] },
        { label: 'UV rejection', values: ['99.9%', '99.9%', '99.9%', '99.9%', '99.8%', '99.8%', '99.6%'] },
        { label: 'Glare reduction', values: ['93%', '78%', '65%', '59%', '49%', '32%', '12%'] },
        { label: 'Infrared energy rejection', values: ['67%', '67%', '67%', '67%', '67%', '66%', '66%'] },
      ],
      note: SPEC_SHADE_NOTE,
    },
    idealFor: ['Strong heat rejection in a hot climate', 'Drivers who rely on phones, GPS and 5G'],
    rolls: [],
    docs: [{ label: 'Ceramic IR Series data sheet', href: '/docs/3m-window-film-ceramic-ir-data-sheet.pdf', size: '9.3 MB' }],
    image: 'windowView',
    todo: ['Confirm the limited lifetime warranty applies in Pakistan (stated in the 3M brochures).'],
    sources: ['AWF-IR', 'AWF-ME'],
  },
  {
    slug: 'color-stable-ir',
    category: 'window-film',
    family: '3M™ Automotive Window Film',
    name: 'Color Stable Series',
    shortName: 'Color Stable IR',
    tier: 'Style',
    summary: 'Ceramic-infused film with a deep, factory-glass look that won’t fade to purple.',
    warranty: 'Limited lifetime warranty',
    benefits: [
      'Rejects up to 64% of total solar energy',
      'Rejects up to 99% of UV light',
      'Nano-ceramic technology for a deep, rich shade that won’t fade to purple',
      'Non-metallized: no interference with mobile devices, GPS or satellite radio',
      'Blocks up to 93% of visible light for privacy',
    ],
    specs: [
      { label: 'Technology', value: 'Patented infused dye technology with IR-rejecting ceramic nano-technology' },
      { label: 'Shades (VLT)', value: '5, 15, 25, 30, 35, 50, 70%' },
      { label: 'Total solar energy rejected, clear glass', value: '36–56%' },
      { label: 'Total solar energy rejected, Auto 75 glass', value: '50–64%' },
      { label: 'Infrared energy rejection, clear glass', value: '45–49%' },
      { label: 'Film colour', value: 'Charcoal' },
    ],
    specsTitle: 'At a glance',
    specsSource: '3M™ Automotive Window Film Middle East core portfolio.',
    shadeTable: {
      shades: ['CS IR 5', 'CS IR 15', 'CS IR 25', 'CS IR 30', 'CS IR 35', 'CS IR 50', 'CS IR 70'],
      rows: [
        { label: 'Total solar energy rejected', values: ['64%', '63%', '60%', '58%', '57%', '54%', '50%'] },
        { label: 'Infrared energy rejection', values: ['64%', '64%', '63%', '62%', '62%', '62%', '62%'] },
        { label: 'Visible light transmitted', values: ['7%', '14%', '22%', '28%', '32%', '46%', '58%'] },
        { label: 'UV rejection', values: ['99.9%', '99.8%', '99.8%', '99.8%', '99.7%', '99.7%', '99.7%'] },
        { label: 'Glare reduction', values: ['91%', '81%', '70%', '62%', '57%', '37%', '21%'] },
        { label: 'Infrared rejection (900–1,000 nm)', values: ['40%', '40%', '40%', '32%', '32%', '32%', '32%'] },
      ],
      note: SPEC_SHADE_NOTE,
    },
    idealFor: ['A rich, factory-tinted look', 'Privacy for passengers and valuables'],
    rolls: [],
    docs: [{ label: 'Color Stable Series data sheet', href: '/docs/3m-window-film-color-stable-data-sheet.pdf', size: '1 MB' }],
    image: 'rainWindow',
    todo: ['Confirm the limited lifetime warranty applies in Pakistan (stated in the 3M brochures).'],
    sources: ['AWF-CS', 'AWF-ME'],
  },
  {
    slug: 'fx-st',
    category: 'window-film',
    family: '3M™ Automotive Window Film',
    name: 'FX-ST Series',
    shortName: 'FX-ST',
    tier: 'Essential',
    summary: 'The entry point to 3M™ window film: dyed film in black with a blue undertone.',
    benefits: [
      'Dyed film technology',
      'Rejects 31–46% of total solar energy on clear glass, and 46–61% on Auto 75 glass',
      'Shades from 5% to 70% visible light transmission',
    ],
    specs: [
      { label: 'Technology', value: 'Dyed film technology' },
      { label: 'Shades (VLT)', value: '5, 20, 35, 50, 70%' },
      { label: 'Total solar energy rejected, clear glass', value: '31–46%' },
      { label: 'Total solar energy rejected, Auto 75 glass', value: '46–61%' },
      { label: 'Infrared energy rejection, clear glass', value: '25%' },
      { label: 'Film colour', value: 'Black with blue undertone' },
    ],
    specsTitle: 'At a glance',
    specsSource: '3M™ Automotive Window Film Middle East core portfolio.',
    idealFor: ['Tint and privacy on a budget'],
    rolls: [],
    docs: [],
    image: 'doorWindow',
    todo: [
      'FX-ST: the portfolio lists FX-ST, but the brochure supplied is for FX-PM. Confirm which series you sell, and send the FX-ST data sheet and warranty.',
    ],
    sources: ['AWF-ME'],
  },
]

export interface Comparison {
  title: string
  columns: readonly ProductSlug[]
  recommended: ProductSlug
  rows: ReadonlyArray<{ label: string; values: readonly string[] }>
  note: string
}

/** The three paint protection films side by side. */
export const ppfComparison: Comparison = {
  title: 'Paint protection films compared',
  columns: ['series-50', 'series-100', 'pro-series-200'],
  recommended: 'pro-series-200',
  rows: [
    { label: 'Tier', values: ['Essential', 'Value', 'Flagship'] },
    { label: 'Thickness', values: ['185 micron', '7.5 mil', '7.9 mil'] },
    { label: 'Finish', values: ['Gloss', 'Gloss', 'Gloss or matte'] },
    { label: 'Clarity', values: ['Virtually invisible', 'Good', 'Crystal clear'] },
    { label: 'Stain resistance', values: ['Protects against stains', 'Good', 'Exceptional'] },
    { label: 'Hydrophobic top surface', values: ['—', '—', 'Yes'] },
    { label: 'Self-healing', values: ['Yes', 'Yes, with heat', 'Yes, with heat'] },
    { label: 'Width', values: ['60 in roll', 'Up to 60 in', 'Up to 72 in'] },
    { label: 'Warranty backed by 3M*', values: ['5 years', '7 years', '10 years'] },
  ],
  note: 'Typical values, not for specification purposes (3M product bulletins). “—” means the supplied 3M documents do not state it.',
}

/** The four window film series, from the 3M Middle East core portfolio. */
export const windowComparison: Comparison = {
  title: 'Window films compared',
  columns: ['crystalline', 'ceramic-ir', 'color-stable-ir', 'fx-st'],
  recommended: 'crystalline',
  rows: [
    {
      label: 'Technology',
      values: [
        'Multilayer optical film / ceramic hybrid',
        'Ceramic IR nanoparticles',
        'Infused dye with IR-rejecting ceramic',
        'Dyed film',
      ],
    },
    { label: 'Shades (VLT)', values: ['15–80%', '5–70%', '5–70%', '5–70%'] },
    { label: 'Solar energy rejected, clear glass', values: ['36–62%', '41–63%', '36–56%', '31–46%'] },
    { label: 'Solar energy rejected, Auto 75 glass', values: ['45–64%', '51–66%', '50–64%', '46–61%'] },
    { label: 'Infrared energy rejection, clear glass', values: ['48–70%', '58–63%', '45–49%', '25%'] },
    { label: 'Film colour', values: ['Clear to deep black, gray', 'Bluish black', 'Charcoal', 'Black, blue undertone'] },
  ],
  note: 'From the 3M™ Automotive Window Film Middle East core portfolio. Data is for reference only.',
}

export const specNote = 'Typical values, not for specification purposes (3M product bulletins).'

/** Applies to every PPF (B100, B200). */
export const allFilms = {
  patterns:
    'Approved for the 3M™ Pattern and Solutions Center: thousands of quality-tested cut patterns for faster installs with less waste.',
  use: 'Recommended for personal and commercial fleet vehicles.',
}

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getCategory(id: string): Category | undefined {
  return categories.find((c) => c.id === id)
}

export function productsIn(category: CategoryId): readonly Product[] {
  return products.filter((p) => p.category === category)
}

/** Every downloadable bulletin and data sheet, grouped by category, for the downloads section. */
export function docsIn(category: CategoryId): ReadonlyArray<Doc & { product: string }> {
  return productsIn(category).flatMap((p) => p.docs.map((d) => ({ ...d, product: p.shortName })))
}
