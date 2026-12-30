/** Navigation and page metadata in one place, so the nav, footer and sitemap never disagree. */

export interface NavLink {
  href: string
  label: string
}

export const primaryNav: readonly NavLink[] = [
  { href: '/', label: 'Home' },
  { href: '/films', label: 'Films' },
  { href: '/coverage', label: 'Coverage' },
  { href: '/warranty', label: 'Warranty' },
  { href: '/installer-network', label: 'Installer Network' },
  { href: '/about', label: 'About' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
]

/** Every indexable route, for sitemap.xml and the link crawl in the QA suite. */
export const routes = [
  '/',
  '/films',
  '/films/paint-protection-film',
  '/films/window-film',
  '/films/car-wrap-film',
  '/films/protection-wrap-film',
  '/films/series-50',
  '/films/series-100',
  '/films/pro-series-200',
  '/films/protection-wrap',
  '/films/crystalline',
  '/films/ceramic-ir',
  '/films/color-stable-ir',
  '/films/fx-st',
  '/coverage',
  '/warranty',
  '/installer-network',
  '/about',
  '/faq',
  '/contact',
  '/privacy',
  '/terms',
  '/credits',
] as const

export const stats = [
  {
    value: 80,
    suffix: '%',
    label: 'of consumers will buy a recognisable, trusted brand even when it costs more than an unfamiliar one.',
    source: 'Nielsen, Global New Product Innovation Survey, 2015',
  },
  {
    value: 100,
    prefix: 'Top ',
    label: '3M is listed among Interbrand’s Best Global Brands.',
    source: 'Interbrand, Best Global Brands Top 100, 2023',
  },
  {
    value: 10,
    suffix: ' yr',
    label: 'Warranty backed by 3M* on Scotchgard™ Pro Series 200 paint protection film.',
    source: '3M PPF warranty information',
  },
] as const
