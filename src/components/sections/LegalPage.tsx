import type { ReactNode } from 'react'
import { PageHero } from '../ui/PageHero'
import s from './Sections.module.css'

export function LegalPage({ title, path, children }: { title: string; path: string; children: ReactNode }) {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title={[title]}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: title, path },
        ]}
      />
      <section className="section" aria-label={title}>
        <div className={`container ${s.prose}`} style={{ maxWidth: '46rem' }}>
          <p className={s.todo}>TODO: legal review. This is a plain-language draft describing how the site works today.</p>
          {children}
        </div>
      </section>
    </>
  )
}
