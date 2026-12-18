/**
 * Vulnerable areas, from the 3M brochures (Series 50, Series 100, Pro Series 200) and the
 * "Recommended application" panel of the 3M product bulletins.
 */

export type ZoneId =
  | 'hood'
  | 'bumpers'
  | 'fenders'
  | 'mirrors'
  | 'door-edges'
  | 'trunk-ledge'
  | 'roof'
  | 'rocker-panels'

export interface Zone {
  id: ZoneId
  name: string
  protects: string
}

export const zones: readonly Zone[] = [
  { id: 'hood', name: 'Hood', protects: 'Stone chips and stains, especially along the leading edge.' },
  { id: 'bumpers', name: 'Bumpers', protects: 'Chips and stains from the road ahead and behind.' },
  { id: 'fenders', name: 'Fenders', protects: 'Chips and stains thrown up by the wheels.' },
  { id: 'mirrors', name: 'Mirror backs', protects: 'Scratches and stains on painted mirror housings.' },
  { id: 'door-edges', name: 'Door edges', protects: 'Contact with other parked vehicles, walls and pillars.' },
  { id: 'trunk-ledge', name: 'Trunk ledge', protects: 'Damage from loading items in and out of the trunk.' },
  { id: 'roof', name: 'Roof', protects: 'UV and the elements on the panel that faces the sun.' },
  { id: 'rocker-panels', name: 'Rocker panels', protects: 'Chips and stains low along the sides.' },
]

export type PackageId = 'partial-front' | 'full-front' | 'full-body' | 'custom'

export interface CoveragePackage {
  id: PackageId
  name: string
  summary: string
  zones: readonly ZoneId[]
}

/** TODO: confirm the panels in each package and add prices once the client sets them. */
export const packages: readonly CoveragePackage[] = [
  {
    id: 'partial-front',
    name: 'Partial front',
    summary: 'The leading edge of the hood, the front bumper and the mirror backs: the panels that meet the road first.',
    zones: ['hood', 'bumpers', 'mirrors'],
  },
  {
    id: 'full-front',
    name: 'Full front',
    summary: 'The full hood, front bumper, front fenders and mirror backs, covering the whole hood rather than its leading edge.',
    zones: ['hood', 'bumpers', 'fenders', 'mirrors'],
  },
  {
    id: 'full-body',
    name: 'Full body',
    summary: 'Film across every painted panel, quoted for your make, model and year.',
    zones: ['hood', 'bumpers', 'fenders', 'mirrors', 'door-edges', 'trunk-ledge', 'roof', 'rocker-panels'],
  },
  {
    id: 'custom',
    name: 'Custom zones',
    summary: 'Pick the panels you care about, such as door edges or the trunk ledge, and we quote just those.',
    zones: ['door-edges', 'trunk-ledge'],
  },
]

export const threats = [
  { id: 'chips', label: 'Stone chips' },
  { id: 'scratches', label: 'Scratches and keys' },
  { id: 'bugs', label: 'Bug damage' },
  { id: 'tar', label: 'Road tar and fluid stains' },
  { id: 'uv', label: 'UV and weathering' },
  { id: 'salt', label: 'Salt and sand' },
] as const

export function getPackage(id: string): CoveragePackage | undefined {
  return packages.find((p) => p.id === id)
}
