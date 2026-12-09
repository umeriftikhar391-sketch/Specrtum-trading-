import type { Metadata } from 'next'
import { pageMeta } from '@/lib/meta'
import { Gallery } from '@/components/sections/Gallery'
import { CtaBanner } from '@/components/ui/CtaBanner'
import { PageHero } from '@/components/ui/PageHero'

export const metadata: Metadata = pageMeta({
  title: 'Gallery',
  description:
    'Gloss, matte and detail photography showing the finish paint protection film is made to preserve. Filter by style and open any photo full size.',
  path: '/gallery',
})

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title={['Gloss, detail', 'and finish.']}
        lede="Illustrative photography while we prepare photos of our own installations."
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Gallery', path: '/gallery' },
        ]}
      />
      <section className="section" aria-label="Photos">
        <div className="container">
          {/* TODO: replace stock with Spectrum Trading installation photos (and before/after pairs) when supplied. */}
          <Gallery />
        </div>
      </section>
      <CtaBanner />
    </>
  )
}
