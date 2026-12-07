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
  /** Licensed stand-in, not Spectrum Trading work. Replace with a client photo before launch. */
  stockCredit?: string
}

export const photos = {
  hero: {
    src: '/images/hero-ppf-gloss-black-car.webp',
    alt: 'Close-up of a black car’s LED headlight and glossy hood, the paint reflecting the studio lights',
    width: 2400,
    height: 1500,
    brief: 'Hero vehicle, front three-quarter, clean hood reflection',
    position: '62% 50%',
    stockCredit: 'Unsplash, photo-1676288176903 (Unsplash License)',
  },
  application: {
    src: '/images/ppf-film-application.webp',
    alt: 'Clear paint protection film being wet-applied over the hood and front bumper of a green car in a workshop',
    width: 1600,
    height: 2000,
    brief: 'Close-up of film being applied to a panel',
    position: '50% 55%',
    stockCredit: 'Unsplash, photo-1617898528081 (Unsplash License)',
  },
} satisfies Record<string, PhotoSlot>
