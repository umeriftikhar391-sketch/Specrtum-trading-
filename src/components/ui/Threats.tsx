import { threats } from '@/data/coverage'
import styles from './Threats.module.css'

/** Simple line icons drawn for the site (no third-party icon set). */
const icons: Record<(typeof threats)[number]['id'], React.ReactNode> = {
  chips: <path d="M4 20 10 8l4 6 3-4 3 10M9 4l1 2M14 3l-.5 2.5M18 6l-1.5 1.5" />,
  scratches: <path d="M3 17 17 3M7 21 21 7M11 21l10-10" />,
  bugs: (
    <path d="M12 7a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0v-5a3 3 0 0 1 3-3ZM9 11H5M15 11h4M9 15H5M15 15h4M10 7 8 4M14 7l2-3" />
  ),
  tar: <path d="M12 3c3 4 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-7 6-11Z" />,
  uv: (
    <path d="M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8ZM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  ),
  salt: <path d="M5 14h.01M9 18h.01M12 12h.01M16 16h.01M19 11h.01M8 9h.01M15 7h.01" />,
}

export function Threats() {
  return (
    <ul className={styles.grid}>
      {threats.map((t) => (
        <li key={t.id} className={styles.item} data-reveal>
          <svg viewBox="0 0 24 24" className={styles.icon} aria-hidden="true" focusable="false">
            {icons[t.id]}
          </svg>
          <span>{t.label}</span>
        </li>
      ))}
    </ul>
  )
}
