import type { Metadata } from 'next'

/** Per-page title, description, canonical, Open Graph and Twitter, kept in step. */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const full = `${title} | Spectrum Trading`
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: 'Spectrum Trading', locale: 'en_PK', title: full, description, url: path },
    twitter: { card: 'summary_large_image', title: full, description },
  }
}
