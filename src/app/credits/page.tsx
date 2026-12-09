import type { Metadata } from 'next'
import { pageMeta } from '@/lib/meta'
import s from '@/components/sections/Sections.module.css'
import { PageHero } from '@/components/ui/PageHero'
import { media } from '@/data/media'

export const metadata: Metadata = pageMeta({
  title: 'Photo Credits',
  description:
    'Credits for the illustrative stock photography used on the Spectrum Trading website.',
  path: '/credits',
})

export default function CreditsPage() {
  const entries = Object.entries(media)
  return (
    <>
      <PageHero
        eyebrow="Credits"
        title={['Photo credits']}
        lede="The photographs on this site are illustrative stock images under the Unsplash License, not Spectrum Trading work."
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Photo credits', path: '/credits' },
        ]}
      />
      <section className="section" aria-label="Credits">
        <div className="container">
          <div className={s.tableWrap}>
            <table className={s.specTable}>
              <caption className="visually-hidden">Photo, description and source</caption>
              <thead>
                <tr>
                  <th scope="col">Photo</th>
                  <th scope="col">Source</th>
                </tr>
              </thead>
              <tbody>
                {entries.map(([key, m]) => (
                  <tr key={key}>
                    <th scope="row">{m.alt}</th>
                    <td>
                      <a href={m.credit.url} className="link" target="_blank" rel="noopener noreferrer">
                        {m.credit.photographer} on Unsplash
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  )
}
