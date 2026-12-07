/**
 * Photo slots. Each one renders a labelled placeholder until `src` points at an
 * approved photo in /public/images (e.g. '/images/hero.jpg'). Use client photos
 * of real Spectrum Trading work, or properly licensed imagery for previews —
 * never present licensed or illustrative imagery as client work.
 */

export interface PhotoSlot {
  src: string | null
  alt: string
  width: number
  height: number
  /** What belongs in the slot — shown on the placeholder and in the handoff. */
  brief: string
  /** Where the photo should keep its subject when cropped. */
  position?: string
}

export const photos = {
  hero: {
    src: null,
    alt: 'A gloss car photographed from the front three-quarter angle, its hood reflecting the studio lights',
    width: 2400,
    height: 1500,
    brief: 'Hero vehicle, front three-quarter, clean hood reflection',
    position: '60% 55%',
  },
  application: {
    src: null,
    alt: 'An installer smoothing paint protection film onto a car panel with a squeegee',
    width: 1600,
    height: 2000,
    brief: 'Close-up of film being applied to a panel',
    position: '50% 50%',
  },
} satisfies Record<string, PhotoSlot>
