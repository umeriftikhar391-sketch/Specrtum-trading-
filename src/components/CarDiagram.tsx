import type { Coverage } from '@/lib/enquiry'
import styles from './CarDiagram.module.css'

const descriptions: Record<Coverage, string> = {
  'high-impact': 'Top view of a car with the hood, front bumper and mirrors highlighted.',
  'full-vehicle': 'Top view of a car with every painted panel highlighted.',
}

/** Top view, front of the car to the right. Painted panels are zones; glass never highlights. */
export function CarDiagram({ active }: { active: Coverage }) {
  return (
    <svg
      className={styles.svg}
      viewBox="0 0 640 380"
      role="img"
      aria-label={descriptions[active]}
      data-active={active}
    >
      <defs>
        <clipPath id="car-body">
          <path d="M100 98 512 92c48 2 76 38 78 98-2 60-30 96-78 98l-412-6c-26-2-40-42-40-92s14-90 40-92Z" />
        </clipPath>
      </defs>

      {/* wheels, just visible past the body line */}
      <g className={styles.wheel}>
        <rect x="128" y="82" width="62" height="16" rx="5" />
        <rect x="128" y="282" width="62" height="16" rx="5" />
        <rect x="444" y="82" width="62" height="16" rx="5" />
        <rect x="444" y="282" width="62" height="16" rx="5" />
      </g>

      {/* painted zones, cut to the body */}
      <g clipPath="url(#car-body)">
        <rect className={`${styles.zone} ${styles.full}`} data-zone="rear-bumper" x="40" y="80" width="56" height="220" />
        <rect className={`${styles.zone} ${styles.full}`} data-zone="boot" x="96" y="80" width="82" height="220" />
        <rect className={`${styles.zone} ${styles.full}`} data-zone="cabin" x="178" y="80" width="232" height="220" />
        <rect className={`${styles.zone} ${styles.impact}`} data-zone="hood" x="410" y="80" width="140" height="220" />
        <rect className={`${styles.zone} ${styles.impact}`} data-zone="front-bumper" x="550" y="80" width="50" height="220" />
      </g>

      {/* panel seams */}
      <g className={styles.seam} clipPath="url(#car-body)">
        <path d="M96 80v220M178 80v220M410 80v220M550 80v220" />
        <path d="M430 150c40 8 80 10 112 8M430 230c40-8 80-10 112-8" />
      </g>

      {/* glass */}
      <g className={styles.glass}>
        <path d="M352 118 404 104v172l-52-14Z" />
        <path d="M184 120l40 6v128l-40 6Z" />
        <path d="M230 110h116l-4 10H234ZM230 270h116l-4-10H234Z" />
      </g>

      {/* mirrors */}
      <g className={`${styles.mirror}`}>
        <path className={`${styles.zone} ${styles.impact}`} data-zone="mirror" d="M376 96c2-14 12-20 26-18l4 18Z" />
        <path className={`${styles.zone} ${styles.impact}`} data-zone="mirror" d="M376 284c2 14 12 20 26 18l4-18Z" />
      </g>

      {/* body outline */}
      <path
        className={styles.outline}
        d="M100 98 512 92c48 2 76 38 78 98-2 60-30 96-78 98l-412-6c-26-2-40-42-40-92s14-90 40-92Z"
      />

      {/* labels */}
      <g className={`${styles.labels} ${styles.labelsImpact}`} aria-hidden="true">
        <path className={styles.leader} d="M480 150V40h40" />
        <text x="528" y="45">
          Hood
        </text>
        <path className={styles.leader} d="M586 190h30v150h-56" />
        <text x="552" y="345" textAnchor="end">
          Front bumper
        </text>
        <path className={styles.leader} d="M390 80V40h-48" />
        <text x="334" y="45" textAnchor="end">
          Mirrors
        </text>
      </g>
      <g className={`${styles.labels} ${styles.labelsFull}`} aria-hidden="true">
        <text x="322" y="44" textAnchor="middle">
          Every painted panel
        </text>
      </g>
    </svg>
  )
}
