/**
 * JSON-LD builders. Only verified facts go in: no ratings, no reviews, no invented address.
 * Fields the client has not confirmed (phone, address, hours) are added automatically once set
 * in src/config/business.ts.
 */

import { business } from '@/config/business'
import type { CoveragePackage } from '@/data/coverage'
import type { Faq } from '@/data/faqs'
import type { Product } from '@/data/products'

const url = (path = '/') => new URL(path, business.siteUrl).toString()

export function organizationSchema() {
  const { address, phone, email, hours } = business
  const hasAddress = Boolean(address.street && address.city)
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoRepair',
    '@id': url('/#business'),
    name: business.name,
    url: url('/'),
    logo: url('/icon.svg'),
    image: url('/opengraph-image'),
    description:
      '3M™ Authorized Dealer for personal auto products: automotive window film, paint protection film, car wrap film and Protection Wrap Film (colored PPF).',
    ...(phone ? { telephone: `+${phone}` } : {}),
    ...(email ? { email } : {}),
    ...(hasAddress
      ? {
          address: {
            '@type': 'PostalAddress',
            streetAddress: address.street,
            addressLocality: address.city,
            addressRegion: address.region,
            postalCode: address.postalCode,
            addressCountry: address.country,
          },
        }
      : {}),
    ...(hours.length
      ? {
          openingHours: hours.map((h) => `${h.days} ${h.opens}-${h.closes}`),
        }
      : {}),
  }
}

export function breadcrumbSchema(items: ReadonlyArray<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: url(item.path),
    })),
  }
}

export function productSchema(p: Product) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${p.family} ${p.name}`,
    brand: { '@type': 'Brand', name: p.family.startsWith('Scotchgard') ? 'Scotchgard' : '3M' },
    description: p.summary,
    url: url(`/films/${p.slug}`),
    image: url('/opengraph-image'),
  }
}

export function serviceSchema(pkg: CoveragePackage) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${pkg.name} paint protection film installation`,
    serviceType: 'Paint protection film installation',
    description: pkg.summary,
    provider: { '@id': url('/#business') },
    url: url('/coverage'),
  }
}

export function faqSchema(items: readonly Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}
