import type { Metadata } from 'next'
import { CategorySection } from '@/components/sections/Catalogue'
import { CtaBanner } from '@/components/ui/CtaBanner'
import { PageHero } from '@/components/ui/PageHero'
import { categories, dealerScope } from '@/data/products'
import { pageMeta } from '@/lib/meta'

export const metadata: Metadata = pageMeta({
  title: '3M™ Window Film, PPF & Wrap Film',
  description:
    '3M™ automotive window film, paint protection film, car wrap film and colored PPF: compare the series, download data sheets and get a quote.',
  path: '/films',
})

export default function FilmsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title={['3M™ personal', 'auto products.']}
        lede={dealerScope}
        image="windowView"
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Films', path: '/films' },
        ]}
      />
      {categories.map((c) => (
        <CategorySection key={c.id} category={c} />
      ))}
      <CtaBanner />
    </>
  )
}
