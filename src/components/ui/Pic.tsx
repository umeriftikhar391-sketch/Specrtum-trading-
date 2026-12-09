import Image from 'next/image'
import { media, type MediaKey } from '@/data/media'

interface Props {
  name: MediaKey
  sizes: string
  priority?: boolean
  className?: string
  /** Decorative uses (e.g. a thumbnail beside a text label) pass alt="" */
  alt?: string
  position?: string
}

/** A site photograph by key, with its real dimensions, so nothing shifts while it loads. */
export function Pic({ name, sizes, priority = false, className, alt, position }: Props) {
  const m = media[name]
  return (
    <Image
      src={m.src}
      alt={alt ?? m.alt}
      width={m.width}
      height={m.height}
      sizes={sizes}
      priority={priority}
      quality={75}
      className={className}
      style={position ? { objectPosition: position } : undefined}
    />
  )
}
