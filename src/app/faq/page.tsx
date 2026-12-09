import type { Metadata } from 'next'
import { pageMeta } from '@/lib/meta'
import { JsonLd } from '@/components/JsonLd'
import { CtaBanner } from '@/components/ui/CtaBanner'
import { FaqList } from '@/components/ui/FaqList'
import { PageHero } from '@/components/ui/PageHero'
import { faqs } from '@/data/faqs'
import { faqSchema } from '@/lib/schema'

export const metadata: Metadata = pageMeta({
  title: 'Paint Protection Film FAQ',
  description:
    'Answers about 3M™ paint protection film: visibility, gloss or matte, self-healing, warranty, washing, removal, prices and what a quote needs.',
  path: '/faq',
})

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <PageHero
        eyebrow="FAQ"
        title={['Questions,', 'answered.']}
        lede="Short answers about the film, the warranty, the prices and what a quote needs."
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'FAQ', path: '/faq' },
        ]}
      />
      <section className="section section-paper" aria-label="Frequently asked questions">
        <div className="container" style={{ maxWidth: '52rem' }}>
          <FaqList items={faqs} />
        </div>
      </section>
      <CtaBanner />
    </>
  )
}
