import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Arrow } from '@/components/Arrow'
import { JsonLd } from '@/components/JsonLd'
import { QuoteLink } from '@/components/QuoteLink'
import { CategorySection, Downloads } from '@/components/sections/Catalogue'
import s from '@/components/sections/Sections.module.css'
import { CtaBanner } from '@/components/ui/CtaBanner'
import { PageHero } from '@/components/ui/PageHero'
import { Pic } from '@/components/ui/Pic'
import {
  type Category,
  categories,
  getCategory,
  getProduct,
  type Product,
  products,
  specNote,
} from '@/data/products'
import { covered, warrantyFootnote } from '@/data/warranty'
import { pageMeta } from '@/lib/meta'
import { productSchema } from '@/lib/schema'

export const dynamicParams = false

/** One route serves both category pages (/films/window-film) and product pages (/films/crystalline). */
export function generateStaticParams() {
  return [...categories.map((c) => ({ slug: c.id })), ...products.map((p) => ({ slug: p.slug }))]
}

/** Adds the tail only when the description stays within 155 characters. */
const fit = (base: string, tail: string) => (base.length + tail.length <= 155 ? base + tail : base)

export async function generateMetadata({ params }: PageProps<'/films/[slug]'>): Promise<Metadata> {
  const { slug } = await params
  const category = getCategory(slug)
  if (category) {
    return pageMeta({
      title: `3M™ ${category.name}`,
      description: fit(category.summary, ' Compare the range and get a quote from Spectrum Trading, a 3M™ Authorized Dealer.'),
      path: `/films/${category.id}`,
    })
  }
  const p = getProduct(slug)
  if (!p) return {}
  const brand = p.family.startsWith('Scotchgard') ? 'Scotchgard™' : '3M™'
  const kind = p.category === 'window-film' ? 'Window Film' : p.category === 'paint-protection-film' ? 'PPF' : ''
  return pageMeta({
    title: `${brand} ${p.name}${kind ? ` ${kind}` : ''}`,
    description: fit(p.summary, p.warranty ? ` ${p.warranty} backed by 3M*.` : ' Get a quote from Spectrum Trading.'),
    path: `/films/${p.slug}`,
  })
}

export default async function FilmRoute({ params }: PageProps<'/films/[slug]'>) {
  const { slug } = await params
  const category = getCategory(slug)
  if (category) return <CategoryPage category={category} />
  const product = getProduct(slug)
  if (!product) notFound()
  return <ProductPage p={product} />
}

function CategoryPage({ category }: { category: Category }) {
  return (
    <>
      <PageHero
        eyebrow={category.eyebrow}
        title={[category.name]}
        lede={category.summary}
        image={category.image}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Films', path: '/films' },
          { name: category.name, path: `/films/${category.id}` },
        ]}
      >
        <QuoteLink intent={{ type: 'installation' }} className="btn btn-primary">
          Get a Quote
          <Arrow />
        </QuoteLink>
      </PageHero>
      <CategorySection category={category} asPage />
      <CtaBanner title={`Interested in ${category.name.toLowerCase()}?`} />
    </>
  )
}

function ProductPage({ p }: { p: Product }) {
  const category = getCategory(p.category)!
  const ppfWarranty = p.category === 'paint-protection-film' || p.category === 'protection-wrap-film'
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
          { name: category.name, path: `/films/${category.id}` },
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
            {p.warranty ? <span className={s.badge}>{p.warranty} backed by 3M*</span> : null}
            {p.warranty && ppfWarranty ? (
              <p>Warranted against {covered.map((w) => w.toLowerCase()).join(', ').replace(/, ([^,]*)$/, ' and $1')}.</p>
            ) : null}
            {p.finishes?.length ? (
              <p>
                <strong>Finish:</strong> {p.finishes.join(' or ')}
              </p>
            ) : null}
            {p.thickness ? (
              <p>
                <strong>Thickness:</strong> {p.thickness}
              </p>
            ) : null}
            {p.rolls.map((r) => (
              <p key={r.id}>
                <strong>Also sold by the roll:</strong> {r.finish}, {r.size}
                {r.capSheet ? ', with cap sheet' : ''}
              </p>
            ))}
            <QuoteLink intent={{ type: 'installation', filmPreference: p.slug }} className="btn btn-primary">
              Get a Quote
              <Arrow />
            </QuoteLink>
            {p.rolls[0] ? (
              <QuoteLink intent={{ type: 'roll', film: p.rolls[0].id }} className="btn btn-ghost">
                Enquire About a Roll
              </QuoteLink>
            ) : null}
            {p.warranty ? <p className="note">{warrantyFootnote}</p> : null}
          </aside>
        </div>
      </section>

      {p.specs ? (
        <section className="section section-raised" aria-labelledby="specs-title">
          <div className={`container ${s.two}`}>
            <div data-reveal>
              <p className="eyebrow">Specifications</p>
              <h2 id="specs-title">{p.specsTitle ?? 'Specifications'}</h2>
              <div className={s.tableWrap}>
                <table className={s.specTable}>
                  <caption className="visually-hidden">
                    {p.shortName} {(p.specsTitle ?? 'specifications').toLowerCase()}
                  </caption>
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
                {p.category === 'paint-protection-film' ? `${specNote} ` : 'Data is for reference only. '}
                {p.specsSource}
              </p>
            </div>
            <figure data-reveal>
              <div className={`zoom ${s.figure}`}>
                <Pic
                  name={p.category !== 'window-film' ? 'filmFitting' : p.image === 'windowView' ? 'doorWindow' : 'windowView'}
                  sizes="(min-width: 64rem) 40vw, 100vw"
                />
              </div>
              <figcaption className={s.caption}>Illustrative photo.</figcaption>
            </figure>
          </div>
        </section>
      ) : null}

      {p.shadeTable ? (
        <section className="section" aria-labelledby="shades-title">
          <div className="container">
            <div className="section-head" data-reveal>
              <p className="eyebrow">Performance</p>
              <h2 id="shades-title">Choose your shade</h2>
              <p className="lede">The number in each shade name is how much visible light passes through.</p>
            </div>
            <div className={`${s.tableWrap} ${s.panel}`} role="region" aria-labelledby="shades-title" tabIndex={0} data-reveal>
              <table className={`${s.specTable} ${s.shadeTable}`}>
                <caption className="visually-hidden">{p.shortName} performance by shade</caption>
                <thead>
                  <tr>
                    <td />
                    {p.shadeTable.shades.map((sh) => (
                      <th key={sh} scope="col">
                        {sh}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {p.shadeTable.rows.map((row) => (
                    <tr key={row.label}>
                      <th scope="row">{row.label}</th>
                      {row.values.map((v, i) => (
                        <td key={p.shadeTable!.shades[i]}>{v}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={`note ${s.headLink}`}>{p.shadeTable.note}</p>
          </div>
        </section>
      ) : null}

      {p.docs.length ? (
        <section className="section section-raised" aria-label="Downloads">
          <div className="container">
            <Downloads docs={p.docs} id={p.slug} title={`${p.shortName} bulletins and data sheets`} />
          </div>
        </section>
      ) : null}

      <CtaBanner title={`Interested in ${p.shortName}?`} />
    </>
  )
}
