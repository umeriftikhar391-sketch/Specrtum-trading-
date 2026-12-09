'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { media, type Media, type MediaKey, type MediaTag } from '@/data/media'
import styles from './Gallery.module.css'

const filters: { id: MediaTag | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'studio', label: 'Studio' },
  { id: 'detail', label: 'Detail' },
  { id: 'installation', label: 'Installation' },
  { id: 'matte', label: 'Matte' },
]

const keys = Object.keys(media) as MediaKey[]

/**
 * Filterable grid with a native <dialog> lightbox (focus trap, Escape and
 * focus return come from the browser). Photos are stock and captioned illustrative.
 */
export function Gallery({ limit, withFilters = true }: { limit?: number; withFilters?: boolean }) {
  const [tag, setTag] = useState<MediaTag | 'all'>('all')
  const [open, setOpen] = useState<MediaKey | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)

  const shown = keys.filter((k) => tag === 'all' || (media[k] as Media).tags.includes(tag)).slice(0, limit)
  const index = open ? shown.indexOf(open) : -1

  function show(k: MediaKey) {
    setOpen(k)
    if (!dialog.current?.open) dialog.current?.showModal()
  }
  function step(d: number) {
    if (index < 0) return
    setOpen(shown[(index + d + shown.length) % shown.length])
  }

  return (
    <div>
      {withFilters ? (
        <div className={styles.filters} role="group" aria-label="Filter photos">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              className={styles.filter}
              aria-pressed={tag === f.id}
              onClick={() => setTag(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      ) : null}

      <ul className={styles.grid} aria-live="polite">
        {shown.map((k) => (
          <li key={k} className={styles.item}>
            <button type="button" className={`zoom ${styles.thumb}`} onClick={() => show(k)}>
              <Image
                src={media[k].src}
                alt=""
                width={media[k].width}
                height={media[k].height}
                sizes="(min-width: 64rem) 33vw, (min-width: 40rem) 50vw, 100vw"
              />
              <span className="visually-hidden">Open photo: {media[k].alt}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="note">Illustrative stock photography, not Spectrum Trading installations. See Photo credits.</p>

      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label="Photo viewer"
        onClose={() => setOpen(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close()
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
      >
        {open ? (
          <figure className={styles.figure}>
            <Image
              src={media[open].src}
              alt={media[open].alt}
              width={media[open].width}
              height={media[open].height}
              sizes="90vw"
              className={styles.full}
            />
            <figcaption className={styles.caption}>
              {media[open].alt}. Illustrative photo by{' '}
              <a href={media[open].credit.url} className="link" target="_blank" rel="noopener noreferrer">
                {media[open].credit.photographer}
              </a>{' '}
              on Unsplash.
            </figcaption>
          </figure>
        ) : null}
        <div className={styles.controls}>
          <button type="button" className="btn btn-ghost" onClick={() => step(-1)}>
            Previous
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => step(1)}>
            Next
          </button>
          <button type="button" className="btn btn-primary" onClick={() => dialog.current?.close()} autoFocus>
            Close
          </button>
        </div>
      </dialog>
    </div>
  )
}
