import type { ZoneId } from '@/data/coverage'
import styles from './CarDiagram.module.css'

/** Shapes per zone, top view, front of the car to the right. All clipped to the body outline. */
const shapes: Record<ZoneId, React.ReactNode> = {
  'rocker-panels': (
    <>
      <rect x="200" y="90" width="230" height="12" />
      <rect x="200" y="278" width="230" height="12" />
    </>
  ),
  fenders: (
    <>
      <rect x="430" y="90" width="110" height="30" />
      <rect x="430" y="260" width="110" height="30" />
      <rect x="96" y="90" width="104" height="30" />
      <rect x="96" y="260" width="104" height="30" />
    </>
  ),
  'door-edges': (
    <>
      <rect x="296" y="90" width="8" height="34" />
      <rect x="296" y="256" width="8" height="34" />
      <rect x="226" y="90" width="8" height="34" />
      <rect x="226" y="256" width="8" height="34" />
    </>
  ),
  hood: <rect x="410" y="120" width="140" height="140" />,
  bumpers: (
    <>
      <rect x="550" y="80" width="50" height="220" />
      <rect x="40" y="80" width="56" height="220" />
    </>
  ),
  'trunk-ledge': <rect x="96" y="120" width="34" height="140" />,
  roof: <rect x="232" y="124" width="116" height="132" />,
  mirrors: (
    <>
      <path d="M376 96c2-14 12-20 26-18l4 18Z" />
      <path d="M376 284c2 14 12 20 26 18l4-18Z" />
    </>
  ),
}

const BODY = 'M100 98 512 92c48 2 76 38 78 98-2 60-30 96-78 98l-412-6c-26-2-40-42-40-92s14-90 40-92Z'

interface Props {
  /** Zones in the selected package. */
  active: readonly ZoneId[]
  /** Zone under the pointer or focus, drawn brightest. */
  focus: ZoneId | null
  label: string
}

export function CarDiagram({ active, focus, label }: Props) {
  const zoneClass = (id: ZoneId) =>
    `${styles.zone} ${active.includes(id) ? styles.on : ''} ${focus === id ? styles.focus : ''}`
  const order: ZoneId[] = ['roof', 'hood', 'trunk-ledge', 'bumpers', 'fenders', 'rocker-panels', 'door-edges']

  return (
    <svg className={styles.svg} viewBox="0 0 640 380" role="img" aria-label={label}>
      <defs>
        <clipPath id="car-body">
          <path d={BODY} />
        </clipPath>
      </defs>

      <g className={styles.wheel}>
        <rect x="128" y="82" width="62" height="16" rx="5" />
        <rect x="128" y="282" width="62" height="16" rx="5" />
        <rect x="444" y="82" width="62" height="16" rx="5" />
        <rect x="444" y="282" width="62" height="16" rx="5" />
      </g>

      <path d={BODY} className={styles.body} />

      <g clipPath="url(#car-body)">
        {order.map((id) => (
          <g key={id} className={zoneClass(id)} data-zone={id}>
            {shapes[id]}
          </g>
        ))}
      </g>

      <g className={styles.seam} clipPath="url(#car-body)">
        <path d="M96 80v220M130 120v140M410 80v220M550 80v220M200 90v200M430 90v200" />
        <path d="M430 150c40 8 80 10 112 8M430 230c40-8 80-10 112-8" />
      </g>

      <g className={styles.glass}>
        <path d="M352 118 404 104v172l-52-14Z" />
        <path d="M184 120l40 6v128l-40 6Z" />
      </g>

      <g className={zoneClass('mirrors')} data-zone="mirrors">
        {shapes.mirrors}
      </g>

      <path className={styles.outline} d={BODY} />
    </svg>
  )
}
