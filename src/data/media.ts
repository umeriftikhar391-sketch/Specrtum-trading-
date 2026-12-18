/**
 * Every photograph on the site. All are licensed stand-ins from Unsplash (Unsplash License),
 * NOT Spectrum Trading work: captions say 'illustrative' wherever that could be unclear.
 * Replace with the client’s own photos when available (keep width/height in step with the file).
 * Credits: public/images/CREDITS.md
 */

export type MediaTag = 'studio' | 'detail' | 'installation' | 'matte' | 'window' | 'wrap'

export interface Media {
  src: string
  width: number
  height: number
  alt: string
  credit: { photographer: string; url: string }
  tags: readonly MediaTag[]
}

export const media = {
  hero: {
    src: '/images/hero-ppf-gloss-black-car.webp',
    width: 2400,
    height: 1500,
    alt: 'Close-up of a black car’s LED headlight and glossy hood, the paint reflecting the studio lights',
    credit: { photographer: 'Unsplash contributor', url: 'https://unsplash.com/photos/afnQQfeMjUs' },
    tags: ['detail'],
  },
  filmApplication: {
    src: '/images/ppf-film-application.webp',
    width: 1600,
    height: 2000,
    alt: 'Clear paint protection film being wet-applied over the hood and front bumper of a green car in a workshop',
    credit: { photographer: 'Unsplash contributor', url: 'https://unsplash.com/photos/nDlIe54btMg' },
    tags: ['installation'],
  },
  studioSilhouette: {
    src: '/images/stock/studio-black-sedan-silhouette.webp',
    width: 2400,
    height: 1500,
    alt: 'A black sedan in a dark studio, only the light along its glossy roofline and flanks visible',
    credit: { photographer: 'Samuele Errico Piccarini', url: 'https://unsplash.com/photos/FMbWFDiVRPs' },
    tags: ['studio'],
  },
  headlightBronze: {
    src: '/images/stock/headlight-bronze-car-dark.webp',
    width: 2000,
    height: 1343,
    alt: 'LED headlight of a bronze car against a black background',
    credit: { photographer: 'Jonathan Gallegos', url: 'https://unsplash.com/photos/zSJ5DiS9e7o' },
    tags: ['detail'],
  },
  headlightOrange: {
    src: '/images/stock/headlight-orange-gloss-paint.webp',
    width: 2000,
    height: 1500,
    alt: 'Glossy orange paint curving around a car headlight',
    credit: { photographer: 'Samuel-Elias Nadler', url: 'https://unsplash.com/photos/w8RT-3E61Ys' },
    tags: ['detail'],
  },
  garageLights: {
    src: '/images/stock/black-car-garage-lights.webp',
    width: 1200,
    height: 1800,
    alt: 'A black car facing the camera under strip lights in a dark garage',
    credit: { photographer: 'Ville Kaisla', url: 'https://unsplash.com/photos/HNCSCpWrVJA' },
    tags: ['studio'],
  },
  matteBlack: {
    src: '/images/stock/matte-black-car-studio.webp',
    width: 1350,
    height: 1800,
    alt: 'A satin matte black car in a bright, minimal garage',
    credit: { photographer: 'Ahmad Kodier', url: 'https://unsplash.com/photos/qs4COSSNwY4' },
    tags: ['studio','matte'],
  },
  tealCoupe: {
    src: '/images/stock/teal-coupe-garage.webp',
    width: 852,
    height: 1800,
    alt: 'Front of a glossy teal coupe parked in a workshop',
    credit: { photographer: 'Hugo B.', url: 'https://unsplash.com/photos/mPZn0-z2p1U' },
    tags: ['studio'],
  },
  filmFitting: {
    src: '/images/stock/installer-fitting-film-headlight.webp',
    width: 2000,
    height: 1333,
    alt: 'An installer smoothing film by hand around a silver car’s headlight',
    credit: { photographer: 'Deniz Demirci', url: 'https://unsplash.com/photos/dlJelFmdpOc' },
    tags: ['installation'],
  },
  paintPrep: {
    src: '/images/stock/paint-prep-polishing-hood.webp',
    width: 2000,
    height: 873,
    alt: 'Gloved hands polishing a blue car’s hood with an orbital machine before film is applied',
    credit: { photographer: 'Luay Barani', url: 'https://unsplash.com/photos/iXpjQNP__EQ' },
    tags: ['installation'],
  },
  bumperWork: {
    src: '/images/stock/installer-working-front-bumper.webp',
    width: 1200,
    height: 1800,
    alt: 'An installer kneeling at the front bumper of a silver car in a workshop',
    credit: { photographer: 'Deniz Demirci', url: 'https://unsplash.com/photos/PKPxnrzI_ws' },
    tags: ['installation'],
  },
  foamWash: {
    src: '/images/stock/black-car-foam-wash.webp',
    width: 1200,
    height: 1800,
    alt: 'A black car covered in wash foam during cleaning',
    credit: { photographer: 'Willian Cittadin', url: 'https://unsplash.com/photos/bCQSrcYghJI' },
    tags: ['detail'],
  },
  waterDrop: {
    src: '/images/stock/water-beading-black-surface.webp',
    width: 2000,
    height: 1333,
    alt: 'Water droplets beading and running off a glossy black surface',
    credit: { photographer: 'Ryan Kwok', url: 'https://unsplash.com/photos/39kwjYVpfoY' },
    tags: ['detail'],
  },
  wetSedan: {
    src: '/images/stock/water-beading-blue-hood.webp',
    width: 1440,
    height: 1800,
    alt: 'Rain beading on the glossy hood of a dark blue car',
    credit: { photographer: 'Unsplash contributor', url: 'https://unsplash.com/photos/7GUhkXCKQyU' },
    tags: ['detail'],
  },
  darkGarageSports: {
    src: '/images/stock/sports-car-dim-garage.webp',
    width: 1200,
    height: 1800,
    alt: 'A low sports car parked in a dimly lit private garage',
    credit: { photographer: 'Stefano Romanello', url: 'https://unsplash.com/photos/pYjGj5XnNlI' },
    tags: ['studio'],
  },
  yellowHood: {
    src: '/images/stock/yellow-sports-car-hood-vents.webp',
    width: 1201,
    height: 1800,
    alt: 'Vents across the gloss yellow hood of a sports car',
    credit: { photographer: 'Wilhelm', url: 'https://unsplash.com/photos/9gB_r9a-VE0' },
    tags: ['detail'],
  },
  redRain: {
    src: '/images/stock/red-sports-car.webp',
    width: 1800,
    height: 1200,
    alt: 'Rain beading on the glossy red flank of a sports car',
    credit: { photographer: 'Yuvraj Singh', url: 'https://unsplash.com/photos/tmAynVA_ihE' },
    tags: ['detail'],
  },
  windowView: {
    src: '/images/stock/window-view-mountains.webp',
    width: 2000,
    height: 1333,
    alt: 'A mountain valley seen through the dark-framed rear side window of a car',
    credit: { photographer: 'Maria Ivanova', url: 'https://unsplash.com/photos/a-view-of-mountains-from-inside-a-car-ocJ2YBsjAf4' },
    tags: ['window'],
  },
  rainWindow: {
    src: '/images/stock/rain-side-window.webp',
    width: 2000,
    height: 1333,
    alt: 'Raindrops on a car’s side window, the wing mirror blurred behind the glass',
    credit: { photographer: 'Preda Darius', url: 'https://unsplash.com/photos/raindrops-on-a-car-window-with-side-mirror-6NggimvpmVI' },
    tags: ['window'],
  },
  blackCoupeSide: {
    src: '/images/stock/black-coupe-side.webp',
    width: 2000,
    height: 1333,
    alt: 'A black sports coupe with dark side windows parked beside a building',
    credit: { photographer: 'Roman', url: 'https://unsplash.com/photos/a-black-porsche-911-parked-outside-a-building-24JKKmHGWHE' },
    tags: ['window'],
  },
  doorWindow: {
    src: '/images/stock/door-window-interior.webp',
    width: 2000,
    height: 1333,
    alt: 'Inside a car door, green leaves visible through the side window',
    credit: { photographer: 'Lucas Souza', url: 'https://unsplash.com/photos/a-view-of-a-tree-through-a-car-window-pBluUv7WR6A' },
    tags: ['window'],
  },
  matteGreenWrap: {
    src: '/images/stock/matte-green-wrap.webp',
    width: 2000,
    height: 1333,
    alt: 'Flank of a car in a matte dark green finish, parked on the street',
    credit: { photographer: 'Silas Lundquist', url: 'https://unsplash.com/photos/matte-dark-green-car-parked-on-asphalt-street-BMgAUuuL5gA' },
    tags: ['wrap'],
  },
  matteGreySuv: {
    src: '/images/stock/matte-grey-suv.webp',
    width: 2000,
    height: 1333,
    alt: 'A matte grey SUV in a dimly lit garage',
    credit: { photographer: 'Rana Singh', url: 'https://unsplash.com/photos/matte-grey-luxury-suv-in-garage-GUcLSh-X1qI' },
    tags: ['wrap'],
  },
} satisfies Record<string, Media>

export type MediaKey = keyof typeof media
