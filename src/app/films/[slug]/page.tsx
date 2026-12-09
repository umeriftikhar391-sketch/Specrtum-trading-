import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { JsonLd } from '@/components/JsonLd'
import { QuoteLink } from '@/components/QuoteLink'
import { Arrow } from '@/components/Arrow'
import { CtaBanner } from '@/components/ui/CtaBanner'
import { PageHero } from '@/components/ui/PageHero'
import { Pic } from '@/components/ui/Pic'
import s from '@/components/sections/Sections.module.css'
import { formatPkr } from '@/data/films'
import { getProduct, products, specNote, warrantyCovers } from '@/data/products'
import { warrantyFootnote } from '@/data/warranty'
import { pageMeta } from '@/lib/meta'
import { productSchema } from '@/lib/schema'

export const dynamicParams = false

/** Adds the tail only when the description stays within 155 characters. */
const fit = (base: string, tail: string) => (base.length + tail.length <= 155 ? base + tail : base)

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps<'/films/[slug]'>): Promise<Metadata> {
  const { slug } = await params
  const p = getProduct(slug)
  if (!p) return {}
  const brand = p.family.startsWith('Scotchgard') ? 'Scotchgard™' : '3M™'
  return pageMeta({
    title: p.slug === 'protection-wrap' ? `${brand} ${p.name}` : `${brand} ${p.name} PPF`,
    description: fit(`${p.summary} ${p.warrantyYears}-year warranty backed by 3M*.`, ' Get a quote from Spectrum Trading.'),
    path: `/films/${p.slug}`,
  })
}

export default async function FilmPage({ params }: PageProps<'/films/[slug]'>) {
  const { slug } = await params
  const p = getProduct(slug)
  if (!p) notFound()

  return (
    <>
      <JsonLd data={productSchema(p)} />
      <PageHero
        eyebrow={`${p.family} · ${p.tier}`}
        title={[p.shortName]}
        lede={p.summary}
        image={p.image}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Films', path: '/films' },
          { name: p.shortName, path: `/films/${p.slug}` },
        ]}
      >
        <QuoteLink intent={{ type: 'installation', filmPreference: p.slug }} className="btn btn-primary">
          Get a Quote for {p.shortName}
          <Arrow />
        </QuoteLink>
      </PageHero>

      <section className="section" aria-labelledby="benefits-title">
        <div className={`container ${s.two}`}>
          <div className={s.prose} data-reveal>
            <p className="eyebrow">Why this film</p>
            <h2 id="benefits-title">What it does</h2>
            <ul className={s.ticks}>
              {p.benefits.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <h3>Ideal for</h3>
            <ul className={s.ticks}>
              {p.idealFor.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
          <aside className={s.panel} data-reveal aria-label="At a glance">
            <span className={s.badge}>{p.warrantyYears}-year warranty backed by 3M*</span>
            <p>
              Warranted against {warrantyCovers.map((w) => w.toLowerCase()).join(', ').replace(/, ([^,]*)$/, ' and $1')}.
              {p.warrantyNote ? ` ${p.warrantyNote}` : ''}
            </p>
            <p>
              <strong>Finish:</strong> {p.finishes.join(' or ')}
            </p>
            {p.thickness ? (
              <p>
                <strong>Thickness:</strong> {p.thickness}
              </p>
            ) : null}
            {p.rolls.map((r) => (
              <p key={r.id}>
                <strong>
                  {r.finish} roll, {r.size}:
                </strong>{' '}
                {formatPkr(r.pricePkr)} per roll{r.capSheet ? ', with cap sheet' : ''}
              </p>
            ))}
            <p className="note">{warrantyFootnote}</p>
          </aside>
        </div>
      </section>

      {p.specs ? (
        <section className="section section-raised" aria-labelledby="specs-title">
          <div className={`container ${s.two}`}>
            <div data-reveal>
              <p className="eyebrow">Specifications</p>
              <h2 id="specs-title">Physical properties</h2>
              <div className={s.tableWrap}>
                <table className={s.specTable}>
                  <caption className="visually-hidden">{p.shortName} physical properties</caption>
                  <tbody>
                    {p.specs.map((r) => (
                      <tr key={r.label}>
                        <th scope="row">{r.label}</th>
                        <td>{r.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="note">
                {specNote} {p.specsSource}
              </p>
            </div>
            <figure data-reveal>
              <div className={`zoom ${s.figure}`}>
                <Pic name="filmFitting" sizes="(min-width: 64rem) 40vw, 100vw" />
              </div>
              <figcaption className={s.caption}>Illustrative photo.</figcaption>
            </figure>
          </div>
        </section>
      ) : (
        <section className="section section-raised" aria-labelledby="specs-title">
          <div className="container">
            <h2 id="specs-title">Specifications</h2>
            <p className="lede">
              3M has not published a specification sheet for this film in the documents we hold. Ask us for details.
            </p>
          </div>
        </section>
      )}

      <CtaBanner title={`Interested in ${p.shortName}?`} />
    </>
  )
}
