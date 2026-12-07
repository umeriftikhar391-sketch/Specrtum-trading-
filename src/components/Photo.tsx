import Image from 'next/image'
import type { PhotoSlot } from '@/config/images'
import styles from './Photo.module.css'

interface Props {
  photo: PhotoSlot
  sizes: string
  priority?: boolean
  className?: string
  /** Which side the placeholder caption sits on. */
  captionAt?: 'start' | 'end'
}

/** Renders the approved photo, or a clearly labelled slot while it is awaited. */
export function Photo({ photo, sizes, priority = false, className = '', captionAt = 'start' }: Props) {
  if (photo.src) {
    return (
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes={sizes}
        priority={priority}
        quality={75}
        className={`${styles.img} ${className}`}
        style={{ objectPosition: photo.position }}
      />
    )
  }

  return (
    <div className={`${styles.slot} ${className}`} role="img" aria-label={`Photo to come: ${photo.brief}`}>
      <span className={styles.caption} data-at={captionAt} aria-hidden="true">
        Photo to come
        <span className={styles.brief}>{photo.brief}</span>
      </span>
    </div>
  )
}
